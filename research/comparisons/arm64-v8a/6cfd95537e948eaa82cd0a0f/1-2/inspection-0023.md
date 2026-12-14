# v16.0.4 → v16.1.0 · 要調査の変更候補 (23)

[一覧の目次](README.md)

<a id="compare-ea63ccc4257ebd0d2f54032057644e67"></a>

### [`00abba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba80.md) → [`00abedbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abedbc.md) FUN_00abedbc

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00abbaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba80.md#insn-00abbaa0)
- 新版 [`00abeddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abedbc.md#insn-00abeddc)

~~~diff
- 00abbaa0 ["INT_ADD", "register:40f0:8", ["const:abbaa0:8", "const:4:8"]]
- 00abbaa0 ["CALL", null, ["callee:004833c8:8"]]
+ 00abeddc ["INT_ADD", "register:40f0:8", ["const:abeddc:8", "const:4:8"]]
+ 00abeddc ["CALL", null, ["callee:004833c8:8"]]
- 00abbaa0 bytes be15e797
+ 00abeddc bytes 7b11e797
~~~


<a id="compare-debe37ce63a41d6e42cf5126d6e6c2f0"></a>

### [`00ac8dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac8/00ac8dec.md) → [`00acc14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00acc14c.md) FUN_00acc14c

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`0073cd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cd4c.md) [`007890ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00789/007890ec.md) [`0082ff7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082ff7c.md) [`008cbf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cb/008cbf28.md) [`008d2fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2fa8.md) · 呼出先 0件 
- 新版 呼出元 11件 [`0073ee64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073ee64.md) [`0078b344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078b/0078b344.md) [`00832650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00832/00832650.md) [`008ce70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ce/008ce70c.md) [`008d578c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d578c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ac8e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac8/00ac8dec.md#insn-00ac8e40)
- 新版 [`00acc1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00acc14c.md#insn-00acc1a0)

~~~diff
- 00ac8e40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00ac8e40 ["INT_ADD", "register:40f0:8", ["const:ac8e40:8", "const:4:8"]]
- 00ac8e40 ["CALLIND", null, ["register:0:8"]]
+ 00acc1a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acc1a0 ["INT_ADD", "register:40f0:8", ["const:acc1a0:8", "const:4:8"]]
+ 00acc1a0 ["CALLIND", null, ["register:0:8"]]
- 00ac8e40 bytes 00013fd6
+ 00acc1a0 bytes 00013fd6
~~~


<a id="compare-84aaf91cefde1586fba75cdfb2f3f04b"></a>

### [`00ac9274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9274.md) → [`00acc5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00acc5d4.md) FUN_00acc5d4

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 1件 [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ac92a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9274.md#insn-00ac92a8) · [`00ac92c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9274.md#insn-00ac92c4)
- 新版 [`00acc608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00acc5d4.md#insn-00acc608) · [`00acc624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00acc5d4.md#insn-00acc624)

~~~diff
- 00ac92a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00ac92a8 ["INT_ADD", "register:40f0:8", ["const:ac92a8:8", "const:4:8"]]
- 00ac92a8 ["CALLIND", null, ["register:0:8"]]
+ 00acc608 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acc608 ["INT_ADD", "register:40f0:8", ["const:acc608:8", "const:4:8"]]
+ 00acc608 ["CALLIND", null, ["register:0:8"]]
- 00ac92a8 bytes 00013fd6
+ 00acc608 bytes 00013fd6
- 00ac92c4 ["INT_ADD", "register:40f0:8", ["const:ac92c4:8", "const:4:8"]]
- 00ac92c4 ["CALL", null, ["callee:0045c314:8"]]
+ 00acc624 ["INT_ADD", "register:40f0:8", ["const:acc624:8", "const:4:8"]]
+ 00acc624 ["CALL", null, ["callee:0045c314:8"]]
- 00ac92c4 bytes 8843e697
+ 00acc624 bytes 3c3fe697
~~~


<a id="compare-70860c70fdb8a6c8956efd3513a4dff7"></a>

### [`00ac9a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9a04.md) → [`00accd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accd64.md) FUN_00accd64

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00acadd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00acadd4.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046de64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de64.md) [`0048b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00ace134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00ace134.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00470094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470094.md) [`0048dae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048dae4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ac9a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9a04.md#insn-00ac9a34) · [`00ac9a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9a04.md#insn-00ac9a9c) · [`00ac9acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9a04.md#insn-00ac9acc)
- 新版 [`00accd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accd64.md#insn-00accd94) · [`00accdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accd64.md#insn-00accdfc) · [`00acce2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accd64.md#insn-00acce2c)

~~~diff
- 00ac9a34 ["INT_ADD", "register:40f0:8", ["const:ac9a34:8", "const:4:8"]]
- 00ac9a34 ["CALL", null, ["callee:00470094:8"]]
+ 00accd94 ["INT_ADD", "register:40f0:8", ["const:accd94:8", "const:4:8"]]
+ 00accd94 ["CALL", null, ["callee:00470094:8"]]
- 00ac9a34 bytes 0c91e697
+ 00accd94 bytes c08ce697
- 00ac9a9c ["INT_ADD", "register:40f0:8", ["const:ac9a9c:8", "const:4:8"]]
- 00ac9a9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00accdfc ["INT_ADD", "register:40f0:8", ["const:accdfc:8", "const:4:8"]]
+ 00accdfc ["CALL", null, ["callee:00c5cae0:8"]]
- 00ac9a9c bytes c93d0694
+ 00accdfc bytes 393f0694
- 00ac9acc ["INT_ADD", "register:40f0:8", ["const:ac9acc:8", "const:4:8"]]
- 00ac9acc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00acce2c ["INT_ADD", "register:40f0:8", ["const:acce2c:8", "const:4:8"]]
+ 00acce2c ["CALL", null, ["callee:00c5cc50:8"]]
- 00ac9acc bytes 193e0694
+ 00acce2c bytes 893f0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10da95cee771fa91fd784b91d4e68197"></a>

### [`00acb9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acb9b0.md) → [`00aced10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aced10.md) FUN_00aced10

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0078a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078a/0078a220.md) [`00830cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830cc8.md) [`008cc9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cc/008cc9ac.md) [`00a7aeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7a/00a7aeec.md) [`00ac1d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac1/00ac1d84.md) · 呼出先 8件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`00468f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468f4c.md) [`00468fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468fd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md)
- 新版 呼出元 5件 [`0078c478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078c/0078c478.md) [`00833398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833398.md) [`008cf190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cf190.md) [`00a7e244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7e/00a7e244.md) [`00ac50c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac5/00ac50c0.md) · 呼出先 8件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046b17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b17c.md) [`0046b200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b200.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acb9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acb9b0.md#insn-00acb9d8) · [`00acb9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acb9b0.md#insn-00acb9f0) · [`00acb9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acb9b0.md#insn-00acb9fc)
- 新版 [`00aced38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aced10.md#insn-00aced38) · [`00aced50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aced10.md#insn-00aced50) · [`00aced5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aced10.md#insn-00aced5c)

~~~diff
- 00acb9d8 ["INT_ADD", "register:40f0:8", ["const:acb9d8:8", "const:4:8"]]
- 00acb9d8 ["CALL", null, ["callee:00469e00:8"]]
+ 00aced38 ["INT_ADD", "register:40f0:8", ["const:aced38:8", "const:4:8"]]
+ 00aced38 ["CALL", null, ["callee:00469e00:8"]]
- 00acb9d8 bytes 7e70e697
+ 00aced38 bytes 326ce697
- 00acb9f0 ["INT_ADD", "register:40f0:8", ["const:acb9f0:8", "const:4:8"]]
- 00acb9f0 ["CALL", null, ["callee:0046a100:8"]]
+ 00aced50 ["INT_ADD", "register:40f0:8", ["const:aced50:8", "const:4:8"]]
+ 00aced50 ["CALL", null, ["callee:0046a100:8"]]
- 00acb9f0 bytes 3871e697
+ 00aced50 bytes ec6ce697
- 00acb9fc ["INT_ADD", "register:40f0:8", ["const:acb9fc:8", "const:4:8"]]
- 00acb9fc ["CALL", null, ["callee:0046b17c:8"]]
+ 00aced5c ["INT_ADD", "register:40f0:8", ["const:aced5c:8", "const:4:8"]]
+ 00aced5c ["CALL", null, ["callee:0046b17c:8"]]
- 00acb9fc bytes 5475e697
+ 00aced5c bytes 0871e697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-179dfb2437c5b5f93ab28b2d9c3ba1dc"></a>

### [`00acbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbb58.md) → [`00aceeb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aceeb8.md) FUN_00aceeb8

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00830cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830cc8.md) [`008cc9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cc/008cc9ac.md) · 呼出先 8件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdf4.md)
- 新版 呼出元 2件 [`00833398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833398.md) [`008cf190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cf190.md) · 呼出先 8件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0046f024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f024.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acbb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbb58.md#insn-00acbb74) · [`00acbb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbb58.md#insn-00acbb88) · [`00acbb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbb58.md#insn-00acbb90)
- 新版 [`00aceed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aceeb8.md#insn-00aceed4) · [`00aceee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aceeb8.md#insn-00aceee8) · [`00aceef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ace/00aceeb8.md#insn-00aceef0)

~~~diff
- 00acbb74 ["INT_ADD", "register:40f0:8", ["const:acbb74:8", "const:4:8"]]
- 00acbb74 ["CALL", null, ["callee:00469e00:8"]]
+ 00aceed4 ["INT_ADD", "register:40f0:8", ["const:aceed4:8", "const:4:8"]]
+ 00aceed4 ["CALL", null, ["callee:00469e00:8"]]
- 00acbb74 bytes 1770e697
+ 00aceed4 bytes cb6be697
- 00acbb88 ["INT_ADD", "register:40f0:8", ["const:acbb88:8", "const:4:8"]]
- 00acbb88 ["CALL", null, ["callee:0046a100:8"]]
+ 00aceee8 ["INT_ADD", "register:40f0:8", ["const:aceee8:8", "const:4:8"]]
+ 00aceee8 ["CALL", null, ["callee:0046a100:8"]]
- 00acbb88 bytes d270e697
+ 00aceee8 bytes 866ce697
- 00acbb90 ["INT_ADD", "register:40f0:8", ["const:acbb90:8", "const:4:8"]]
- 00acbb90 ["CALL", null, ["callee:00854db4:8"]]
+ 00aceef0 ["INT_ADD", "register:40f0:8", ["const:aceef0:8", "const:4:8"]]
+ 00aceef0 ["CALL", null, ["callee:00854db4:8"]]
- 00acbb90 bytes b11af697
+ 00aceef0 bytes b117f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4585c48c76e3306c37e4275288c84d8"></a>

### [`00acbfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbfb0.md) → [`00acf310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf310.md) FUN_00acf310

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`006af7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006af7b4.md) [`00831ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831ff8.md) · 呼出先 3件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00aca87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca87c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`006b17ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b17ec.md) [`008346c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/008346c8.md) · 呼出先 3件 [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00acdbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acd/00acdbdc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acbff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbfb0.md#insn-00acbff8) · [`00acc024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbfb0.md#insn-00acc024) · [`00acc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbfb0.md#insn-00acc034)
- 新版 [`00acf358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf310.md#insn-00acf358) · [`00acf384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf310.md#insn-00acf384) · [`00acf394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf310.md#insn-00acf394)

~~~diff
- 00acbff8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acbff8 ["INT_ADD", "register:40f0:8", ["const:acbff8:8", "const:4:8"]]
- 00acbff8 ["CALLIND", null, ["register:0:8"]]
+ 00acf358 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf358 ["INT_ADD", "register:40f0:8", ["const:acf358:8", "const:4:8"]]
+ 00acf358 ["CALLIND", null, ["register:0:8"]]
- 00acbff8 bytes 00013fd6
+ 00acf358 bytes 00013fd6
- 00acc024 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc024 ["INT_ADD", "register:40f0:8", ["const:acc024:8", "const:4:8"]]
- 00acc024 ["CALLIND", null, ["register:0:8"]]
+ 00acf384 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf384 ["INT_ADD", "register:40f0:8", ["const:acf384:8", "const:4:8"]]
+ 00acf384 ["CALLIND", null, ["register:0:8"]]
- 00acc024 bytes 00013fd6
+ 00acf384 bytes 00013fd6
- 00acc034 ["INT_ADD", "register:40f0:8", ["const:acc034:8", "const:4:8"]]
- 00acc034 ["CALL", null, ["callee:0057e448:8"]]
+ 00acf394 ["INT_ADD", "register:40f0:8", ["const:acf394:8", "const:4:8"]]
+ 00acf394 ["CALL", null, ["callee:0057e448:8"]]
- 00acc034 bytes 79c0ea97
+ 00acf394 bytes 2dbcea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81dc48d6d80f21b260dc4a84bb9e4ae9"></a>

### [`00acc29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc29c.md) → [`00acf5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf5fc.md) FUN_00acf5fc

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`007890ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00789/007890ec.md) [`0082ff7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082ff7c.md) [`008ffd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ffd4c.md) [`00a3f208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3f/00a3f208.md) [`00ac173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac1/00ac173c.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 5件 [`0078b344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078b/0078b344.md) [`00832650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00832/00832650.md) [`00902514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902514.md) [`00a423b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a42/00a423b0.md) [`00ac4a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac4/00ac4a78.md) · 呼出先 1件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acc2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc29c.md#insn-00acc2c8)
- 新版 [`00acf628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf5fc.md#insn-00acf628)

~~~diff
- 00acc2c8 ["INT_ADD", "register:40f0:8", ["const:acc2c8:8", "const:4:8"]]
- 00acc2c8 ["CALL", null, ["callee:00854db4:8"]]
+ 00acf628 ["INT_ADD", "register:40f0:8", ["const:acf628:8", "const:4:8"]]
+ 00acf628 ["CALL", null, ["callee:00854db4:8"]]
- 00acc2c8 bytes e318f697
+ 00acf628 bytes e315f697
~~~


<a id="compare-31eb0fbf74300b071c08c7101c52e005"></a>

### [`00acc350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc350.md) → [`00acf6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf6b0.md) FUN_00acf6b0

採用 · 移動量 `+0x3360` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00ac9c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9c90.md) [`00aca720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca720.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00accff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accff0.md) [`00acda80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acd/00acda80.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc350.md#insn-00acc3bc) · [`00acc3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc350.md#insn-00acc3cc) · [`00acc3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc350.md#insn-00acc3ec)
- 新版 [`00acf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf6b0.md#insn-00acf71c) · [`00acf72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf6b0.md#insn-00acf72c) · [`00acf74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf6b0.md#insn-00acf74c)

~~~diff
- 00acc3bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc3bc ["INT_ADD", "register:40f0:8", ["const:acc3bc:8", "const:4:8"]]
- 00acc3bc ["CALLIND", null, ["register:0:8"]]
+ 00acf71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf71c ["INT_ADD", "register:40f0:8", ["const:acf71c:8", "const:4:8"]]
+ 00acf71c ["CALLIND", null, ["register:0:8"]]
- 00acc3bc bytes 00013fd6
+ 00acf71c bytes 00013fd6
- 00acc3cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc3cc ["INT_ADD", "register:40f0:8", ["const:acc3cc:8", "const:4:8"]]
- 00acc3cc ["CALLIND", null, ["register:0:8"]]
+ 00acf72c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf72c ["INT_ADD", "register:40f0:8", ["const:acf72c:8", "const:4:8"]]
+ 00acf72c ["CALLIND", null, ["register:0:8"]]
- 00acc3cc bytes 00013fd6
+ 00acf72c bytes 00013fd6
- 00acc3ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc3ec ["INT_ADD", "register:40f0:8", ["const:acc3ec:8", "const:4:8"]]
- 00acc3ec ["CALLIND", null, ["register:0:8"]]
+ 00acf74c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf74c ["INT_ADD", "register:40f0:8", ["const:acf74c:8", "const:4:8"]]
+ 00acf74c ["CALLIND", null, ["register:0:8"]]
- 00acc3ec bytes 00013fd6
+ 00acf74c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-973756e1cb656483682a96f7a8424c73"></a>

### [`00acc528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc528.md) → [`00acf888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf888.md) FUN_00acf888

採用 · 移動量 `+0x3360` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00ac9c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9c90.md) [`00aca654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca654.md) [`00aca720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca720.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`00accff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acc/00accff0.md) [`00acd9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acd/00acd9b4.md) [`00acda80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acd/00acda80.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acc594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc528.md#insn-00acc594) · [`00acc5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc528.md#insn-00acc5a4) · [`00acc5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acc528.md#insn-00acc5c4)
- 新版 [`00acf8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf888.md#insn-00acf8f4) · [`00acf904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf888.md#insn-00acf904) · [`00acf924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf888.md#insn-00acf924)

~~~diff
- 00acc594 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc594 ["INT_ADD", "register:40f0:8", ["const:acc594:8", "const:4:8"]]
- 00acc594 ["CALLIND", null, ["register:0:8"]]
+ 00acf8f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf8f4 ["INT_ADD", "register:40f0:8", ["const:acf8f4:8", "const:4:8"]]
+ 00acf8f4 ["CALLIND", null, ["register:0:8"]]
- 00acc594 bytes 00013fd6
+ 00acf8f4 bytes 00013fd6
- 00acc5a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc5a4 ["INT_ADD", "register:40f0:8", ["const:acc5a4:8", "const:4:8"]]
- 00acc5a4 ["CALLIND", null, ["register:0:8"]]
+ 00acf904 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf904 ["INT_ADD", "register:40f0:8", ["const:acf904:8", "const:4:8"]]
+ 00acf904 ["CALLIND", null, ["register:0:8"]]
- 00acc5a4 bytes 00013fd6
+ 00acf904 bytes 00013fd6
- 00acc5c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acc5c4 ["INT_ADD", "register:40f0:8", ["const:acc5c4:8", "const:4:8"]]
- 00acc5c4 ["CALLIND", null, ["register:0:8"]]
+ 00acf924 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00acf924 ["INT_ADD", "register:40f0:8", ["const:acf924:8", "const:4:8"]]
+ 00acf924 ["CALLIND", null, ["register:0:8"]]
- 00acc5c4 bytes 00013fd6
+ 00acf924 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ff9aa273ecd1c66a2c1f49bb5998d64"></a>

### [`00acce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acce44.md) → [`00ad01a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad01a4.md) FUN_00ad01a4

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00936e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936e78.md) · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0093ab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093ab38.md) · 呼出先 4件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00accea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acce44.md#insn-00accea4) · [`00acceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acce44.md#insn-00acceb8) · [`00accec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00acce44.md#insn-00accec8)
- 新版 [`00ad0204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad01a4.md#insn-00ad0204) · [`00ad0218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad01a4.md#insn-00ad0218) · [`00ad0228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad01a4.md#insn-00ad0228)

~~~diff
- 00accea4 ["INT_ADD", "register:40f0:8", ["const:accea4:8", "const:4:8"]]
- 00accea4 ["CALL", null, ["callee:00c58920:8"]]
+ 00ad0204 ["INT_ADD", "register:40f0:8", ["const:ad0204:8", "const:4:8"]]
+ 00ad0204 ["CALL", null, ["callee:00c58920:8"]]
- 00accea4 bytes 53200694
+ 00ad0204 bytes c7210694
- 00acceb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00acceb8 ["INT_ADD", "register:40f0:8", ["const:acceb8:8", "const:4:8"]]
- 00acceb8 ["CALLIND", null, ["register:0:8"]]
+ 00ad0218 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00ad0218 ["INT_ADD", "register:40f0:8", ["const:ad0218:8", "const:4:8"]]
+ 00ad0218 ["CALLIND", null, ["register:0:8"]]
- 00acceb8 bytes 00013fd6
+ 00ad0218 bytes 00013fd6
- 00accec8 ["INT_ADD", "register:40f0:8", ["const:accec8:8", "const:4:8"]]
- 00accec8 ["CALL", null, ["callee:00c58950:8"]]
+ 00ad0228 ["INT_ADD", "register:40f0:8", ["const:ad0228:8", "const:4:8"]]
+ 00ad0228 ["CALL", null, ["callee:00c58950:8"]]
- 00accec8 bytes 56200694
+ 00ad0228 bytes ca210694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96f1a19dcad4541d60d1dd059c2df64d"></a>

### [`00accf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accf3c.md) → [`00ad029c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad029c.md) FUN_00ad029c

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00accf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accf3c.md#insn-00accf9c) · [`00accfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accf3c.md#insn-00accfb0) · [`00accfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accf3c.md#insn-00accfc0)
- 新版 [`00ad02fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad029c.md#insn-00ad02fc) · [`00ad0310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad029c.md#insn-00ad0310) · [`00ad0320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad029c.md#insn-00ad0320)

~~~diff
- 00accf9c ["INT_ADD", "register:40f0:8", ["const:accf9c:8", "const:4:8"]]
- 00accf9c ["CALL", null, ["callee:00c58920:8"]]
+ 00ad02fc ["INT_ADD", "register:40f0:8", ["const:ad02fc:8", "const:4:8"]]
+ 00ad02fc ["CALL", null, ["callee:00c58920:8"]]
- 00accf9c bytes 15200694
+ 00ad02fc bytes 89210694
- 00accfb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00accfb0 ["INT_ADD", "register:40f0:8", ["const:accfb0:8", "const:4:8"]]
- 00accfb0 ["CALLIND", null, ["register:0:8"]]
+ 00ad0310 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00ad0310 ["INT_ADD", "register:40f0:8", ["const:ad0310:8", "const:4:8"]]
+ 00ad0310 ["CALLIND", null, ["register:0:8"]]
- 00accfb0 bytes 00013fd6
+ 00ad0310 bytes 00013fd6
- 00accfc0 ["INT_ADD", "register:40f0:8", ["const:accfc0:8", "const:4:8"]]
- 00accfc0 ["CALL", null, ["callee:00c58950:8"]]
+ 00ad0320 ["INT_ADD", "register:40f0:8", ["const:ad0320:8", "const:4:8"]]
+ 00ad0320 ["CALL", null, ["callee:00c58950:8"]]
- 00accfc0 bytes 18200694
+ 00ad0320 bytes 8c210694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9df0c26d9f14bac18e5101df95491f6e"></a>

### [`00acd214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md) → [`00ad0574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md) FUN_00ad0574

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`009baa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ba/009baa4c.md) [`00acd214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md) · 呼出先 5件 [`00acd214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`009bdb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bd/009bdb94.md) [`00ad0574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md) · 呼出先 5件 [`00ad0574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acd270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md#insn-00acd270) · [`00acd27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md#insn-00acd27c) · [`00acd28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd214.md#insn-00acd28c)
- 新版 [`00ad05d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md#insn-00ad05d0) · [`00ad05dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md#insn-00ad05dc) · [`00ad05ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0574.md#insn-00ad05ec)

~~~diff
- 00acd270 ["INT_ADD", "register:40f0:8", ["const:acd270:8", "const:4:8"]]
- 00acd270 ["CALL", null, ["callee:00c58920:8"]]
+ 00ad05d0 ["INT_ADD", "register:40f0:8", ["const:ad05d0:8", "const:4:8"]]
+ 00ad05d0 ["CALL", null, ["callee:00c58920:8"]]
- 00acd270 bytes 601f0694
+ 00ad05d0 bytes d4200694
- 00acd27c ["INT_ADD", "register:40f0:8", ["const:acd27c:8", "const:4:8"]]
- 00acd27c ["CALL", null, ["local:b0:8"]]
+ 00ad05dc ["INT_ADD", "register:40f0:8", ["const:ad05dc:8", "const:4:8"]]
+ 00ad05dc ["CALL", null, ["local:b0:8"]]
- 00acd27c bytes e6ffff97
+ 00ad05dc bytes e6ffff97
- 00acd28c ["INT_ADD", "register:40f0:8", ["const:acd28c:8", "const:4:8"]]
- 00acd28c ["CALL", null, ["callee:00c58950:8"]]
+ 00ad05ec ["INT_ADD", "register:40f0:8", ["const:ad05ec:8", "const:4:8"]]
+ 00ad05ec ["CALL", null, ["callee:00c58950:8"]]
- 00acd28c bytes 651f0694
+ 00ad05ec bytes d9200694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bbbe76782cb16d1df43dc23b1602e26"></a>

### [`00acd300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd300.md) → [`00ad0660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0660.md) FUN_00ad0660

採用 · 移動量 `+0x3360` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00accd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00ad00d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00d0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acd31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd300.md#insn-00acd31c)
- 新版 [`00ad067c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0660.md#insn-00ad067c)

~~~diff
- 00acd31c ["INT_ADD", "register:40f0:8", ["const:acd31c:8", "const:4:8"]]
- 00acd31c ["CALL", null, ["callee:00ad00d0:8"]]
+ 00ad067c ["INT_ADD", "register:40f0:8", ["const:ad067c:8", "const:4:8"]]
+ 00ad067c ["CALL", null, ["callee:00ad00d0:8"]]
- 00acd31c bytes 95feff97
+ 00ad067c bytes 95feff97
~~~


<a id="compare-f0d5cd8620e439a699f5c457b59e45f0"></a>

### [`00acd33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd33c.md) → [`00ad069c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad069c.md) FUN_00ad069c

採用 · 移動量 `+0x3360` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acd34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd33c.md#insn-00acd34c)
- 新版 [`00ad06ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad069c.md#insn-00ad06ac)

~~~diff
- 00acd34c ["INT_ADD", "register:40f0:8", ["const:acd34c:8", "const:4:8"]]
- 00acd34c ["CALL", null, ["callee:00c5caf0:8"]]
+ 00ad06ac ["INT_ADD", "register:40f0:8", ["const:ad06ac:8", "const:4:8"]]
+ 00ad06ac ["CALL", null, ["callee:00c5caf0:8"]]
- 00acd34c bytes a12f0694
+ 00ad06ac bytes 11310694
~~~


<a id="compare-b0d319deb9c6aa5620056955566916a2"></a>

### [`00acd360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd360.md) → [`00ad06c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad06c0.md) FUN_00ad06c0

採用 · 移動量 `+0x3360` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00acd034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd034.md) · 呼出先 2件 [`00accd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00ad0394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0394.md) · 呼出先 2件 [`00ad00d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00d0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00acd378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd360.md#insn-00acd378)
- 新版 [`00ad06d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad06c0.md#insn-00ad06d8)

~~~diff
- 00acd378 ["INT_ADD", "register:40f0:8", ["const:acd378:8", "const:4:8"]]
- 00acd378 ["CALL", null, ["callee:00ad00d0:8"]]
+ 00ad06d8 ["INT_ADD", "register:40f0:8", ["const:ad06d8:8", "const:4:8"]]
+ 00ad06d8 ["CALL", null, ["callee:00ad00d0:8"]]
- 00acd378 bytes 7efeff97
+ 00ad06d8 bytes 7efeff97
~~~


<a id="compare-be5f8cc46ff290ad06f83d331d4134ea"></a>

### [`00ad0dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad0/00ad0dec.md) → [`00ad414c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad414c.md) FUN_00ad414c

採用 · 移動量 `+0x3360` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ae25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae25a0.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00ae58c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae58c8.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ad0ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad0/00ad0dec.md#insn-00ad0ebc)
- 新版 [`00ad421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad414c.md#insn-00ad421c)

~~~diff
- 00ad0ebc ["INT_ADD", "register:40f0:8", ["const:ad0ebc:8", "const:4:8"]]
- 00ad0ebc ["CALL", null, ["callee:00c58920:8"]]
+ 00ad421c ["INT_ADD", "register:40f0:8", ["const:ad421c:8", "const:4:8"]]
+ 00ad421c ["CALL", null, ["callee:00c58920:8"]]
- 00ad0ebc bytes 4d100694
+ 00ad421c bytes c1110694
~~~


<a id="compare-d789110bd1a8ca9a3f0b43d470fd4e5c"></a>

### [`00aed840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed840.md) → [`00af0b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0b68.md) FUN_00af0b68

採用 · 移動量 `+0x3328` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00aed5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed5c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00af08e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af08e8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aed850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed840.md#insn-00aed850)
- 新版 [`00af0b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0b68.md#insn-00af0b78)

~~~diff
- 00aed850 ["INT_ADD", "register:40f0:8", ["const:aed850:8", "const:4:8"]]
- 00aed850 ["CALL", null, ["callee:00af08e8:8"]]
+ 00af0b78 ["INT_ADD", "register:40f0:8", ["const:af0b78:8", "const:4:8"]]
+ 00af0b78 ["CALL", null, ["callee:00af08e8:8"]]
- 00aed850 bytes 5cffff97
+ 00af0b78 bytes 5cffff97
~~~


<a id="compare-52f1953df365380a8e10dd12e3a486a5"></a>

### [`00b07b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b07/00b07b9c.md) → [`00b0b4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0b4b8.md) FUN_00b0b4b8

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b05f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b05/00b05f90.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00b0968c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b09/00b0968c.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b07c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b07/00b07b9c.md#insn-00b07c04) · [`00b07c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b07/00b07b9c.md#insn-00b07c1c) · [`00b07c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b07/00b07b9c.md#insn-00b07c48)
- 新版 [`00b0b520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0b4b8.md#insn-00b0b520) · [`00b0b538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0b4b8.md#insn-00b0b538) · [`00b0b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0b4b8.md#insn-00b0b564)

~~~diff
- 00b07c04 ["INT_ADD", "register:40f0:8", ["const:b07c04:8", "const:4:8"]]
- 00b07c04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b0b520 ["INT_ADD", "register:40f0:8", ["const:b0b520:8", "const:4:8"]]
+ 00b0b520 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b07c04 bytes 6f450594
+ 00b0b520 bytes 70450594
- 00b07c1c ["INT_ADD", "register:40f0:8", ["const:b07c1c:8", "const:4:8"]]
- 00b07c1c ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b0b538 ["INT_ADD", "register:40f0:8", ["const:b0b538:8", "const:4:8"]]
+ 00b0b538 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b07c1c bytes e9450594
+ 00b0b538 bytes ea450594
- 00b07c48 ["INT_ADD", "register:40f0:8", ["const:b07c48:8", "const:4:8"]]
- 00b07c48 ["CALL", null, ["callee:0043e144:8"]]
+ 00b0b564 ["INT_ADD", "register:40f0:8", ["const:b0b564:8", "const:4:8"]]
+ 00b0b564 ["CALL", null, ["callee:0043e144:8"]]
- 00b07c48 bytes b3d0e497
+ 00b0b564 bytes f8cae497
~~~


<a id="compare-65c48e52b8ab1dba808e06014428c0c0"></a>

### [`00b083e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b083e4.md) → [`00b0bd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0bd00.md) FUN_00b0bd00

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b05f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b05/00b05f90.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00b08700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b08700.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00b0968c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b09/00b0968c.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00b0c01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c01c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b08430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b083e4.md#insn-00b08430) · [`00b08460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b083e4.md#insn-00b08460) · [`00b08474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b083e4.md#insn-00b08474)
- 新版 [`00b0bd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0bd00.md#insn-00b0bd4c) · [`00b0bd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0bd00.md#insn-00b0bd7c) · [`00b0bd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0b/00b0bd00.md#insn-00b0bd90)

~~~diff
- 00b08430 ["INT_ADD", "register:40f0:8", ["const:b08430:8", "const:4:8"]]
- 00b08430 ["CALL", null, ["callee:0043e144:8"]]
+ 00b0bd4c ["INT_ADD", "register:40f0:8", ["const:b0bd4c:8", "const:4:8"]]
+ 00b0bd4c ["CALL", null, ["callee:0043e144:8"]]
- 00b08430 bytes b9cee497
+ 00b0bd4c bytes fec8e497
- 00b08460 ["INT_ADD", "register:40f0:8", ["const:b08460:8", "const:4:8"]]
- 00b08460 ["CALL", null, ["callee:00b0c01c:8"]]
+ 00b0bd7c ["INT_ADD", "register:40f0:8", ["const:b0bd7c:8", "const:4:8"]]
+ 00b0bd7c ["CALL", null, ["callee:00b0c01c:8"]]
- 00b08460 bytes a8000094
+ 00b0bd7c bytes a8000094
- 00b08474 ["INT_ADD", "register:40f0:8", ["const:b08474:8", "const:4:8"]]
- 00b08474 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b0bd90 ["INT_ADD", "register:40f0:8", ["const:b0bd90:8", "const:4:8"]]
+ 00b0bd90 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b08474 bytes 53430594
+ 00b0bd90 bytes 54430594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f2563190ebec0c933dcb515aa4d2d9e"></a>

### [`00b088a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b088a8.md) → [`00b0c1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c1c4.md) FUN_00b0c1c4

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b05f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b05/00b05f90.md) [`00b088a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b088a8.md) · 呼出先 2件 [`00b088a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b088a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00b0968c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b09/00b0968c.md) [`00b0c1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c1c4.md) · 呼出先 2件 [`00b0c1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c1c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b088c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b088a8.md#insn-00b088c8) · [`00b088d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b088a8.md#insn-00b088d4)
- 新版 [`00b0c1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c1c4.md#insn-00b0c1e4) · [`00b0c1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c1c4.md#insn-00b0c1f0)

~~~diff
- 00b088c8 ["INT_ADD", "register:40f0:8", ["const:b088c8:8", "const:4:8"]]
- 00b088c8 ["CALL", null, ["local:b0:8"]]
+ 00b0c1e4 ["INT_ADD", "register:40f0:8", ["const:b0c1e4:8", "const:4:8"]]
+ 00b0c1e4 ["CALL", null, ["local:b0:8"]]
- 00b088c8 bytes f8ffff97
+ 00b0c1e4 bytes f8ffff97
- 00b088d4 ["INT_ADD", "register:40f0:8", ["const:b088d4:8", "const:4:8"]]
- 00b088d4 ["CALL", null, ["local:b0:8"]]
+ 00b0c1f0 ["INT_ADD", "register:40f0:8", ["const:b0c1f0:8", "const:4:8"]]
+ 00b0c1f0 ["CALL", null, ["local:b0:8"]]
- 00b088d4 bytes f5ffff97
+ 00b0c1f0 bytes f5ffff97
~~~


<a id="compare-4f75b5069a0100b0629dc9af276ff4cb"></a>

### [`00b0a030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a030.md) → [`00b0d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0d/00b0d94c.md) FUN_00b0d94c

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0a054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a030.md#insn-00b0a054) · [`00b0a064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a030.md#insn-00b0a064)
- 新版 [`00b0d970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0d/00b0d94c.md#insn-00b0d970) · [`00b0d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0d/00b0d94c.md#insn-00b0d980)

~~~diff
- 00b0a054 ["INT_ADD", "register:40f0:8", ["const:b0a054:8", "const:4:8"]]
- 00b0a054 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b0d970 ["INT_ADD", "register:40f0:8", ["const:b0d970:8", "const:4:8"]]
+ 00b0d970 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b0a054 bytes 633c0594
+ 00b0d970 bytes 643c0594
- 00b0a064 ["INT_ADD", "register:40f0:8", ["const:b0a064:8", "const:4:8"]]
- 00b0a064 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b0d980 ["INT_ADD", "register:40f0:8", ["const:b0d980:8", "const:4:8"]]
+ 00b0d980 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b0a064 bytes 5f3c0594
+ 00b0d980 bytes 603c0594
~~~


<a id="compare-8586d9af03261fde06dda40f68404e85"></a>

### [`00b0a918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a918.md) → [`00b0e234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e234.md) FUN_00b0e234

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`0086bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bb10.md) [`0086bba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bba4.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 2件 [`0086e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e300.md) [`0086e394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e394.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0a934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a918.md#insn-00b0a934) · [`00b0a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0a918.md#insn-00b0a950)
- 新版 [`00b0e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e234.md#insn-00b0e250) · [`00b0e26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e234.md#insn-00b0e26c)

~~~diff
- 00b0a934 ["INT_ADD", "register:40f0:8", ["const:b0a934:8", "const:4:8"]]
- 00b0a934 ["CALL", null, ["callee:0086e394:8"]]
+ 00b0e250 ["INT_ADD", "register:40f0:8", ["const:b0e250:8", "const:4:8"]]
+ 00b0e250 ["CALL", null, ["callee:0086e394:8"]]
- 00b0a934 bytes 9c84f597
+ 00b0e250 bytes 5180f597
- 00b0a950 ["INT_ADD", "register:40f0:8", ["const:b0a950:8", "const:4:8"]]
- 00b0a950 ["CALL", null, ["callee:0086e300:8"]]
+ 00b0e26c ["INT_ADD", "register:40f0:8", ["const:b0e26c:8", "const:4:8"]]
+ 00b0e26c ["CALL", null, ["callee:0086e300:8"]]
- 00b0a950 bytes 7084f597
+ 00b0e26c bytes 2580f597
~~~


<a id="compare-c9132d1d501f9f14e073389557a1cdde"></a>

### [`00b0aa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa1c.md) → [`00b0e338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e338.md) FUN_00b0e338

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 14件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0aa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa1c.md#insn-00b0aa50) · [`00b0aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa1c.md#insn-00b0aa6c) · [`00b0aa88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa1c.md#insn-00b0aa88)
- 新版 [`00b0e36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e338.md#insn-00b0e36c) · [`00b0e388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e338.md#insn-00b0e388) · [`00b0e3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e338.md#insn-00b0e3a4)

~~~diff
- 00b0aa50 ["INT_ADD", "register:40f0:8", ["const:b0aa50:8", "const:4:8"]]
- 00b0aa50 ["CALL", null, ["callee:0086e394:8"]]
+ 00b0e36c ["INT_ADD", "register:40f0:8", ["const:b0e36c:8", "const:4:8"]]
+ 00b0e36c ["CALL", null, ["callee:0086e394:8"]]
- 00b0aa50 bytes 5584f597
+ 00b0e36c bytes 0a80f597
- 00b0aa6c ["INT_ADD", "register:40f0:8", ["const:b0aa6c:8", "const:4:8"]]
- 00b0aa6c ["CALL", null, ["callee:0086e300:8"]]
+ 00b0e388 ["INT_ADD", "register:40f0:8", ["const:b0e388:8", "const:4:8"]]
+ 00b0e388 ["CALL", null, ["callee:0086e300:8"]]
- 00b0aa6c bytes 2984f597
+ 00b0e388 bytes de7ff597
- 00b0aa88 ["INT_ADD", "register:40f0:8", ["const:b0aa88:8", "const:4:8"]]
- 00b0aa88 ["CALL", null, ["callee:00482718:8"]]
+ 00b0e3a4 ["INT_ADD", "register:40f0:8", ["const:b0e3a4:8", "const:4:8"]]
+ 00b0e3a4 ["CALL", null, ["callee:00482718:8"]]
- 00b0aa88 bytes 98d6e597
+ 00b0e3a4 bytes ddd0e597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43e4e5e68ca662e69de5d56a4cabe5e7"></a>

### [`00b0b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0b/00b0b1c0.md) → [`00b0eadc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0eadc.md) FUN_00b0eadc

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 3件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0b1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0b/00b0b1c0.md#insn-00b0b1ec) · [`00b0b208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0b/00b0b1c0.md#insn-00b0b208) · [`00b0b23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0b/00b0b1c0.md#insn-00b0b23c)
- 新版 [`00b0eb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0eadc.md#insn-00b0eb08) · [`00b0eb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0eadc.md#insn-00b0eb24) · [`00b0eb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0eadc.md#insn-00b0eb58)

~~~diff
- 00b0b1ec ["INT_ADD", "register:40f0:8", ["const:b0b1ec:8", "const:4:8"]]
- 00b0b1ec ["CALL", null, ["callee:00483130:8"]]
+ 00b0eb08 ["INT_ADD", "register:40f0:8", ["const:b0eb08:8", "const:4:8"]]
+ 00b0eb08 ["CALL", null, ["callee:00483130:8"]]
- 00b0b1ec bytes 45d7e597
+ 00b0eb08 bytes 8ad1e597
- 00b0b208 ["INT_ADD", "register:40f0:8", ["const:b0b208:8", "const:4:8"]]
- 00b0b208 ["CALL", null, ["callee:00483130:8"]]
+ 00b0eb24 ["INT_ADD", "register:40f0:8", ["const:b0eb24:8", "const:4:8"]]
+ 00b0eb24 ["CALL", null, ["callee:00483130:8"]]
- 00b0b208 bytes 3ed7e597
+ 00b0eb24 bytes 83d1e597
- 00b0b23c ["INT_ADD", "register:40f0:8", ["const:b0b23c:8", "const:4:8"]]
- 00b0b23c ["CALL", null, ["callee:00483188:8"]]
+ 00b0eb58 ["INT_ADD", "register:40f0:8", ["const:b0eb58:8", "const:4:8"]]
+ 00b0eb58 ["CALL", null, ["callee:00483188:8"]]
- 00b0b23c bytes 47d7e597
+ 00b0eb58 bytes 8cd1e597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7615b51323d5da7ba2f4497bba4aee10"></a>

### [`00b0c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0c/00b0c028.md) → [`00b0f944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0f/00b0f944.md) FUN_00b0f944

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`00ad1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1c40.md) [`00ad7d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad7/00ad7d70.md) [`00ad8234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad8/00ad8234.md) [`00ae0378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae0/00ae0378.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 8件 [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) [`00adb09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00adb/00adb09c.md) [`00adb560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00adb/00adb560.md) [`00ae36a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae3/00ae36a0.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0c048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0c/00b0c028.md#insn-00b0c048)
- 新版 [`00b0f964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0f/00b0f944.md#insn-00b0f964)

~~~diff
- 00b0c048 ["INT_ADD", "register:40f0:8", ["const:b0c048:8", "const:4:8"]]
- 00b0c048 ["CALL", null, ["callee:00c5d0a0:8"]]
+ 00b0f964 ["INT_ADD", "register:40f0:8", ["const:b0f964:8", "const:4:8"]]
+ 00b0f964 ["CALL", null, ["callee:00c5d0a0:8"]]
- 00b0c048 bytes ce350594
+ 00b0f964 bytes cf350594
~~~


<a id="compare-725fdce0e6c1e77f83857f6f81e980e2"></a>

### [`00b0db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0db30.md) → [`00b1144c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b1144c.md) FUN_00b1144c

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b0aa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa1c.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b0dd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00b0e338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0e/00b0e338.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b11658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11658.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0db30.md#insn-00b0dbdc) · [`00b0dc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0db30.md#insn-00b0dc20) · [`00b0dc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0db30.md#insn-00b0dc64)
- 新版 [`00b114f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b1144c.md#insn-00b114f8) · [`00b1153c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b1144c.md#insn-00b1153c) · [`00b11580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b1144c.md#insn-00b11580)

~~~diff
- 00b0dbdc ["INT_ADD", "register:40f0:8", ["const:b0dbdc:8", "const:4:8"]]
- 00b0dbdc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b114f8 ["INT_ADD", "register:40f0:8", ["const:b114f8:8", "const:4:8"]]
+ 00b114f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b0dbdc bytes 792d0594
+ 00b114f8 bytes 7a2d0594
- 00b0dc20 ["INT_ADD", "register:40f0:8", ["const:b0dc20:8", "const:4:8"]]
- 00b0dc20 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b1153c ["INT_ADD", "register:40f0:8", ["const:b1153c:8", "const:4:8"]]
+ 00b1153c ["CALL", null, ["callee:00c5cce0:8"]]
- 00b0dc20 bytes e82d0594
+ 00b1153c bytes e92d0594
- 00b0dc64 ["INT_ADD", "register:40f0:8", ["const:b0dc64:8", "const:4:8"]]
- 00b0dc64 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b11580 ["INT_ADD", "register:40f0:8", ["const:b11580:8", "const:4:8"]]
+ 00b11580 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b0dc64 bytes d72d0594
+ 00b11580 bytes d82d0594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c275b5c9d7a9532b5fe1f6da83f74ae"></a>

### [`00b0dd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd64.md) → [`00b11680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11680.md) FUN_00b11680

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b0c1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0c/00b0c1b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b0dd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b0fad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0f/00b0fad0.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b11658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11658.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b0ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd64.md#insn-00b0ddf0) · [`00b0dea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd64.md#insn-00b0dea8) · [`00b0dec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0dd64.md#insn-00b0dec4)
- 新版 [`00b1170c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11680.md#insn-00b1170c) · [`00b117c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11680.md#insn-00b117c4) · [`00b117e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b11/00b11680.md#insn-00b117e0)

~~~diff
- 00b0ddf0 ["INT_ADD", "register:40f0:8", ["const:b0ddf0:8", "const:4:8"]]
- 00b0ddf0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b1170c ["INT_ADD", "register:40f0:8", ["const:b1170c:8", "const:4:8"]]
+ 00b1170c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b0ddf0 bytes f42c0594
+ 00b1170c bytes f52c0594
- 00b0dea8 ["INT_ADD", "register:40f0:8", ["const:b0dea8:8", "const:4:8"]]
- 00b0dea8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b117c4 ["INT_ADD", "register:40f0:8", ["const:b117c4:8", "const:4:8"]]
+ 00b117c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b0dea8 bytes ce2c0594
+ 00b117c4 bytes cf2c0594
- 00b0dec4 ["INT_ADD", "register:40f0:8", ["const:b0dec4:8", "const:4:8"]]
- 00b0dec4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b117e0 ["INT_ADD", "register:40f0:8", ["const:b117e0:8", "const:4:8"]]
+ 00b117e0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b0dec4 bytes c72c0594
+ 00b117e0 bytes c82c0594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8a2447bc26f2656979e37844a78f14b"></a>

### [`00b100d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b100d0.md) → [`00b139ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b139ec.md) FUN_00b139ec

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 2件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 2件 [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b100f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b100d0.md#insn-00b100f0) · [`00b100fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b100d0.md#insn-00b100fc) · [`00b10108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b100d0.md#insn-00b10108)
- 新版 [`00b13a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b139ec.md#insn-00b13a0c) · [`00b13a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b139ec.md#insn-00b13a18) · [`00b13a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b139ec.md#insn-00b13a24)

~~~diff
- 00b100f0 ["INT_ADD", "register:40f0:8", ["const:b100f0:8", "const:4:8"]]
- 00b100f0 ["CALL", null, ["callee:00482990:8"]]
+ 00b13a0c ["INT_ADD", "register:40f0:8", ["const:b13a0c:8", "const:4:8"]]
+ 00b13a0c ["CALL", null, ["callee:00482990:8"]]
- 00b100f0 bytes 9cc1e597
+ 00b13a0c bytes e1bbe597
- 00b100fc ["INT_ADD", "register:40f0:8", ["const:b100fc:8", "const:4:8"]]
- 00b100fc ["CALL", null, ["callee:00482990:8"]]
+ 00b13a18 ["INT_ADD", "register:40f0:8", ["const:b13a18:8", "const:4:8"]]
+ 00b13a18 ["CALL", null, ["callee:00482990:8"]]
- 00b100fc bytes 99c1e597
+ 00b13a18 bytes debbe597
- 00b10108 ["INT_ADD", "register:40f0:8", ["const:b10108:8", "const:4:8"]]
- 00b10108 ["CALL", null, ["callee:00482990:8"]]
+ 00b13a24 ["INT_ADD", "register:40f0:8", ["const:b13a24:8", "const:4:8"]]
+ 00b13a24 ["CALL", null, ["callee:00482990:8"]]
- 00b10108 bytes 96c1e597
+ 00b13a24 bytes dbbbe597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-006e0b6bbb25b64ac07d6cfa3fbaf25b"></a>

### [`00b101f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b101f0.md) → [`00b13b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13b0c.md) FUN_00b13b0c

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 2件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 2件 [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b10210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b101f0.md#insn-00b10210) · [`00b1021c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b101f0.md#insn-00b1021c) · [`00b10228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b101f0.md#insn-00b10228)
- 新版 [`00b13b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13b0c.md#insn-00b13b2c) · [`00b13b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13b0c.md#insn-00b13b38) · [`00b13b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13b0c.md#insn-00b13b44)

~~~diff
- 00b10210 ["INT_ADD", "register:40f0:8", ["const:b10210:8", "const:4:8"]]
- 00b10210 ["CALL", null, ["callee:004833c8:8"]]
+ 00b13b2c ["INT_ADD", "register:40f0:8", ["const:b13b2c:8", "const:4:8"]]
+ 00b13b2c ["CALL", null, ["callee:004833c8:8"]]
- 00b10210 bytes e2c3e597
+ 00b13b2c bytes 27bee597
- 00b1021c ["INT_ADD", "register:40f0:8", ["const:b1021c:8", "const:4:8"]]
- 00b1021c ["CALL", null, ["callee:004833c8:8"]]
+ 00b13b38 ["INT_ADD", "register:40f0:8", ["const:b13b38:8", "const:4:8"]]
+ 00b13b38 ["CALL", null, ["callee:004833c8:8"]]
- 00b1021c bytes dfc3e597
+ 00b13b38 bytes 24bee597
- 00b10228 ["INT_ADD", "register:40f0:8", ["const:b10228:8", "const:4:8"]]
- 00b10228 ["CALL", null, ["callee:004833c8:8"]]
+ 00b13b44 ["INT_ADD", "register:40f0:8", ["const:b13b44:8", "const:4:8"]]
+ 00b13b44 ["CALL", null, ["callee:004833c8:8"]]
- 00b10228 bytes dcc3e597
+ 00b13b44 bytes 21bee597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f1a5b48bb69fbb507bf714598bb5ff3"></a>

### [`00b102b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b102b4.md) → [`00b13bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13bd0.md) FUN_00b13bd0

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b102cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b102b4.md#insn-00b102cc) · [`00b102d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b102b4.md#insn-00b102d8)
- 新版 [`00b13be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13bd0.md#insn-00b13be8) · [`00b13bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13bd0.md#insn-00b13bf4)

~~~diff
- 00b102cc ["INT_ADD", "register:40f0:8", ["const:b102cc:8", "const:4:8"]]
- 00b102cc ["CALL", null, ["callee:00482990:8"]]
+ 00b13be8 ["INT_ADD", "register:40f0:8", ["const:b13be8:8", "const:4:8"]]
+ 00b13be8 ["CALL", null, ["callee:00482990:8"]]
- 00b102cc bytes 25c1e597
+ 00b13be8 bytes 6abbe597
- 00b102d8 ["INT_ADD", "register:40f0:8", ["const:b102d8:8", "const:4:8"]]
- 00b102d8 ["CALL", null, ["callee:00482990:8"]]
+ 00b13bf4 ["INT_ADD", "register:40f0:8", ["const:b13bf4:8", "const:4:8"]]
+ 00b13bf4 ["CALL", null, ["callee:00482990:8"]]
- 00b102d8 bytes 22c1e597
+ 00b13bf4 bytes 67bbe597
~~~


<a id="compare-c413ea525669594f48cc210ae5c5aaa3"></a>

### [`00b102ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b102ec.md) → [`00b13c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13c08.md) FUN_00b13c08

採用 · 移動量 `+0x391c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b1030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b102ec.md#insn-00b1030c)
- 新版 [`00b13c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13c08.md#insn-00b13c28)

~~~diff
- 00b1030c ["INT_ADD", "register:40f0:8", ["const:b1030c:8", "const:4:8"]]
- 00b1030c ["CALL", null, ["callee:004833c8:8"]]
+ 00b13c28 ["INT_ADD", "register:40f0:8", ["const:b13c28:8", "const:4:8"]]
+ 00b13c28 ["CALL", null, ["callee:004833c8:8"]]
- 00b1030c bytes a3c3e597
+ 00b13c28 bytes e8bde597
~~~


<a id="compare-c44d5fa843dfc6d3b4f05319f7c33d1c"></a>

### [`00b10720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b10720.md) → [`00b1403c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b14/00b1403c.md) FUN_00b1403c

採用 · 移動量 `+0x391c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b10908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b10908.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00b12048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b12/00b12048.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00b14224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b14/00b14224.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00b15964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b15/00b15964.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b10760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b10720.md#insn-00b10760) · [`00b10770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b10720.md#insn-00b10770) · [`00b10798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b10/00b10720.md#insn-00b10798)
- 新版 [`00b1407c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b14/00b1403c.md#insn-00b1407c) · [`00b1408c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b14/00b1403c.md#insn-00b1408c) · [`00b140b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b14/00b1403c.md#insn-00b140b4)

~~~diff
- 00b10760 ["INT_ADD", "register:40f0:8", ["const:b10760:8", "const:4:8"]]
- 00b10760 ["CALL", null, ["callee:00489edc:8"]]
+ 00b1407c ["INT_ADD", "register:40f0:8", ["const:b1407c:8", "const:4:8"]]
+ 00b1407c ["CALL", null, ["callee:00489edc:8"]]
- 00b10760 bytes 53dde597
+ 00b1407c bytes 98d7e597
- 00b10770 ["INT_ADD", "register:40f0:8", ["const:b10770:8", "const:4:8"]]
- 00b10770 ["CALL", null, ["callee:00489edc:8"]]
+ 00b1408c ["INT_ADD", "register:40f0:8", ["const:b1408c:8", "const:4:8"]]
+ 00b1408c ["CALL", null, ["callee:00489edc:8"]]
- 00b10770 bytes 4fdde597
+ 00b1408c bytes 94d7e597
- 00b10798 ["INT_ADD", "register:40f0:8", ["const:b10798:8", "const:4:8"]]
- 00b10798 ["CALL", null, ["callee:00489ebc:8"]]
+ 00b140b4 ["INT_ADD", "register:40f0:8", ["const:b140b4:8", "const:4:8"]]
+ 00b140b4 ["CALL", null, ["callee:00489ebc:8"]]
- 00b10798 bytes 3ddde597
+ 00b140b4 bytes 82d7e597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a66ee25e5099ba09380997b513855cf6"></a>

### [`00b2a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md) → [`00b2da5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2da5c.md) FUN_00b2da5c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2a17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md#insn-00b2a17c) · [`00b2a1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md#insn-00b2a1a4)
- 新版 [`00b2dab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2da5c.md#insn-00b2dab8) · [`00b2dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2da5c.md#insn-00b2dae0)

~~~diff
- 00b2a17c ["INT_ADD", "register:40f0:8", ["const:b2a17c:8", "const:4:8"]]
- 00b2a17c ["CALL", null, ["callee:0043e0c0:8"]]
+ 00b2dab8 ["INT_ADD", "register:40f0:8", ["const:b2dab8:8", "const:4:8"]]
+ 00b2dab8 ["CALL", null, ["callee:0043e0c0:8"]]
- 00b2a17c bytes 4547e497
+ 00b2dab8 bytes 8241e497
- 00b2a1a4 ["INT_ADD", "register:40f0:8", ["const:b2a1a4:8", "const:4:8"]]
- 00b2a1a4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00b2dae0 ["INT_ADD", "register:40f0:8", ["const:b2dae0:8", "const:4:8"]]
+ 00b2dae0 ["CALL", null, ["callee:0043e0c0:8"]]
- 00b2a1a4 bytes 3b47e497
+ 00b2dae0 bytes 7841e497
~~~


<a id="compare-b67cb51c421a2edbf8204a89192ffbcb"></a>

### [`00b2a204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md) → [`00b2db40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2db40.md) FUN_00b2db40

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md#insn-00b2a240) · [`00b2a250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md#insn-00b2a250)
- 新版 [`00b2db7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2db40.md#insn-00b2db7c) · [`00b2db8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2db40.md#insn-00b2db8c)

~~~diff
- 00b2a240 ["INT_ADD", "register:40f0:8", ["const:b2a240:8", "const:4:8"]]
- 00b2a240 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2db7c ["INT_ADD", "register:40f0:8", ["const:b2db7c:8", "const:4:8"]]
+ 00b2db7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2a240 bytes e8bb0494
+ 00b2db7c bytes e1bb0494
- 00b2a250 ["INT_ADD", "register:40f0:8", ["const:b2a250:8", "const:4:8"]]
- 00b2a250 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2db8c ["INT_ADD", "register:40f0:8", ["const:b2db8c:8", "const:4:8"]]
+ 00b2db8c ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2a250 bytes e4bb0494
+ 00b2db8c bytes ddbb0494
~~~


<a id="compare-01f95a6e5a01846320f8a0fcdca4cfab"></a>

### [`00b2acfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2acfc.md) → [`00b2e638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2e638.md) FUN_00b2e638

採用 · 移動量 `+0x393c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00753724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00753/00753724.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0075582c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00755/0075582c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2ad74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2acfc.md#insn-00b2ad74) · [`00b2ad98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2acfc.md#insn-00b2ad98) · [`00b2adc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2acfc.md#insn-00b2adc4)
- 新版 [`00b2e6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2e638.md#insn-00b2e6b0) · [`00b2e6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2e638.md#insn-00b2e6d4) · [`00b2e700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2e638.md#insn-00b2e700)

~~~diff
- 00b2ad74 ["INT_ADD", "register:40f0:8", ["const:b2ad74:8", "const:4:8"]]
- 00b2ad74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2e6b0 ["INT_ADD", "register:40f0:8", ["const:b2e6b0:8", "const:4:8"]]
+ 00b2e6b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2ad74 bytes 13b90494
+ 00b2e6b0 bytes 0cb90494
- 00b2ad98 ["INT_ADD", "register:40f0:8", ["const:b2ad98:8", "const:4:8"]]
- 00b2ad98 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2e6d4 ["INT_ADD", "register:40f0:8", ["const:b2e6d4:8", "const:4:8"]]
+ 00b2e6d4 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2ad98 bytes 8ab90494
+ 00b2e6d4 bytes 83b90494
- 00b2adc4 ["INT_ADD", "register:40f0:8", ["const:b2adc4:8", "const:4:8"]]
- 00b2adc4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2e700 ["INT_ADD", "register:40f0:8", ["const:b2e700:8", "const:4:8"]]
+ 00b2e700 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2adc4 bytes 7fb90494
+ 00b2e700 bytes 78b90494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da14a1edefee179d6dbcf1e7c61ee66c"></a>

### [`00b2b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md) → [`00b2ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ead0.md) FUN_00b2ead0

採用 · 移動量 `+0x393c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b324.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b2ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ec60.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b238) · [`00b2b278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b278) · [`00b2b2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b2c4)
- 新版 [`00b2eb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ead0.md#insn-00b2eb74) · [`00b2ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ead0.md#insn-00b2ebb4) · [`00b2ec00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ead0.md#insn-00b2ec00)

~~~diff
- 00b2b238 ["INT_ADD", "register:40f0:8", ["const:b2b238:8", "const:4:8"]]
- 00b2b238 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2eb74 ["INT_ADD", "register:40f0:8", ["const:b2eb74:8", "const:4:8"]]
+ 00b2eb74 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2b238 bytes e2b70494
+ 00b2eb74 bytes dbb70494
- 00b2b278 ["INT_ADD", "register:40f0:8", ["const:b2b278:8", "const:4:8"]]
- 00b2b278 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2ebb4 ["INT_ADD", "register:40f0:8", ["const:b2ebb4:8", "const:4:8"]]
+ 00b2ebb4 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b278 bytes 52b80494
+ 00b2ebb4 bytes 4bb80494
- 00b2b2c4 ["INT_ADD", "register:40f0:8", ["const:b2b2c4:8", "const:4:8"]]
- 00b2b2c4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2ec00 ["INT_ADD", "register:40f0:8", ["const:b2ec00:8", "const:4:8"]]
+ 00b2ec00 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b2c4 bytes 3fb80494
+ 00b2ec00 bytes 38b80494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5129a49cf2229dfc7f82fbc7fc048771"></a>

### [`00b2b478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md) → [`00b2edb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2edb4.md) FUN_00b2edb4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b60c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b2ef48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ef48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b520) · [`00b2b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b560) · [`00b2b5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b5a4)
- 新版 [`00b2ee5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2edb4.md#insn-00b2ee5c) · [`00b2ee9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2edb4.md#insn-00b2ee9c) · [`00b2eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2edb4.md#insn-00b2eee0)

~~~diff
- 00b2b520 ["INT_ADD", "register:40f0:8", ["const:b2b520:8", "const:4:8"]]
- 00b2b520 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2ee5c ["INT_ADD", "register:40f0:8", ["const:b2ee5c:8", "const:4:8"]]
+ 00b2ee5c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2b520 bytes 28b70494
+ 00b2ee5c bytes 21b70494
- 00b2b560 ["INT_ADD", "register:40f0:8", ["const:b2b560:8", "const:4:8"]]
- 00b2b560 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2ee9c ["INT_ADD", "register:40f0:8", ["const:b2ee9c:8", "const:4:8"]]
+ 00b2ee9c ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b560 bytes 98b70494
+ 00b2ee9c bytes 91b70494
- 00b2b5a4 ["INT_ADD", "register:40f0:8", ["const:b2b5a4:8", "const:4:8"]]
- 00b2b5a4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2eee0 ["INT_ADD", "register:40f0:8", ["const:b2eee0:8", "const:4:8"]]
+ 00b2eee0 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b5a4 bytes 87b70494
+ 00b2eee0 bytes 80b70494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-418ffbba36a6bf2b9603ad485ca17021"></a>

### [`00b2b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md) → [`00b2ef5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ef5c.md) FUN_00b2ef5c

採用 · 移動量 `+0x393c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b2f0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f0ec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b6c4) · [`00b2b704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b704) · [`00b2b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b750)
- 新版 [`00b2f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ef5c.md#insn-00b2f000) · [`00b2f040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ef5c.md#insn-00b2f040) · [`00b2f08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2e/00b2ef5c.md#insn-00b2f08c)

~~~diff
- 00b2b6c4 ["INT_ADD", "register:40f0:8", ["const:b2b6c4:8", "const:4:8"]]
- 00b2b6c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2f000 ["INT_ADD", "register:40f0:8", ["const:b2f000:8", "const:4:8"]]
+ 00b2f000 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2b6c4 bytes bfb60494
+ 00b2f000 bytes b8b60494
- 00b2b704 ["INT_ADD", "register:40f0:8", ["const:b2b704:8", "const:4:8"]]
- 00b2b704 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f040 ["INT_ADD", "register:40f0:8", ["const:b2f040:8", "const:4:8"]]
+ 00b2f040 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b704 bytes 2fb70494
+ 00b2f040 bytes 28b70494
- 00b2b750 ["INT_ADD", "register:40f0:8", ["const:b2b750:8", "const:4:8"]]
- 00b2b750 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f08c ["INT_ADD", "register:40f0:8", ["const:b2f08c:8", "const:4:8"]]
+ 00b2f08c ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b750 bytes 1cb70494
+ 00b2f08c bytes 15b70494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46f39e537f859ef4acc8540d85db01a5"></a>

### [`00b2b7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md) → [`00b2f114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f114.md) FUN_00b2f114

採用 · 移動量 `+0x393c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b904.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b2f240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f240.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b850) · [`00b2b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b874) · [`00b2b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b8a0)
- 新版 [`00b2f18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f114.md#insn-00b2f18c) · [`00b2f1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f114.md#insn-00b2f1b0) · [`00b2f1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f114.md#insn-00b2f1dc)

~~~diff
- 00b2b850 ["INT_ADD", "register:40f0:8", ["const:b2b850:8", "const:4:8"]]
- 00b2b850 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2f18c ["INT_ADD", "register:40f0:8", ["const:b2f18c:8", "const:4:8"]]
+ 00b2f18c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2b850 bytes 5cb60494
+ 00b2f18c bytes 55b60494
- 00b2b874 ["INT_ADD", "register:40f0:8", ["const:b2b874:8", "const:4:8"]]
- 00b2b874 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f1b0 ["INT_ADD", "register:40f0:8", ["const:b2f1b0:8", "const:4:8"]]
+ 00b2f1b0 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b874 bytes d3b60494
+ 00b2f1b0 bytes ccb60494
- 00b2b8a0 ["INT_ADD", "register:40f0:8", ["const:b2b8a0:8", "const:4:8"]]
- 00b2b8a0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f1dc ["INT_ADD", "register:40f0:8", ["const:b2f1dc:8", "const:4:8"]]
+ 00b2f1dc ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2b8a0 bytes c8b60494
+ 00b2f1dc bytes c1b60494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e10d07e40ae3a3cf144cbaa132aac26"></a>

### [`00b2b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b918.md) → [`00b2f254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f254.md) FUN_00b2f254

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bad0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00b2f40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f40c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b918.md#insn-00b2b9cc) · [`00b2ba18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b918.md#insn-00b2ba18) · [`00b2ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b918.md#insn-00b2ba70)
- 新版 [`00b2f308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f254.md#insn-00b2f308) · [`00b2f354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f254.md#insn-00b2f354) · [`00b2f3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f254.md#insn-00b2f3ac)

~~~diff
- 00b2b9cc ["INT_ADD", "register:40f0:8", ["const:b2b9cc:8", "const:4:8"]]
- 00b2b9cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2f308 ["INT_ADD", "register:40f0:8", ["const:b2f308:8", "const:4:8"]]
+ 00b2f308 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2b9cc bytes fdb50494
+ 00b2f308 bytes f6b50494
- 00b2ba18 ["INT_ADD", "register:40f0:8", ["const:b2ba18:8", "const:4:8"]]
- 00b2ba18 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f354 ["INT_ADD", "register:40f0:8", ["const:b2f354:8", "const:4:8"]]
+ 00b2f354 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2ba18 bytes 6ab60494
+ 00b2f354 bytes 63b60494
- 00b2ba70 ["INT_ADD", "register:40f0:8", ["const:b2ba70:8", "const:4:8"]]
- 00b2ba70 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b2f3ac ["INT_ADD", "register:40f0:8", ["const:b2f3ac:8", "const:4:8"]]
+ 00b2f3ac ["CALL", null, ["callee:00c5cce0:8"]]
- 00b2ba70 bytes 54b60494
+ 00b2f3ac bytes 4db60494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6118bfecf9568df4865b5fe1ac2d5b7"></a>

### [`00b2bd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md) → [`00b2f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f660.md) FUN_00b2f660

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2bd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd74) · [`00b2bd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd84) · [`00b2bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd94)
- 新版 [`00b2f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f660.md#insn-00b2f6b0) · [`00b2f6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f660.md#insn-00b2f6c0) · [`00b2f6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f660.md#insn-00b2f6d0)

~~~diff
- 00b2bd74 ["INT_ADD", "register:40f0:8", ["const:b2bd74:8", "const:4:8"]]
- 00b2bd74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f6b0 ["INT_ADD", "register:40f0:8", ["const:b2f6b0:8", "const:4:8"]]
+ 00b2f6b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2bd74 bytes 1bb50494
+ 00b2f6b0 bytes 14b50494
- 00b2bd84 ["INT_ADD", "register:40f0:8", ["const:b2bd84:8", "const:4:8"]]
- 00b2bd84 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f6c0 ["INT_ADD", "register:40f0:8", ["const:b2f6c0:8", "const:4:8"]]
+ 00b2f6c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2bd84 bytes 17b50494
+ 00b2f6c0 bytes 10b50494
- 00b2bd94 ["INT_ADD", "register:40f0:8", ["const:b2bd94:8", "const:4:8"]]
- 00b2bd94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f6d0 ["INT_ADD", "register:40f0:8", ["const:b2f6d0:8", "const:4:8"]]
+ 00b2f6d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2bd94 bytes 13b50494
+ 00b2f6d0 bytes 0cb50494
~~~


<a id="compare-fc610f320d48b5b898e86654f67182be"></a>

### [`00b2bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md) → [`00b2f714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f714.md) FUN_00b2f714

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bb50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b2f48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f48c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2be98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2be98) · [`00b2bea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2bea8) · [`00b2beb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2beb8)
- 新版 [`00b2f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f714.md#insn-00b2f7d4) · [`00b2f7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f714.md#insn-00b2f7e4) · [`00b2f7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2f714.md#insn-00b2f7f4)

~~~diff
- 00b2be98 ["INT_ADD", "register:40f0:8", ["const:b2be98:8", "const:4:8"]]
- 00b2be98 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f7d4 ["INT_ADD", "register:40f0:8", ["const:b2f7d4:8", "const:4:8"]]
+ 00b2f7d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2be98 bytes d2b40494
+ 00b2f7d4 bytes cbb40494
- 00b2bea8 ["INT_ADD", "register:40f0:8", ["const:b2bea8:8", "const:4:8"]]
- 00b2bea8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f7e4 ["INT_ADD", "register:40f0:8", ["const:b2f7e4:8", "const:4:8"]]
+ 00b2f7e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2bea8 bytes ceb40494
+ 00b2f7e4 bytes c7b40494
- 00b2beb8 ["INT_ADD", "register:40f0:8", ["const:b2beb8:8", "const:4:8"]]
- 00b2beb8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2f7f4 ["INT_ADD", "register:40f0:8", ["const:b2f7f4:8", "const:4:8"]]
+ 00b2f7f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2beb8 bytes cab40494
+ 00b2f7f4 bytes c3b40494
~~~


<a id="compare-3c356d26bb12abcbc10c8c2bb2f8fafc"></a>

### [`00b2c0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md) → [`00b2fa2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fa2c.md) FUN_00b2fa2c

採用 · 移動量 `+0x393c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`005ea7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ea/005ea7b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c170) · [`00b2c1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c1a4) · [`00b2c1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c1b0)
- 新版 [`00b2faac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fa2c.md#insn-00b2faac) · [`00b2fae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fa2c.md#insn-00b2fae0) · [`00b2faec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fa2c.md#insn-00b2faec)

~~~diff
- 00b2c170 ["INT_ADD", "register:40f0:8", ["const:b2c170:8", "const:4:8"]]
- 00b2c170 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2faac ["INT_ADD", "register:40f0:8", ["const:b2faac:8", "const:4:8"]]
+ 00b2faac ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2c170 bytes 14b40494
+ 00b2faac bytes 0db40494
- 00b2c1a4 ["INT_ADD", "register:40f0:8", ["const:b2c1a4:8", "const:4:8"]]
- 00b2c1a4 ["CALL", null, ["callee:005ea7b0:8"]]
+ 00b2fae0 ["INT_ADD", "register:40f0:8", ["const:b2fae0:8", "const:4:8"]]
+ 00b2fae0 ["CALL", null, ["callee:005ea7b0:8"]]
- 00b2c1a4 bytes fdf0ea97
+ 00b2fae0 bytes 34ebea97
- 00b2c1b0 ["INT_ADD", "register:40f0:8", ["const:b2c1b0:8", "const:4:8"]]
- 00b2c1b0 ["CALL", null, ["callee:005ea7b0:8"]]
+ 00b2faec ["INT_ADD", "register:40f0:8", ["const:b2faec:8", "const:4:8"]]
+ 00b2faec ["CALL", null, ["callee:005ea7b0:8"]]
- 00b2c1b0 bytes faf0ea97
+ 00b2faec bytes 31ebea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff894201917705a4a2c4580b03c331e0"></a>

### [`00b2c25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md) → [`00b2fb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fb98.md) FUN_00b2fb98

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 6件 [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`006528c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/006528c0.md) [`0065294c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/0065294c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 6件 [`00618318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/00618318.md) [`0065490c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00654/0065490c.md) [`00654998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00654/00654998.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c2d4) · [`00b2c2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c2f8) · [`00b2c348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c348)
- 新版 [`00b2fc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fb98.md#insn-00b2fc10) · [`00b2fc34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fb98.md#insn-00b2fc34) · [`00b2fc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fb98.md#insn-00b2fc84)

~~~diff
- 00b2c2d4 ["INT_ADD", "register:40f0:8", ["const:b2c2d4:8", "const:4:8"]]
- 00b2c2d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2fc10 ["INT_ADD", "register:40f0:8", ["const:b2fc10:8", "const:4:8"]]
+ 00b2fc10 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2c2d4 bytes bbb30494
+ 00b2fc10 bytes b4b30494
- 00b2c2f8 ["INT_ADD", "register:40f0:8", ["const:b2c2f8:8", "const:4:8"]]
- 00b2c2f8 ["CALL", null, ["callee:00654998:8"]]
+ 00b2fc34 ["INT_ADD", "register:40f0:8", ["const:b2fc34:8", "const:4:8"]]
+ 00b2fc34 ["CALL", null, ["callee:00654998:8"]]
- 00b2c2f8 bytes 9599ec97
+ 00b2fc34 bytes 5993ec97
- 00b2c348 ["INT_ADD", "register:40f0:8", ["const:b2c348:8", "const:4:8"]]
- 00b2c348 ["CALL", null, ["callee:00618318:8"]]
+ 00b2fc84 ["INT_ADD", "register:40f0:8", ["const:b2fc84:8", "const:4:8"]]
+ 00b2fc84 ["CALL", null, ["callee:00618318:8"]]
- 00b2c348 bytes e1a7eb97
+ 00b2fc84 bytes a5a1eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c04c5a76ee94bb3430135fb156435113"></a>

### [`00b2c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md) → [`00b2fcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md) FUN_00b2fcc0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 11件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`006528c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/006528c0.md) [`0065294c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/0065294c.md) [`00b2c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 11件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00618318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/00618318.md) [`0065490c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00654/0065490c.md) [`00654998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00654/00654998.md) [`00b2ff44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2ff44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md#insn-00b2c428) · [`00b2c488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md#insn-00b2c488) · [`00b2c4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md#insn-00b2c4ac)
- 新版 [`00b2fd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md#insn-00b2fd64) · [`00b2fdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md#insn-00b2fdc4) · [`00b2fde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md#insn-00b2fde8)

~~~diff
- 00b2c428 ["INT_ADD", "register:40f0:8", ["const:b2c428:8", "const:4:8"]]
- 00b2c428 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2fd64 ["INT_ADD", "register:40f0:8", ["const:b2fd64:8", "const:4:8"]]
+ 00b2fd64 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2c428 bytes 66b30494
+ 00b2fd64 bytes 5fb30494
- 00b2c488 ["INT_ADD", "register:40f0:8", ["const:b2c488:8", "const:4:8"]]
- 00b2c488 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b2fdc4 ["INT_ADD", "register:40f0:8", ["const:b2fdc4:8", "const:4:8"]]
+ 00b2fdc4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b2c488 bytes 4eb30494
+ 00b2fdc4 bytes 47b30494
- 00b2c4ac ["INT_ADD", "register:40f0:8", ["const:b2c4ac:8", "const:4:8"]]
- 00b2c4ac ["CALL", null, ["callee:00654998:8"]]
+ 00b2fde8 ["INT_ADD", "register:40f0:8", ["const:b2fde8:8", "const:4:8"]]
+ 00b2fde8 ["CALL", null, ["callee:00654998:8"]]
- 00b2c4ac bytes 2899ec97
+ 00b2fde8 bytes ec92ec97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fcc57d576ed61a22d6a26ac4999ae91"></a>

### [`00b2c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md) → [`00b2ff44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2ff44.md) FUN_00b2ff44

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b2fcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md#insn-00b2c684) · [`00b2c6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md#insn-00b2c6cc)
- 新版 [`00b2ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2ff44.md#insn-00b2ffc0) · [`00b30008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2ff44.md#insn-00b30008)

~~~diff
- 00b2c684 ["INT_ADD", "register:40f0:8", ["const:b2c684:8", "const:4:8"]]
- 00b2c684 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b2ffc0 ["INT_ADD", "register:40f0:8", ["const:b2ffc0:8", "const:4:8"]]
+ 00b2ffc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2c684 bytes d7b20494
+ 00b2ffc0 bytes d0b20494
- 00b2c6cc ["INT_ADD", "register:40f0:8", ["const:b2c6cc:8", "const:4:8"]]
- 00b2c6cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b30008 ["INT_ADD", "register:40f0:8", ["const:b30008:8", "const:4:8"]]
+ 00b30008 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2c6cc bytes c5b20494
+ 00b30008 bytes beb20494
~~~


<a id="compare-66283ede9e550d221fd7f4aca91c4b07"></a>

### [`00b2c724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md) → [`00b30060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30060.md) FUN_00b30060

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b2fcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2f/00b2fcc0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md#insn-00b2c758) · [`00b2c7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md#insn-00b2c7a8)
- 新版 [`00b30094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30060.md#insn-00b30094) · [`00b300e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b30060.md#insn-00b300e4)

~~~diff
- 00b2c758 ["INT_ADD", "register:40f0:8", ["const:b2c758:8", "const:4:8"]]
- 00b2c758 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b30094 ["INT_ADD", "register:40f0:8", ["const:b30094:8", "const:4:8"]]
+ 00b30094 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2c758 bytes a2b20494
+ 00b30094 bytes 9bb20494
- 00b2c7a8 ["INT_ADD", "register:40f0:8", ["const:b2c7a8:8", "const:4:8"]]
- 00b2c7a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b300e4 ["INT_ADD", "register:40f0:8", ["const:b300e4:8", "const:4:8"]]
+ 00b300e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b2c7a8 bytes 8eb20494
+ 00b300e4 bytes 87b20494
~~~


<a id="compare-8f0043098a24535e59dd9ccf47dd44e4"></a>

### [`00b2cee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md) → [`00b3081c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b3081c.md) FUN_00b3081c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b918.md) [`0043b9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b9c8.md) · 呼出先 4件 [`0046ce14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce14.md) [`0046ce2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce2c.md) [`0046ce38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce38.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 2件 [`0043db48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043db48.md) [`0043dbf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dbf8.md) · 呼出先 4件 [`0046f044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f044.md) [`0046f05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f05c.md) [`0046f068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f068.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cef0) · [`00b2cef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cef8) · [`00b2cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cf00)
- 新版 [`00b3082c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b3081c.md#insn-00b3082c) · [`00b30834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b3081c.md#insn-00b30834) · [`00b3083c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b30/00b3081c.md#insn-00b3083c)

~~~diff
- 00b2cef0 ["INT_ADD", "register:40f0:8", ["const:b2cef0:8", "const:4:8"]]
- 00b2cef0 ["CALL", null, ["callee:00854db4:8"]]
+ 00b3082c ["INT_ADD", "register:40f0:8", ["const:b3082c:8", "const:4:8"]]
+ 00b3082c ["CALL", null, ["callee:00854db4:8"]]
- 00b2cef0 bytes d995f497
+ 00b3082c bytes 6291f497
- 00b2cef8 ["INT_ADD", "register:40f0:8", ["const:b2cef8:8", "const:4:8"]]
- 00b2cef8 ["CALL", null, ["callee:0046f05c:8"]]
+ 00b30834 ["INT_ADD", "register:40f0:8", ["const:b30834:8", "const:4:8"]]
+ 00b30834 ["CALL", null, ["callee:0046f05c:8"]]
- 00b2cef8 bytes cdffe497
+ 00b30834 bytes 0afae497
- 00b2cf00 ["INT_ADD", "register:40f0:8", ["const:b2cf00:8", "const:4:8"]]
- 00b2cf00 ["CALL", null, ["callee:00854db4:8"]]
+ 00b3083c ["INT_ADD", "register:40f0:8", ["const:b3083c:8", "const:4:8"]]
+ 00b3083c ["CALL", null, ["callee:00854db4:8"]]
- 00b2cf00 bytes d595f497
+ 00b3083c bytes 5e91f497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-093f3389c304ccdd04e1b3d1d8c409b2"></a>

### [`00b2e570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e570.md) → [`00b31eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31eac.md) FUN_00b31eac

採用 · 移動量 `+0x393c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b6d8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0043d908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d908.md) · 呼出先 1件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e570.md#insn-00b2e58c)
- 新版 [`00b31ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31eac.md#insn-00b31ec8)

~~~diff
- 00b2e58c ["INT_ADD", "register:40f0:8", ["const:b2e58c:8", "const:4:8"]]
- 00b2e58c ["CALL", null, ["callee:00854db4:8"]]
+ 00b31ec8 ["INT_ADD", "register:40f0:8", ["const:b31ec8:8", "const:4:8"]]
+ 00b31ec8 ["CALL", null, ["callee:00854db4:8"]]
- 00b2e58c bytes 3290f497
+ 00b31ec8 bytes bb8bf497
~~~


<a id="compare-33bbcf290b7aa44eff9cf964b6b9358e"></a>

### [`00b2e5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e5b8.md) → [`00b31ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31ef4.md) FUN_00b31ef4

採用 · 移動量 `+0x393c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b6d8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0043d908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d908.md) · 呼出先 1件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e5b8.md#insn-00b2e5d4)
- 新版 [`00b31f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31ef4.md#insn-00b31f10)

~~~diff
- 00b2e5d4 ["INT_ADD", "register:40f0:8", ["const:b2e5d4:8", "const:4:8"]]
- 00b2e5d4 ["CALL", null, ["callee:00854db4:8"]]
+ 00b31f10 ["INT_ADD", "register:40f0:8", ["const:b31f10:8", "const:4:8"]]
+ 00b31f10 ["CALL", null, ["callee:00854db4:8"]]
- 00b2e5d4 bytes 2090f497
+ 00b31f10 bytes a98bf497
~~~


<a id="compare-01a731587e61c5a085bdf6ff8fe10669"></a>

### [`00b2e600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e600.md) → [`00b31f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31f3c.md) FUN_00b31f3c

採用 · 移動量 `+0x393c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b6d8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0043d908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d908.md) · 呼出先 1件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e600.md#insn-00b2e61c)
- 新版 [`00b31f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31f3c.md#insn-00b31f58)

~~~diff
- 00b2e61c ["INT_ADD", "register:40f0:8", ["const:b2e61c:8", "const:4:8"]]
- 00b2e61c ["CALL", null, ["callee:00854db4:8"]]
+ 00b31f58 ["INT_ADD", "register:40f0:8", ["const:b31f58:8", "const:4:8"]]
+ 00b31f58 ["CALL", null, ["callee:00854db4:8"]]
- 00b2e61c bytes 0e90f497
+ 00b31f58 bytes 978bf497
~~~


<a id="compare-2dff320a2b9ea40e665509fda583b1ae"></a>

### [`00b2e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e7ac.md) → [`00b320e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b32/00b320e8.md) FUN_00b320e8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e7ac.md#insn-00b2e7b4)
- 新版 [`00b320f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b32/00b320e8.md#insn-00b320f0)

~~~diff
- 00b2e7b4 ["INT_ADD", "register:40f0:8", ["const:b2e7b4:8", "const:4:8"]]
- 00b2e7b4 ["CALL", null, ["callee:00854db4:8"]]
+ 00b320f0 ["INT_ADD", "register:40f0:8", ["const:b320f0:8", "const:4:8"]]
+ 00b320f0 ["CALL", null, ["callee:00854db4:8"]]
- 00b2e7b4 bytes a88ff497
+ 00b320f0 bytes 318bf497
~~~


<a id="compare-b30ded781efe70afc71b912854bbb7f3"></a>

### [`00b30b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30b04.md) → [`00b34440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b34440.md) FUN_00b34440

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`00664f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664f30.md) [`00664fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664fcc.md) [`0066511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/0066511c.md) [`0070d7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070d/0070d7cc.md) · 呼出先 1件 [`00b3d1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d1a8.md)
- 新版 呼出元 18件 [`0060ccf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0060c/0060ccf0.md) [`00666f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666f7c.md) [`00667018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/00667018.md) [`00667168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/00667168.md) [`0070f944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070f/0070f944.md) · 呼出先 1件 [`00b40ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40ae4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b30b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30b04.md#insn-00b30b0c)
- 新版 [`00b34448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b34440.md#insn-00b34448)

~~~diff
- 00b30b0c ["INT_ADD", "register:40f0:8", ["const:b30b0c:8", "const:4:8"]]
- 00b30b0c ["CALL", null, ["callee:00b40ae4:8"]]
+ 00b34448 ["INT_ADD", "register:40f0:8", ["const:b34448:8", "const:4:8"]]
+ 00b34448 ["CALL", null, ["callee:00b40ae4:8"]]
- 00b30b0c bytes a7310094
+ 00b34448 bytes a7310094
~~~


<a id="compare-31c86feec0d3ba18a0804d28c14a22f8"></a>

### [`00b30ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30ccc.md) → [`00b34608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b34608.md) FUN_00b34608

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 32件 [`005b0078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0078.md) [`005fe058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe058.md) [`0063dd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063dd14.md) [`0064a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064a/0064a930.md) [`006539a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/006539a0.md) · 呼出先 1件 [`00b3d1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d1a8.md)
- 新版 呼出元 32件 [`005b22a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b2/005b22a8.md) [`006002b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006002b0.md) [`0063fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063f/0063fd70.md) [`0064c988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064c/0064c988.md) [`006559ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006559ec.md) · 呼出先 1件 [`00b40ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40ae4.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": null,
    "old": {
      "definition_site": "00b30d0c",
      "incomplete_value": true,
      "site": "00b30d1c",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "INT_ADD",
            "4",
            [
              [
                "live",
                "register:4040:4"
              ],
              [
                "live",
                "register:40a8:4"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b30ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30ccc.md#insn-00b30ce0) · [`00b30cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30ccc.md#insn-00b30cfc)
- 新版 [`00b3461c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b34608.md#insn-00b3461c) · [`00b34638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b34608.md#insn-00b34638)

~~~diff
- 00b30ce0 ["INT_ADD", "register:40f0:8", ["const:b30ce0:8", "const:4:8"]]
- 00b30ce0 ["CALL", null, ["callee:00b40ae4:8"]]
+ 00b3461c ["INT_ADD", "register:40f0:8", ["const:b3461c:8", "const:4:8"]]
+ 00b3461c ["CALL", null, ["callee:00b40ae4:8"]]
- 00b30ce0 bytes 32310094
+ 00b3461c bytes 32310094
- 00b30cfc ["INT_ADD", "register:40f0:8", ["const:b30cfc:8", "const:4:8"]]
- 00b30cfc ["CALL", null, ["callee:00b40ae4:8"]]
+ 00b34638 ["INT_ADD", "register:40f0:8", ["const:b34638:8", "const:4:8"]]
+ 00b34638 ["CALL", null, ["callee:00b40ae4:8"]]
- 00b30cfc bytes 2b310094
+ 00b34638 bytes 2b310094
~~~


<a id="compare-c76dee8e248938df46628b0c269b2f04"></a>

### [`00b35a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md) → [`00b39350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39350.md) FUN_00b39350

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a30) · [`00b35a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a6c) · [`00b35a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a7c)
- 新版 [`00b3936c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39350.md#insn-00b3936c) · [`00b393a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39350.md#insn-00b393a8) · [`00b393b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39350.md#insn-00b393b8)

~~~diff
- 00b35a30 ["INT_ADD", "register:40f0:8", ["const:b35a30:8", "const:4:8"]]
- 00b35a30 ["CALL", null, ["callee:0046fa30:8"]]
+ 00b3936c ["INT_ADD", "register:40f0:8", ["const:b3936c:8", "const:4:8"]]
+ 00b3936c ["CALL", null, ["callee:0046fa30:8"]]
- 00b35a30 bytes 74dfe497
+ 00b3936c bytes b1d9e497
- 00b35a6c ["INT_ADD", "register:40f0:8", ["const:b35a6c:8", "const:4:8"]]
- 00b35a6c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b393a8 ["INT_ADD", "register:40f0:8", ["const:b393a8:8", "const:4:8"]]
+ 00b393a8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b35a6c bytes dd8d0494
+ 00b393a8 bytes d68d0494
- 00b35a7c ["INT_ADD", "register:40f0:8", ["const:b35a7c:8", "const:4:8"]]
- 00b35a7c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b393b8 ["INT_ADD", "register:40f0:8", ["const:b393b8:8", "const:4:8"]]
+ 00b393b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b35a7c bytes d98d0494
+ 00b393b8 bytes d28d0494
~~~


<a id="compare-b819f68a526838f9d5bd317ad27f9cbb"></a>

### [`00b35aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md) → [`00b393e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b393e8.md) FUN_00b393e8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b35594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35594.md) [`00b37d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37d08.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00b38ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b38/00b38ed0.md) [`00b3b644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3b/00b3b644.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b18) · [`00b35b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b28) · [`00b35b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b48)
- 新版 [`00b39454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b393e8.md#insn-00b39454) · [`00b39464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b393e8.md#insn-00b39464) · [`00b39484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b393e8.md#insn-00b39484)

~~~diff
- 00b35b18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35b18 ["INT_ADD", "register:40f0:8", ["const:b35b18:8", "const:4:8"]]
- 00b35b18 ["CALLIND", null, ["register:0:8"]]
+ 00b39454 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b39454 ["INT_ADD", "register:40f0:8", ["const:b39454:8", "const:4:8"]]
+ 00b39454 ["CALLIND", null, ["register:0:8"]]
- 00b35b18 bytes 00013fd6
+ 00b39454 bytes 00013fd6
- 00b35b28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35b28 ["INT_ADD", "register:40f0:8", ["const:b35b28:8", "const:4:8"]]
- 00b35b28 ["CALLIND", null, ["register:0:8"]]
+ 00b39464 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b39464 ["INT_ADD", "register:40f0:8", ["const:b39464:8", "const:4:8"]]
+ 00b39464 ["CALLIND", null, ["register:0:8"]]
- 00b35b28 bytes 00013fd6
+ 00b39464 bytes 00013fd6
- 00b35b48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35b48 ["INT_ADD", "register:40f0:8", ["const:b35b48:8", "const:4:8"]]
- 00b35b48 ["CALLIND", null, ["register:0:8"]]
+ 00b39484 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b39484 ["INT_ADD", "register:40f0:8", ["const:b39484:8", "const:4:8"]]
+ 00b39484 ["CALLIND", null, ["register:0:8"]]
- 00b35b48 bytes 00013fd6
+ 00b39484 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d421e0c667e61e2e7e4226543be675d2"></a>

### [`00b35c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md) → [`00b39550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39550.md) FUN_00b39550

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b3565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b3565c.md) [`00b37dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37dd0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00b38f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b38/00b38f98.md) [`00b3b70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3b/00b3b70c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35c80) · [`00b35c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35c90) · [`00b35cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35cb0)
- 新版 [`00b395bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39550.md#insn-00b395bc) · [`00b395cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39550.md#insn-00b395cc) · [`00b395ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39550.md#insn-00b395ec)

~~~diff
- 00b35c80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35c80 ["INT_ADD", "register:40f0:8", ["const:b35c80:8", "const:4:8"]]
- 00b35c80 ["CALLIND", null, ["register:0:8"]]
+ 00b395bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b395bc ["INT_ADD", "register:40f0:8", ["const:b395bc:8", "const:4:8"]]
+ 00b395bc ["CALLIND", null, ["register:0:8"]]
- 00b35c80 bytes 00013fd6
+ 00b395bc bytes 00013fd6
- 00b35c90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35c90 ["INT_ADD", "register:40f0:8", ["const:b35c90:8", "const:4:8"]]
- 00b35c90 ["CALLIND", null, ["register:0:8"]]
+ 00b395cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b395cc ["INT_ADD", "register:40f0:8", ["const:b395cc:8", "const:4:8"]]
+ 00b395cc ["CALLIND", null, ["register:0:8"]]
- 00b35c90 bytes 00013fd6
+ 00b395cc bytes 00013fd6
- 00b35cb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35cb0 ["INT_ADD", "register:40f0:8", ["const:b35cb0:8", "const:4:8"]]
- 00b35cb0 ["CALLIND", null, ["register:0:8"]]
+ 00b395ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b395ec ["INT_ADD", "register:40f0:8", ["const:b395ec:8", "const:4:8"]]
+ 00b395ec ["CALLIND", null, ["register:0:8"]]
- 00b35cb0 bytes 00013fd6
+ 00b395ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57dc998091a8067b0c19e7ad0d59a35d"></a>

### [`00b35d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md) → [`00b396b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b396b8.md) FUN_00b396b8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b35724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35724.md) · 呼出先 9件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b39060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39060.md) · 呼出先 9件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e1c) · [`00b35e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e40) · [`00b35e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e84)
- 新版 [`00b39758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b396b8.md#insn-00b39758) · [`00b3977c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b396b8.md#insn-00b3977c) · [`00b397c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b396b8.md#insn-00b397c0)

~~~diff
- 00b35e1c ["INT_ADD", "register:40f0:8", ["const:b35e1c:8", "const:4:8"]]
- 00b35e1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b39758 ["INT_ADD", "register:40f0:8", ["const:b39758:8", "const:4:8"]]
+ 00b39758 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b35e1c bytes e98c0494
+ 00b39758 bytes e28c0494
- 00b35e40 ["INT_ADD", "register:40f0:8", ["const:b35e40:8", "const:4:8"]]
- 00b35e40 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b3977c ["INT_ADD", "register:40f0:8", ["const:b3977c:8", "const:4:8"]]
+ 00b3977c ["CALL", null, ["callee:00c5cc30:8"]]
- 00b35e40 bytes 348d0494
+ 00b3977c bytes 2d8d0494
- 00b35e84 ["INT_ADD", "register:40f0:8", ["const:b35e84:8", "const:4:8"]]
- 00b35e84 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b397c0 ["INT_ADD", "register:40f0:8", ["const:b397c0:8", "const:4:8"]]
+ 00b397c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b35e84 bytes cf8c0494
+ 00b397c0 bytes c88c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a94a2e8c836a0ad9e46f874d0be994e4"></a>

### [`00b35f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md) → [`00b398b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b398b4.md) FUN_00b398b4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b35724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35724.md) · 呼出先 9件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b39060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b39060.md) · 呼出先 9件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b36018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b36018) · [`00b3603c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b3603c) · [`00b36080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b36080)
- 新版 [`00b39954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b398b4.md#insn-00b39954) · [`00b39978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b398b4.md#insn-00b39978) · [`00b399bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b39/00b398b4.md#insn-00b399bc)

~~~diff
- 00b36018 ["INT_ADD", "register:40f0:8", ["const:b36018:8", "const:4:8"]]
- 00b36018 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b39954 ["INT_ADD", "register:40f0:8", ["const:b39954:8", "const:4:8"]]
+ 00b39954 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b36018 bytes 6a8c0494
+ 00b39954 bytes 638c0494
- 00b3603c ["INT_ADD", "register:40f0:8", ["const:b3603c:8", "const:4:8"]]
- 00b3603c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b39978 ["INT_ADD", "register:40f0:8", ["const:b39978:8", "const:4:8"]]
+ 00b39978 ["CALL", null, ["callee:00c5cc30:8"]]
- 00b3603c bytes b58c0494
+ 00b39978 bytes ae8c0494
- 00b36080 ["INT_ADD", "register:40f0:8", ["const:b36080:8", "const:4:8"]]
- 00b36080 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b399bc ["INT_ADD", "register:40f0:8", ["const:b399bc:8", "const:4:8"]]
+ 00b399bc ["CALL", null, ["callee:00c5cae0:8"]]
- 00b36080 bytes 508c0494
+ 00b399bc bytes 498c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0f1f3349fb014f60b155e76a2e1b1fc"></a>

### [`00b3c920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c920.md) → [`00b4025c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b4025c.md) FUN_00b4025c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b3c97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c920.md#insn-00b3c97c) · [`00b3c9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c920.md#insn-00b3c9a8) · [`00b3c9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c920.md#insn-00b3c9b8)
- 新版 [`00b402b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b4025c.md#insn-00b402b8) · [`00b402e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b4025c.md#insn-00b402e4) · [`00b402f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b4025c.md#insn-00b402f4)

~~~diff
- 00b3c97c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b3c97c ["INT_ADD", "register:40f0:8", ["const:b3c97c:8", "const:4:8"]]
- 00b3c97c ["CALLIND", null, ["register:0:8"]]
+ 00b402b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b402b8 ["INT_ADD", "register:40f0:8", ["const:b402b8:8", "const:4:8"]]
+ 00b402b8 ["CALLIND", null, ["register:0:8"]]
- 00b3c97c bytes 00013fd6
+ 00b402b8 bytes 00013fd6
- 00b3c9a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b3c9a8 ["INT_ADD", "register:40f0:8", ["const:b3c9a8:8", "const:4:8"]]
- 00b3c9a8 ["CALLIND", null, ["register:0:8"]]
+ 00b402e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b402e4 ["INT_ADD", "register:40f0:8", ["const:b402e4:8", "const:4:8"]]
+ 00b402e4 ["CALLIND", null, ["register:0:8"]]
- 00b3c9a8 bytes 00013fd6
+ 00b402e4 bytes 00013fd6
- 00b3c9b8 ["INT_ADD", "register:40f0:8", ["const:b3c9b8:8", "const:4:8"]]
- 00b3c9b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b402f4 ["INT_ADD", "register:40f0:8", ["const:b402f4:8", "const:4:8"]]
+ 00b402f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b3c9b8 bytes 0a720494
+ 00b402f4 bytes 03720494
~~~


<a id="compare-62ede4d088cf205a598018b93d42c354"></a>

### [`00b3d17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d17c.md) → [`00b40ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40ab8.md) FUN_00b40ab8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) [`00847664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847664.md) · 呼出先 1件 [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md)
- 新版 呼出元 2件 [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) [`00849dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00849/00849dac.md) · 呼出先 1件 [`005ea7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ea/005ea7b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b3d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d17c.md#insn-00b3d190)
- 新版 [`00b40acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40ab8.md#insn-00b40acc)

~~~diff
- 00b3d190 ["INT_ADD", "register:40f0:8", ["const:b3d190:8", "const:4:8"]]
- 00b3d190 ["CALL", null, ["callee:005ea7b0:8"]]
+ 00b40acc ["INT_ADD", "register:40f0:8", ["const:b40acc:8", "const:4:8"]]
+ 00b40acc ["CALL", null, ["callee:005ea7b0:8"]]
- 00b3d190 bytes 02adea97
+ 00b40acc bytes 39a7ea97
~~~


<a id="compare-e569259f72a577101655c6e72da29745"></a>

### [`00b41184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md) → [`00b44ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ac0.md) FUN_00b44ac0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b416c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md) · 呼出先 2件 [`00c5bc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc90.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md)
- 新版 呼出元 1件 [`00b44ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ffc.md) · 呼出先 2件 [`00c5f5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f5b0.md) [`00c5f8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b41194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md#insn-00b41194) · [`00b411a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md#insn-00b411a4)
- 新版 [`00b44ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ac0.md#insn-00b44ad0) · [`00b44ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ac0.md#insn-00b44ae0)

~~~diff
- 00b41194 ["INT_ADD", "register:40f0:8", ["const:b41194:8", "const:4:8"]]
- 00b41194 ["CALL", null, ["callee:00c5f8b0:8"]]
+ 00b44ad0 ["INT_ADD", "register:40f0:8", ["const:b44ad0:8", "const:4:8"]]
+ 00b44ad0 ["CALL", null, ["callee:00c5f8b0:8"]]
- 00b41194 bytes 7f6b0494
+ 00b44ad0 bytes 786b0494
- 00b411a4 ["INT_ADD", "register:40f0:8", ["const:b411a4:8", "const:4:8"]]
- 00b411a4 ["CALL", null, ["callee:00c5f5b0:8"]]
+ 00b44ae0 ["INT_ADD", "register:40f0:8", ["const:b44ae0:8", "const:4:8"]]
+ 00b44ae0 ["CALL", null, ["callee:00c5f5b0:8"]]
- 00b411a4 bytes bb6a0494
+ 00b44ae0 bytes b46a0494
~~~


<a id="compare-9744abcfc2783a7e30f445946cca56b4"></a>

### [`00b42a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42a8c.md) → [`00b463c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b463c8.md) _ZN8firebase9analytics11AddToBundleEP7_JNIEnvP8_jobjectPKcd

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b42ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42a8c.md#insn-00b42ab8) · [`00b42ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42a8c.md#insn-00b42ac4) · [`00b42adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42a8c.md#insn-00b42adc)
- 新版 [`00b463f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b463c8.md#insn-00b463f4) · [`00b46400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b463c8.md#insn-00b46400) · [`00b46418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b46/00b463c8.md#insn-00b46418)

~~~diff
- 00b42ab8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b42ab8 ["INT_ADD", "register:40f0:8", ["const:b42ab8:8", "const:4:8"]]
- 00b42ab8 ["CALLIND", null, ["register:0:8"]]
+ 00b463f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b463f4 ["INT_ADD", "register:40f0:8", ["const:b463f4:8", "const:4:8"]]
+ 00b463f4 ["CALLIND", null, ["register:0:8"]]
- 00b42ab8 bytes 00013fd6
+ 00b463f4 bytes 00013fd6
- 00b42ac4 ["INT_ADD", "register:40f0:8", ["const:b42ac4:8", "const:4:8"]]
- 00b42ac4 ["CALL", null, ["callee:00c5fbe0:8"]]
+ 00b46400 ["INT_ADD", "register:40f0:8", ["const:b46400:8", "const:4:8"]]
+ 00b46400 ["CALL", null, ["callee:00c5fbe0:8"]]
- 00b42ac4 bytes ff650494
+ 00b46400 bytes f8650494
- 00b42adc ["INT_ADD", "register:40f0:8", ["const:b42adc:8", "const:4:8"]]
- 00b42adc ["CALL", null, ["callee:0057728c:8"]]
+ 00b46418 ["INT_ADD", "register:40f0:8", ["const:b46418:8", "const:4:8"]]
+ 00b46418 ["CALL", null, ["callee:0057728c:8"]]
- 00b42adc bytes 60c9e897
+ 00b46418 bytes 9dc3e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2fb023b5ac67ecfbb29d1b15e7b18f3"></a>

### [`00b452cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md) → [`00b48c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48c08.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00b43fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43fc4.md) [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00b47900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b47/00b47900.md) [`00bc1428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc1/00bc1428.md) [`00be3468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00be3/00be3468.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b452ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md#insn-00b452ec)
- 新版 [`00b48c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48c08.md#insn-00b48c28)

~~~diff
- 00b452ec ["INT_ADD", "register:40f0:8", ["const:b452ec:8", "const:4:8"]]
- 00b452ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b48c28 ["INT_ADD", "register:40f0:8", ["const:b48c28:8", "const:4:8"]]
+ 00b48c28 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b452ec bytes bd4f0494
+ 00b48c28 bytes b64f0494
~~~


<a id="compare-30c67e599d21ffbae0abd4a2b88c41ae"></a>

### [`00b45434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md) → [`00b48d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48d70.md) FUN_00b48d70

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00b45464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45464.md) [`00b45960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md) [`00b4598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4598c.md) · 呼出先 2件 [`00b459d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b459d4.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 3件 [`00b48da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48da0.md) [`00b4929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b4929c.md) [`00b492c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b492c8.md) · 呼出先 2件 [`00b49310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49310.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b45448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md#insn-00b45448) · [`00b45460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md#insn-00b45460)
- 新版 [`00b48d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48d70.md#insn-00b48d84) · [`00b48d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48d70.md#insn-00b48d9c)

~~~diff
- 00b45448 ["INT_ADD", "register:40f0:8", ["const:b45448:8", "const:4:8"]]
- 00b45448 ["CALL", null, ["callee:00b49310:8"]]
+ 00b48d84 ["INT_ADD", "register:40f0:8", ["const:b48d84:8", "const:4:8"]]
+ 00b48d84 ["CALL", null, ["callee:00b49310:8"]]
- 00b45448 bytes 63010094
+ 00b48d84 bytes 63010094
- 00b45460 ["INT_ADD", "register:40f0:8", ["const:b45460:8", "const:4:8"]]
- 00b45460 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00b48d9c ["INT_ADD", "register:40f0:8", ["const:b48d9c:8", "const:4:8"]]
+ 00b48d9c ["CALL", null, ["callee:00c5fd90:8"]]
- 00b45460 bytes 045c0494
+ 00b48d9c bytes fd5b0494
~~~


<a id="compare-41e4b3235cef91212df25acb098e3c2f"></a>

### [`00b5718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b5718c.md) → [`00b5aac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aac8.md) _ZN8firebase4util15ContinueBuilderEP7_JNIEnvP8_jobjectS4_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, local_def_use, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b5aae8",
      "incomplete_value": true,
      "site": "00b5aaf0",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b571a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b5718c.md#insn-00b571a4)
- 新版 [`00b5aae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5aac8.md#insn-00b5aae0)

~~~diff
- 00b571a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b571a4 ["INT_ADD", "register:40f0:8", ["const:b571a4:8", "const:4:8"]]
- 00b571a4 ["CALLIND", null, ["register:0:8"]]
+ 00b5aae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5aae0 ["INT_ADD", "register:40f0:8", ["const:b5aae0:8", "const:4:8"]]
+ 00b5aae0 ["CALLIND", null, ["register:0:8"]]
- 00b571a4 bytes 00013fd6
+ 00b5aae0 bytes 00013fd6
~~~


<a id="compare-3697f7db2e6000548ef290568143e667"></a>

### [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) → [`00b5f804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md) FUN_00b5f804

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00b5b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md) [`00b5e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md) [`00b5ea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md) [`00b730c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md) [`00b74270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 9件 [`00b5ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5ed28.md) [`00b62288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b62288.md) [`00b6234c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6234c.md) [`00b76a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b76/00b76a04.md) [`00b77bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b77/00b77bac.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5bf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf04) · [`00b5bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf1c) · [`00b5bf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf5c)
- 新版 [`00b5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md#insn-00b5f840) · [`00b5f858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md#insn-00b5f858) · [`00b5f898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5f804.md#insn-00b5f898)

~~~diff
- 00b5bf04 ["INT_ADD", "register:40f0:8", ["const:b5bf04:8", "const:4:8"]]
- 00b5bf04 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b5f840 ["INT_ADD", "register:40f0:8", ["const:b5f840:8", "const:4:8"]]
+ 00b5f840 ["CALL", null, ["callee:00c5cc30:8"]]
- 00b5bf04 bytes 03f50394
+ 00b5f840 bytes fcf40394
- 00b5bf1c ["INT_ADD", "register:40f0:8", ["const:b5bf1c:8", "const:4:8"]]
- 00b5bf1c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b5f858 ["INT_ADD", "register:40f0:8", ["const:b5f858:8", "const:4:8"]]
+ 00b5f858 ["CALL", null, ["callee:00c5cc30:8"]]
- 00b5bf1c bytes fdf40394
+ 00b5f858 bytes f6f40394
- 00b5bf5c ["INT_ADD", "register:40f0:8", ["const:b5bf5c:8", "const:4:8"]]
- 00b5bf5c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5f898 ["INT_ADD", "register:40f0:8", ["const:b5f898:8", "const:4:8"]]
+ 00b5f898 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5bf5c bytes 99f40394
+ 00b5f898 bytes 92f40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50b839f0f682dcab768e216e59a79b62"></a>

### [`00b5c2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md) → [`00b5fbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fbe0.md) _ZNSt6__ndk16vectorIPN8firebase3AppENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb70.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60490.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c308) · [`00b5c314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c314) · [`00b5c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c340)
- 新版 [`00b5fc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fbe0.md#insn-00b5fc44) · [`00b5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fbe0.md#insn-00b5fc50) · [`00b5fc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fbe0.md#insn-00b5fc7c)

~~~diff
- 00b5c308 ["INT_ADD", "register:40f0:8", ["const:b5c308:8", "const:4:8"]]
- 00b5c308 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00b5fc44 ["INT_ADD", "register:40f0:8", ["const:b5fc44:8", "const:4:8"]]
+ 00b5fc44 ["CALL", null, ["callee:00c5fd90:8"]]
- 00b5c308 bytes 5a000494
+ 00b5fc44 bytes 53000494
- 00b5c314 ["INT_ADD", "register:40f0:8", ["const:b5c314:8", "const:4:8"]]
- 00b5c314 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5fc50 ["INT_ADD", "register:40f0:8", ["const:b5fc50:8", "const:4:8"]]
+ 00b5fc50 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5c314 bytes abf30394
+ 00b5fc50 bytes a4f30394
- 00b5c340 ["INT_ADD", "register:40f0:8", ["const:b5c340:8", "const:4:8"]]
- 00b5c340 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b5fc7c ["INT_ADD", "register:40f0:8", ["const:b5fc7c:8", "const:4:8"]]
+ 00b5fc7c ["CALL", null, ["callee:00c5cc50:8"]]
- 00b5c340 bytes fcf30394
+ 00b5fc7c bytes f5f30394
~~~


<a id="compare-0e3e60ddc525e66e60638d1f660729a7"></a>

### [`00b5c38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md) → [`00b5fcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fcc8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb50.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c490.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)
- 新版 呼出元 1件 [`00c60470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60470.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f880.md) [`00c5fdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fdb0.md) [`00c60220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c408) · [`00b5c41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c41c) · [`00b5c424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c424)
- 新版 [`00b5fd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fcc8.md#insn-00b5fd44) · [`00b5fd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fcc8.md#insn-00b5fd58) · [`00b5fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fcc8.md#insn-00b5fd60)

~~~diff
- 00b5c408 ["INT_ADD", "register:40f0:8", ["const:b5c408:8", "const:4:8"]]
- 00b5c408 ["CALL", null, ["callee:00c60220:8"]]
+ 00b5fd44 ["INT_ADD", "register:40f0:8", ["const:b5fd44:8", "const:4:8"]]
+ 00b5fd44 ["CALL", null, ["callee:00c60220:8"]]
- 00b5c408 bytes 3e010494
+ 00b5fd44 bytes 37010494
- 00b5c41c ["INT_ADD", "register:40f0:8", ["const:b5c41c:8", "const:4:8"]]
- 00b5c41c ["CALL", null, ["callee:00c5fdb0:8"]]
+ 00b5fd58 ["INT_ADD", "register:40f0:8", ["const:b5fd58:8", "const:4:8"]]
+ 00b5fd58 ["CALL", null, ["callee:00c5fdb0:8"]]
- 00b5c41c bytes 1d000494
+ 00b5fd58 bytes 16000494
- 00b5c424 ["INT_ADD", "register:40f0:8", ["const:b5c424:8", "const:4:8"]]
- 00b5c424 ["CALL", null, ["callee:00c5f880:8"]]
+ 00b5fd60 ["INT_ADD", "register:40f0:8", ["const:b5fd60:8", "const:4:8"]]
+ 00b5fd60 ["CALL", null, ["callee:00c5f880:8"]]
- 00b5c424 bytes cffe0394
+ 00b5fd60 bytes c8fe0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24ace827da1ca5adc525003f445f928c"></a>

### [`00b5c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md) → [`00b5fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fd98.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb60.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c490.md) [`00c5cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb60.md)
- 新版 呼出元 1件 [`00c60480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60480.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f880.md) [`00c5fdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fdb0.md) [`00c60480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c478) · [`00b5c484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c484) · [`00b5c498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c498)
- 新版 [`00b5fdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fd98.md#insn-00b5fdb4) · [`00b5fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fd98.md#insn-00b5fdc0) · [`00b5fdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fd98.md#insn-00b5fdd4)

~~~diff
- 00b5c478 ["INT_ADD", "register:40f0:8", ["const:b5c478:8", "const:4:8"]]
- 00b5c478 ["CALL", null, ["callee:00c60480:8"]]
+ 00b5fdb4 ["INT_ADD", "register:40f0:8", ["const:b5fdb4:8", "const:4:8"]]
+ 00b5fdb4 ["CALL", null, ["callee:00c60480:8"]]
- 00b5c478 bytes ba010494
+ 00b5fdb4 bytes b3010494
- 00b5c484 ["INT_ADD", "register:40f0:8", ["const:b5c484:8", "const:4:8"]]
- 00b5c484 ["CALL", null, ["callee:00c60480:8"]]
+ 00b5fdc0 ["INT_ADD", "register:40f0:8", ["const:b5fdc0:8", "const:4:8"]]
+ 00b5fdc0 ["CALL", null, ["callee:00c60480:8"]]
- 00b5c484 bytes b7010494
+ 00b5fdc0 bytes b0010494
- 00b5c498 ["INT_ADD", "register:40f0:8", ["const:b5c498:8", "const:4:8"]]
- 00b5c498 ["CALL", null, ["callee:00c5fdb0:8"]]
+ 00b5fdd4 ["INT_ADD", "register:40f0:8", ["const:b5fdd4:8", "const:4:8"]]
+ 00b5fdd4 ["CALL", null, ["callee:00c5fdb0:8"]]
- 00b5c498 bytes feff0394
+ 00b5fdd4 bytes f7ff0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c42a6409c03a0c659431f5d9859e49f"></a>

### [`00b5c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md) → [`00b5fe64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe64.md) _ZNK8firebase10LoggerBase8LogDebugEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5a0) · [`00b5c5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5cc) · [`00b5c5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5f4)
- 新版 [`00b5fedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe64.md#insn-00b5fedc) · [`00b5ff08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe64.md#insn-00b5ff08) · [`00b5ff30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5f/00b5fe64.md#insn-00b5ff30)

~~~diff
- 00b5c5a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c5a0 ["INT_ADD", "register:40f0:8", ["const:b5c5a0:8", "const:4:8"]]
- 00b5c5a0 ["CALLIND", null, ["register:0:8"]]
+ 00b5fedc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5fedc ["INT_ADD", "register:40f0:8", ["const:b5fedc:8", "const:4:8"]]
+ 00b5fedc ["CALLIND", null, ["register:0:8"]]
- 00b5c5a0 bytes 00013fd6
+ 00b5fedc bytes 00013fd6
- 00b5c5cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c5cc ["INT_ADD", "register:40f0:8", ["const:b5c5cc:8", "const:4:8"]]
- 00b5c5cc ["CALLIND", null, ["register:0:8"]]
+ 00b5ff08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ff08 ["INT_ADD", "register:40f0:8", ["const:b5ff08:8", "const:4:8"]]
+ 00b5ff08 ["CALLIND", null, ["register:0:8"]]
- 00b5c5cc bytes 00013fd6
+ 00b5ff08 bytes 00013fd6
- 00b5c5f4 ["INT_ADD", "register:40f0:8", ["const:b5c5f4:8", "const:4:8"]]
- 00b5c5f4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b5ff30 ["INT_ADD", "register:40f0:8", ["const:b5ff30:8", "const:4:8"]]
+ 00b5ff30 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5c5f4 bytes 07f30394
+ 00b5ff30 bytes 00f30394
~~~


<a id="compare-fb217b6ad13dcc8fed193da9e79fecd7"></a>

### [`00b5c830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md) → [`00b6016c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6016c.md) _ZNK8firebase10LoggerBase8LogErrorEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8a8) · [`00b5c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8d4) · [`00b5c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8fc)
- 新版 [`00b601e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6016c.md#insn-00b601e4) · [`00b60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6016c.md#insn-00b60210) · [`00b60238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6016c.md#insn-00b60238)

~~~diff
- 00b5c8a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c8a8 ["INT_ADD", "register:40f0:8", ["const:b5c8a8:8", "const:4:8"]]
- 00b5c8a8 ["CALLIND", null, ["register:0:8"]]
+ 00b601e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b601e4 ["INT_ADD", "register:40f0:8", ["const:b601e4:8", "const:4:8"]]
+ 00b601e4 ["CALLIND", null, ["register:0:8"]]
- 00b5c8a8 bytes 00013fd6
+ 00b601e4 bytes 00013fd6
- 00b5c8d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c8d4 ["INT_ADD", "register:40f0:8", ["const:b5c8d4:8", "const:4:8"]]
- 00b5c8d4 ["CALLIND", null, ["register:0:8"]]
+ 00b60210 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60210 ["INT_ADD", "register:40f0:8", ["const:b60210:8", "const:4:8"]]
+ 00b60210 ["CALLIND", null, ["register:0:8"]]
- 00b5c8d4 bytes 00013fd6
+ 00b60210 bytes 00013fd6
- 00b5c8fc ["INT_ADD", "register:40f0:8", ["const:b5c8fc:8", "const:4:8"]]
- 00b5c8fc ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b60238 ["INT_ADD", "register:40f0:8", ["const:b60238:8", "const:4:8"]]
+ 00b60238 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5c8fc bytes 45f20394
+ 00b60238 bytes 3ef20394
~~~


<a id="compare-ba5373f2710460d8cfe76df54a4e8ab2"></a>

### [`00b5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md) → [`00b6023c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6023c.md) _ZNK8firebase10LoggerBase9LogAssertEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c978) · [`00b5c9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c9a4) · [`00b5c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c9cc)
- 新版 [`00b602b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6023c.md#insn-00b602b4) · [`00b602e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6023c.md#insn-00b602e0) · [`00b60308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6023c.md#insn-00b60308)

~~~diff
- 00b5c978 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c978 ["INT_ADD", "register:40f0:8", ["const:b5c978:8", "const:4:8"]]
- 00b5c978 ["CALLIND", null, ["register:0:8"]]
+ 00b602b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b602b4 ["INT_ADD", "register:40f0:8", ["const:b602b4:8", "const:4:8"]]
+ 00b602b4 ["CALLIND", null, ["register:0:8"]]
- 00b5c978 bytes 00013fd6
+ 00b602b4 bytes 00013fd6
- 00b5c9a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c9a4 ["INT_ADD", "register:40f0:8", ["const:b5c9a4:8", "const:4:8"]]
- 00b5c9a4 ["CALLIND", null, ["register:0:8"]]
+ 00b602e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b602e0 ["INT_ADD", "register:40f0:8", ["const:b602e0:8", "const:4:8"]]
+ 00b602e0 ["CALLIND", null, ["register:0:8"]]
- 00b5c9a4 bytes 00013fd6
+ 00b602e0 bytes 00013fd6
- 00b5c9cc ["INT_ADD", "register:40f0:8", ["const:b5c9cc:8", "const:4:8"]]
- 00b5c9cc ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b60308 ["INT_ADD", "register:40f0:8", ["const:b60308:8", "const:4:8"]]
+ 00b60308 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5c9cc bytes 11f20394
+ 00b60308 bytes 0af20394
~~~


<a id="compare-62bf30a0c9f32ba2e5045369de6f9e84"></a>

### [`00b5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md) → [`00b6030c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6030c.md) _ZNK8firebase10LoggerBase10LogMessageENS_8LogLevelEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5ca50) · [`00b5ca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5ca7c) · [`00b5caa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5caa8)
- 新版 [`00b6038c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6030c.md#insn-00b6038c) · [`00b603b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6030c.md#insn-00b603b8) · [`00b603e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6030c.md#insn-00b603e4)

~~~diff
- 00b5ca50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5ca50 ["INT_ADD", "register:40f0:8", ["const:b5ca50:8", "const:4:8"]]
- 00b5ca50 ["CALLIND", null, ["register:0:8"]]
+ 00b6038c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6038c ["INT_ADD", "register:40f0:8", ["const:b6038c:8", "const:4:8"]]
+ 00b6038c ["CALLIND", null, ["register:0:8"]]
- 00b5ca50 bytes 00013fd6
+ 00b6038c bytes 00013fd6
- 00b5ca7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5ca7c ["INT_ADD", "register:40f0:8", ["const:b5ca7c:8", "const:4:8"]]
- 00b5ca7c ["CALLIND", null, ["register:0:8"]]
+ 00b603b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b603b8 ["INT_ADD", "register:40f0:8", ["const:b603b8:8", "const:4:8"]]
+ 00b603b8 ["CALLIND", null, ["register:0:8"]]
- 00b5ca7c bytes 00013fd6
+ 00b603b8 bytes 00013fd6
- 00b5caa8 ["INT_ADD", "register:40f0:8", ["const:b5caa8:8", "const:4:8"]]
- 00b5caa8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b603e4 ["INT_ADD", "register:40f0:8", ["const:b603e4:8", "const:4:8"]]
+ 00b603e4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5caa8 bytes daf10394
+ 00b603e4 bytes d3f10394
~~~


<a id="compare-4ec02fd95d4254c077248b076ee5ef08"></a>

### [`00b5caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md) → [`00b603e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b603e8.md) _ZNK8firebase10LoggerBase11LogMessageVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5cae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cae8) · [`00b5cb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cb14) · [`00b5cb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cb3c)
- 新版 [`00b60424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b603e8.md#insn-00b60424) · [`00b60450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b603e8.md#insn-00b60450) · [`00b60478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b603e8.md#insn-00b60478)

~~~diff
- 00b5cae8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cae8 ["INT_ADD", "register:40f0:8", ["const:b5cae8:8", "const:4:8"]]
- 00b5cae8 ["CALLIND", null, ["register:0:8"]]
+ 00b60424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60424 ["INT_ADD", "register:40f0:8", ["const:b60424:8", "const:4:8"]]
+ 00b60424 ["CALLIND", null, ["register:0:8"]]
- 00b5cae8 bytes 00013fd6
+ 00b60424 bytes 00013fd6
- 00b5cb14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cb14 ["INT_ADD", "register:40f0:8", ["const:b5cb14:8", "const:4:8"]]
- 00b5cb14 ["CALLIND", null, ["register:0:8"]]
+ 00b60450 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60450 ["INT_ADD", "register:40f0:8", ["const:b60450:8", "const:4:8"]]
+ 00b60450 ["CALLIND", null, ["register:0:8"]]
- 00b5cb14 bytes 00013fd6
+ 00b60450 bytes 00013fd6
- 00b5cb3c ["INT_ADD", "register:40f0:8", ["const:b5cb3c:8", "const:4:8"]]
- 00b5cb3c ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b60478 ["INT_ADD", "register:40f0:8", ["const:b60478:8", "const:4:8"]]
+ 00b60478 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5cb3c bytes b5f10394
+ 00b60478 bytes aef10394
~~~


<a id="compare-35dd03f1d0ecfce9d592f40493517f26"></a>

### [`00b5cb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md) → [`00b6048c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6048c.md) _ZNK8firebase12SystemLogger15LogMessageImplVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5cb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md#insn-00b5cb84) · [`00b5cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md#insn-00b5cba8)
- 新版 [`00b604c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6048c.md#insn-00b604c0) · [`00b604e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6048c.md#insn-00b604e4)

~~~diff
- 00b5cb84 ["INT_ADD", "register:40f0:8", ["const:b5cb84:8", "const:4:8"]]
- 00b5cb84 ["CALL", null, ["callee:00c5fd70:8"]]
+ 00b604c0 ["INT_ADD", "register:40f0:8", ["const:b604c0:8", "const:4:8"]]
+ 00b604c0 ["CALL", null, ["callee:00c5fd70:8"]]
- 00b5cb84 bytes 33fe0394
+ 00b604c0 bytes 2cfe0394
- 00b5cba8 ["INT_ADD", "register:40f0:8", ["const:b5cba8:8", "const:4:8"]]
- 00b5cba8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b604e4 ["INT_ADD", "register:40f0:8", ["const:b604e4:8", "const:4:8"]]
+ 00b604e4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5cba8 bytes 9af10394
+ 00b604e4 bytes 93f10394
~~~


<a id="compare-ec4b79216aa3fe3f4a66d4425824e421"></a>

### [`00b5cbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md) → [`00b604fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b604fc.md) _ZNK8firebase6Logger15LogMessageImplVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc00) · [`00b5cc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc2c) · [`00b5cc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc54)
- 新版 [`00b6053c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b604fc.md#insn-00b6053c) · [`00b60568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b604fc.md#insn-00b60568) · [`00b60590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b604fc.md#insn-00b60590)

~~~diff
- 00b5cc00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cc00 ["INT_ADD", "register:40f0:8", ["const:b5cc00:8", "const:4:8"]]
- 00b5cc00 ["CALLIND", null, ["register:0:8"]]
+ 00b6053c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6053c ["INT_ADD", "register:40f0:8", ["const:b6053c:8", "const:4:8"]]
+ 00b6053c ["CALLIND", null, ["register:0:8"]]
- 00b5cc00 bytes 00013fd6
+ 00b6053c bytes 00013fd6
- 00b5cc2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cc2c ["INT_ADD", "register:40f0:8", ["const:b5cc2c:8", "const:4:8"]]
- 00b5cc2c ["CALLIND", null, ["register:0:8"]]
+ 00b60568 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b60568 ["INT_ADD", "register:40f0:8", ["const:b60568:8", "const:4:8"]]
+ 00b60568 ["CALLIND", null, ["register:0:8"]]
- 00b5cc2c bytes 00013fd6
+ 00b60568 bytes 00013fd6
- 00b5cc54 ["INT_ADD", "register:40f0:8", ["const:b5cc54:8", "const:4:8"]]
- 00b5cc54 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b60590 ["INT_ADD", "register:40f0:8", ["const:b60590:8", "const:4:8"]]
+ 00b60590 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b5cc54 bytes 6ff10394
+ 00b60590 bytes 68f10394
~~~


<a id="compare-498105ca49c132acb3edba23d8d7ff3f"></a>

### [`00b5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md) → [`00b6067c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6067c.md) _ZN8firebase8callback18CallbackDispatcher14FlushCallbacksEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ce50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce50.md) · 呼出先 4件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c60770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60770.md) · 呼出先 4件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cd60) · [`00b5cd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cd78) · [`00b5cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cdbc)
- 新版 [`00b6069c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6067c.md#insn-00b6069c) · [`00b606b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6067c.md#insn-00b606b4) · [`00b606f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b60/00b6067c.md#insn-00b606f8)

~~~diff
- 00b5cd60 ["INT_ADD", "register:40f0:8", ["const:b5cd60:8", "const:4:8"]]
- 00b5cd60 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b6069c ["INT_ADD", "register:40f0:8", ["const:b6069c:8", "const:4:8"]]
+ 00b6069c ["CALL", null, ["callee:00c5f650:8"]]
- 00b5cd60 bytes f4fb0394
+ 00b6069c bytes edfb0394
- 00b5cd78 ["INT_ADD", "register:40f0:8", ["const:b5cd78:8", "const:4:8"]]
- 00b5cd78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b606b4 ["INT_ADD", "register:40f0:8", ["const:b606b4:8", "const:4:8"]]
+ 00b606b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b5cd78 bytes 1af10394
+ 00b606b4 bytes 13f10394
- 00b5cdbc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cdbc ["INT_ADD", "register:40f0:8", ["const:b5cdbc:8", "const:4:8"]]
- 00b5cdbc ["CALLIND", null, ["register:0:8"]]
+ 00b606f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b606f8 ["INT_ADD", "register:40f0:8", ["const:b606f8:8", "const:4:8"]]
+ 00b606f8 ["CALLIND", null, ["register:0:8"]]
- 00b5cdbc bytes 00013fd6
+ 00b606f8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92ed0fc5b7b48395493aa65d4ac34fcd"></a>

### [`00b5f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md) → [`00b6296c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6296c.md) _ZNK8firebase4Path14FrontDirectoryEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c60840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60840.md) [`00c60850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5f068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f068) · [`00b5f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f074) · [`00b5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f030.md#insn-00b5f0b0)
- 新版 [`00b629a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6296c.md#insn-00b629a4) · [`00b629b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6296c.md#insn-00b629b0) · [`00b629ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b62/00b6296c.md#insn-00b629ec)

~~~diff
- 00b5f068 ["INT_ADD", "register:40f0:8", ["const:b5f068:8", "const:4:8"]]
- 00b5f068 ["CALL", null, ["callee:00c60850:8"]]
+ 00b629a4 ["INT_ADD", "register:40f0:8", ["const:b629a4:8", "const:4:8"]]
+ 00b629a4 ["CALL", null, ["callee:00c60850:8"]]
- 00b5f068 bytes b2f70394
+ 00b629a4 bytes abf70394
- 00b5f074 ["INT_ADD", "register:40f0:8", ["const:b5f074:8", "const:4:8"]]
- 00b5f074 ["CALL", null, ["callee:00c60840:8"]]
+ 00b629b0 ["INT_ADD", "register:40f0:8", ["const:b629b0:8", "const:4:8"]]
+ 00b629b0 ["CALL", null, ["callee:00c60840:8"]]
- 00b5f074 bytes abf70394
+ 00b629b0 bytes a4f70394
- 00b5f0b0 ["INT_ADD", "register:40f0:8", ["const:b5f0b0:8", "const:4:8"]]
- 00b5f0b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b629ec ["INT_ADD", "register:40f0:8", ["const:b629ec:8", "const:4:8"]]
+ 00b629ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00b5f0b0 bytes 4ce80394
+ 00b629ec bytes 45e80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b55c46fecb1d80b6b0af92ccfe74c2b2"></a>

### [`00b5f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md) → [`00b632ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b632ac.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertIPKcEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr38__li

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf50.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)
- 新版 呼出元 1件 [`00c60870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60870.md) · 呼出先 7件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5fa80) · [`00b5faac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5faac) · [`00b5fb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5f970.md#insn-00b5fb3c)
- 新版 [`00b633bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b632ac.md#insn-00b633bc) · [`00b633e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b632ac.md#insn-00b633e8) · [`00b63478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b632ac.md#insn-00b63478)

~~~diff
- 00b5fa80 ["INT_ADD", "register:40f0:8", ["const:b5fa80:8", "const:4:8"]]
- 00b5fa80 ["CALL", null, ["callee:00c5f530:8"]]
+ 00b633bc ["INT_ADD", "register:40f0:8", ["const:b633bc:8", "const:4:8"]]
+ 00b633bc ["CALL", null, ["callee:00c5f530:8"]]
- 00b5fa80 bytes 64f00394
+ 00b633bc bytes 5df00394
- 00b5faac ["INT_ADD", "register:40f0:8", ["const:b5faac:8", "const:4:8"]]
- 00b5faac ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b633e8 ["INT_ADD", "register:40f0:8", ["const:b633e8:8", "const:4:8"]]
+ 00b633e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5faac bytes c5e50394
+ 00b633e8 bytes bee50394
- 00b5fb3c ["INT_ADD", "register:40f0:8", ["const:b5fb3c:8", "const:4:8"]]
- 00b5fb3c ["CALL", null, ["callee:00c60870:8"]]
+ 00b63478 ["INT_ADD", "register:40f0:8", ["const:b63478:8", "const:4:8"]]
+ 00b63478 ["CALL", null, ["callee:00c60870:8"]]
- 00b5fb3c bytes 05f50394
+ 00b63478 bytes fef40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a875c3a9002d4bb46551bfdb3465a298"></a>

### [`00b5fee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md) → [`00b63824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63824.md) _ZN8firebase17FutureBackingData22ClearExistingCallbacksEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfb0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c608d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c608d0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5ff14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff14) · [`00b5ff30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff30) · [`00b5ff8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fee8.md#insn-00b5ff8c)
- 新版 [`00b63850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63824.md#insn-00b63850) · [`00b6386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63824.md#insn-00b6386c) · [`00b638c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63824.md#insn-00b638c8)

~~~diff
- 00b5ff14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5ff14 ["INT_ADD", "register:40f0:8", ["const:b5ff14:8", "const:4:8"]]
- 00b5ff14 ["CALLIND", null, ["register:0:8"]]
+ 00b63850 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b63850 ["INT_ADD", "register:40f0:8", ["const:b63850:8", "const:4:8"]]
+ 00b63850 ["CALLIND", null, ["register:0:8"]]
- 00b5ff14 bytes 00013fd6
+ 00b63850 bytes 00013fd6
- 00b5ff30 ["INT_ADD", "register:40f0:8", ["const:b5ff30:8", "const:4:8"]]
- 00b5ff30 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b6386c ["INT_ADD", "register:40f0:8", ["const:b6386c:8", "const:4:8"]]
+ 00b6386c ["CALL", null, ["callee:00c5cb00:8"]]
- 00b5ff30 bytes ace40394
+ 00b6386c bytes a5e40394
- 00b5ff8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5ff8c ["INT_ADD", "register:40f0:8", ["const:b5ff8c:8", "const:4:8"]]
- 00b5ff8c ["CALLIND", null, ["register:0:8"]]
+ 00b638c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b638c8 ["INT_ADD", "register:40f0:8", ["const:b638c8:8", "const:4:8"]]
+ 00b638c8 ["CALLIND", null, ["register:0:8"]]
- 00b5ff8c bytes 00013fd6
+ 00b638c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f413a34f73f5d165475bfa317ab94e4d"></a>

### [`00b601dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b601dc.md) → [`00b63b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63b18.md) _ZN8firebase26ReferenceCountedFutureImplD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d000.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b601ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b601dc.md#insn-00b601ec)
- 新版 [`00b63b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b63/00b63b18.md#insn-00b63b28)

~~~diff
- 00b601ec ["INT_ADD", "register:40f0:8", ["const:b601ec:8", "const:4:8"]]
- 00b601ec ["CALL", null, ["callee:00c60920:8"]]
+ 00b63b28 ["INT_ADD", "register:40f0:8", ["const:b63b28:8", "const:4:8"]]
+ 00b63b28 ["CALL", null, ["callee:00c60920:8"]]
- 00b601ec bytes 85f30394
+ 00b63b28 bytes 7ef30394
~~~


<a id="compare-0a3dcabe32cd19f1e6441cdb79f38643"></a>

### [`00b60f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md) → [`00b6486c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6486c.md) _ZNK8firebase26ReferenceCountedFutureImpl15GetFutureStatusERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b60f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f50) · [`00b60f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f5c) · [`00b60f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60f30.md#insn-00b60f9c)
- 新版 [`00b6488c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6486c.md#insn-00b6488c) · [`00b64898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6486c.md#insn-00b64898) · [`00b648d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b6486c.md#insn-00b648d8)

~~~diff
- 00b60f50 ["INT_ADD", "register:40f0:8", ["const:b60f50:8", "const:4:8"]]
- 00b60f50 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b6488c ["INT_ADD", "register:40f0:8", ["const:b6488c:8", "const:4:8"]]
+ 00b6488c ["CALL", null, ["callee:00c5f650:8"]]
- 00b60f50 bytes 78eb0394
+ 00b6488c bytes 71eb0394
- 00b60f5c ["INT_ADD", "register:40f0:8", ["const:b60f5c:8", "const:4:8"]]
- 00b60f5c ["CALL", null, ["callee:00c5f650:8"]]
+ 00b64898 ["INT_ADD", "register:40f0:8", ["const:b64898:8", "const:4:8"]]
+ 00b64898 ["CALL", null, ["callee:00c5f650:8"]]
- 00b60f5c bytes 75eb0394
+ 00b64898 bytes 6eeb0394
- 00b60f9c ["INT_ADD", "register:40f0:8", ["const:b60f9c:8", "const:4:8"]]
- 00b60f9c ["CALL", null, ["callee:00c5f660:8"]]
+ 00b648d8 ["INT_ADD", "register:40f0:8", ["const:b648d8:8", "const:4:8"]]
+ 00b648d8 ["CALL", null, ["callee:00c5f660:8"]]
- 00b60f9c bytes 69eb0394
+ 00b648d8 bytes 62eb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d148b31941e54dd0675a12bd261da4d9"></a>

### [`00b617a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md) → [`00b650e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b650e4.md) FUN_00b650e4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)
- 新版 呼出元 1件 [`00b64ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64ed4.md) · 呼出先 1件 [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b617dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md#insn-00b617dc)
- 新版 [`00b65118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b650e4.md#insn-00b65118)

~~~diff
- 00b617dc ["INT_ADD", "register:40f0:8", ["const:b617dc:8", "const:4:8"]]
- 00b617dc ["CALL", null, ["callee:00b65d7c:8"]]
+ 00b65118 ["INT_ADD", "register:40f0:8", ["const:b65118:8", "const:4:8"]]
+ 00b65118 ["CALL", null, ["callee:00b65d7c:8"]]
- 00b617dc bytes 19030094
+ 00b65118 bytes 19030094
~~~


<a id="compare-8cdbdd3e3227d91a8f792270d9c97f21"></a>

### [`00b617e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md) → [`00b6511c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6511c.md) FUN_00b6511c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00b64ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b64/00b64ed4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6181c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md#insn-00b6181c)
- 新版 [`00b65158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6511c.md#insn-00b65158)

~~~diff
- 00b6181c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6181c ["INT_ADD", "register:40f0:8", ["const:b6181c:8", "const:4:8"]]
- 00b6181c ["CALLIND", null, ["register:0:8"]]
+ 00b65158 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b65158 ["INT_ADD", "register:40f0:8", ["const:b65158:8", "const:4:8"]]
+ 00b65158 ["CALLIND", null, ["register:0:8"]]
- 00b6181c bytes 00013fd6
+ 00b65158 bytes 00013fd6
~~~


<a id="compare-bfdfa54a2563765b73f0d0bdb6fc50f8"></a>

### [`00b618f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md) → [`00b6522c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6522c.md) _ZNK8firebase26ReferenceCountedFutureImpl17IsRunningCallbackEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b61908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md#insn-00b61908) · [`00b61914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b618f0.md#insn-00b61914)
- 新版 [`00b65244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6522c.md#insn-00b65244) · [`00b65250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b6522c.md#insn-00b65250)

~~~diff
- 00b61908 ["INT_ADD", "register:40f0:8", ["const:b61908:8", "const:4:8"]]
- 00b61908 ["CALL", null, ["callee:00c5f650:8"]]
+ 00b65244 ["INT_ADD", "register:40f0:8", ["const:b65244:8", "const:4:8"]]
+ 00b65244 ["CALL", null, ["callee:00c5f650:8"]]
- 00b61908 bytes 0ae90394
+ 00b65244 bytes 03e90394
- 00b61914 ["INT_ADD", "register:40f0:8", ["const:b61914:8", "const:4:8"]]
- 00b61914 ["CALL", null, ["callee:00c5f660:8"]]
+ 00b65250 ["INT_ADD", "register:40f0:8", ["const:b65250:8", "const:4:8"]]
+ 00b65250 ["CALL", null, ["callee:00c5f660:8"]]
- 00b61914 bytes 0be90394
+ 00b65250 bytes 04e90394
~~~


<a id="compare-42e31daa0801588576e7f97294b9bbb7"></a>

### [`00b63880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md) → [`00b671bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b671bc.md) _ZN8firebase16StaticFutureData13CreateNewDataEPKvi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f890.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md#insn-00b63894) · [`00b638a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63880.md#insn-00b638a0)
- 新版 [`00b671d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b671bc.md#insn-00b671d0) · [`00b671dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b671bc.md#insn-00b671dc)

~~~diff
- 00b63894 ["INT_ADD", "register:40f0:8", ["const:b63894:8", "const:4:8"]]
- 00b63894 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b671d0 ["INT_ADD", "register:40f0:8", ["const:b671d0:8", "const:4:8"]]
+ 00b671d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b63894 bytes 4bd60394
+ 00b671d0 bytes 44d60394
- 00b638a0 ["INT_ADD", "register:40f0:8", ["const:b638a0:8", "const:4:8"]]
- 00b638a0 ["CALL", null, ["callee:00c5f890:8"]]
+ 00b671dc ["INT_ADD", "register:40f0:8", ["const:b671dc:8", "const:4:8"]]
+ 00b671dc ["CALL", null, ["callee:00c5f890:8"]]
- 00b638a0 bytes b4e10394
+ 00b671dc bytes ade10394
~~~


<a id="compare-1a08146f204b731b1d10dbaa3b2ad40c"></a>

### [`00b63e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md) → [`00b67794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67794.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase10InitResultEEENS_19__map_value_co

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0b0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0b0.md)
- 新版 呼出元 1件 [`00c609d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609d0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c609d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e74) · [`00b63e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e80) · [`00b63e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63e58.md#insn-00b63e90)
- 新版 [`00b677b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67794.md#insn-00b677b0) · [`00b677bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67794.md#insn-00b677bc) · [`00b677cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b67794.md#insn-00b677cc)

~~~diff
- 00b63e74 ["INT_ADD", "register:40f0:8", ["const:b63e74:8", "const:4:8"]]
- 00b63e74 ["CALL", null, ["callee:00c609d0:8"]]
+ 00b677b0 ["INT_ADD", "register:40f0:8", ["const:b677b0:8", "const:4:8"]]
+ 00b677b0 ["CALL", null, ["callee:00c609d0:8"]]
- 00b63e74 bytes 8fe40394
+ 00b677b0 bytes 88e40394
- 00b63e80 ["INT_ADD", "register:40f0:8", ["const:b63e80:8", "const:4:8"]]
- 00b63e80 ["CALL", null, ["callee:00c609d0:8"]]
+ 00b677bc ["INT_ADD", "register:40f0:8", ["const:b677bc:8", "const:4:8"]]
+ 00b677bc ["CALL", null, ["callee:00c609d0:8"]]
- 00b63e80 bytes 8ce40394
+ 00b677bc bytes 85e40394
- 00b63e90 ["INT_ADD", "register:40f0:8", ["const:b63e90:8", "const:4:8"]]
- 00b63e90 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b677cc ["INT_ADD", "register:40f0:8", ["const:b677cc:8", "const:4:8"]]
+ 00b677cc ["CALL", null, ["callee:00c5cb00:8"]]
- 00b63e90 bytes d4d40394
+ 00b677cc bytes cdd40394
~~~


<a id="compare-6ffb8bf7aef92381ecabaf964e421b98"></a>

### [`00b63ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md) → [`00b677e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b677e4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase10InitResultEEENS_19__map_value_co

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d0a0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c609c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c609c0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b63f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md#insn-00b63f44) · [`00b63f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ea8.md#insn-00b63f84)
- 新版 [`00b67880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b677e4.md#insn-00b67880) · [`00b678c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b67/00b677e4.md#insn-00b678c0)

~~~diff
- 00b63f44 ["INT_ADD", "register:40f0:8", ["const:b63f44:8", "const:4:8"]]
- 00b63f44 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00b67880 ["INT_ADD", "register:40f0:8", ["const:b67880:8", "const:4:8"]]
+ 00b67880 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b63f44 bytes 0fd50394
+ 00b67880 bytes 08d50394
- 00b63f84 ["INT_ADD", "register:40f0:8", ["const:b63f84:8", "const:4:8"]]
- 00b63f84 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00b678c0 ["INT_ADD", "register:40f0:8", ["const:b678c0:8", "const:4:8"]]
+ 00b678c0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b63f84 bytes ffd40394
+ 00b678c0 bytes f8d40394
~~~


<a id="compare-4ecbbd338b4c16d40c7ea0760b4c5bc1"></a>

### [`00b6668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md) → [`00b69fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69fc8.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE15__emp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d140.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c60a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a60.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md) [`00c601f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601f0.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b666a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666a8) · [`00b666c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666c0) · [`00b666d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b6668c.md#insn-00b666d0)
- 新版 [`00b69fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69fc8.md#insn-00b69fe4) · [`00b69ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69fc8.md#insn-00b69ffc) · [`00b6a00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b69/00b69fc8.md#insn-00b6a00c)

~~~diff
- 00b666a8 ["INT_ADD", "register:40f0:8", ["const:b666a8:8", "const:4:8"]]
- 00b666a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b69fe4 ["INT_ADD", "register:40f0:8", ["const:b69fe4:8", "const:4:8"]]
+ 00b69fe4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b666a8 bytes c6ca0394
+ 00b69fe4 bytes bfca0394
- 00b666c0 ["INT_ADD", "register:40f0:8", ["const:b666c0:8", "const:4:8"]]
- 00b666c0 ["CALL", null, ["callee:00c5f540:8"]]
+ 00b69ffc ["INT_ADD", "register:40f0:8", ["const:b69ffc:8", "const:4:8"]]
+ 00b69ffc ["CALL", null, ["callee:00c5f540:8"]]
- 00b666c0 bytes 58d50394
+ 00b69ffc bytes 51d50394
- 00b666d0 ["INT_ADD", "register:40f0:8", ["const:b666d0:8", "const:4:8"]]
- 00b666d0 ["CALL", null, ["callee:00c5f540:8"]]
+ 00b6a00c ["INT_ADD", "register:40f0:8", ["const:b6a00c:8", "const:4:8"]]
+ 00b6a00c ["CALL", null, ["callee:00c5f540:8"]]
- 00b666d0 bytes 54d50394
+ 00b6a00c bytes 4dd50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2e31881e10a6ee350f7a00392fea94e"></a>

### [`00b67f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md) → [`00b6b848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b848.md) _ZN8firebase3AppD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5caf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5caf0.md) · 呼出先 7件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4f0.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)
- 新版 呼出元 1件 [`00c60410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60410.md) · 呼出先 7件 [`0087d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d7dc.md) [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe10.md) [`00c60010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60010.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b67f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f20) · [`00b67f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f2c) · [`00b67f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md#insn-00b67f40)
- 新版 [`00b6b85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b848.md#insn-00b6b85c) · [`00b6b868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b848.md#insn-00b6b868) · [`00b6b87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b848.md#insn-00b6b87c)

~~~diff
- 00b67f20 ["INT_ADD", "register:40f0:8", ["const:b67f20:8", "const:4:8"]]
- 00b67f20 ["CALL", null, ["callee:00c603b0:8"]]
+ 00b6b85c ["INT_ADD", "register:40f0:8", ["const:b6b85c:8", "const:4:8"]]
+ 00b6b85c ["CALL", null, ["callee:00c603b0:8"]]
- 00b67f20 bytes dcd20394
+ 00b6b85c bytes d5d20394
- 00b67f2c ["INT_ADD", "register:40f0:8", ["const:b67f2c:8", "const:4:8"]]
- 00b67f2c ["CALL", null, ["callee:00c60010:8"]]
+ 00b6b868 ["INT_ADD", "register:40f0:8", ["const:b6b868:8", "const:4:8"]]
+ 00b6b868 ["CALL", null, ["callee:00c60010:8"]]
- 00b67f2c bytes f1d10394
+ 00b6b868 bytes ead10394
- 00b67f40 ["INT_ADD", "register:40f0:8", ["const:b67f40:8", "const:4:8"]]
- 00b67f40 ["CALL", null, ["callee:00c5fe10:8"]]
+ 00b6b87c ["INT_ADD", "register:40f0:8", ["const:b6b87c:8", "const:4:8"]]
+ 00b6b87c ["CALL", null, ["callee:00c5fe10:8"]]
- 00b67f40 bytes 6cd10394
+ 00b6b87c bytes 65d10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ddbe61cf333b8c38e08c0719fd82b60"></a>

### [`00b69554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md) → [`00b6ce90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce90.md) _ZN8firebase28CallAfterEnsureMethodsCachedEP7_JNIEnvP8_jobjectNSt6__ndk18functionIFvvEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md) [`00b6b0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b0a4.md) [`00b6b698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6b/00b6b698.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b69568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b69568) · [`00b69580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b69580) · [`00b695a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md#insn-00b695a0)
- 新版 [`00b6cea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce90.md#insn-00b6cea4) · [`00b6cebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce90.md#insn-00b6cebc) · [`00b6cedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6c/00b6ce90.md#insn-00b6cedc)

~~~diff
- 00b69568 ["INT_ADD", "register:40f0:8", ["const:b69568:8", "const:4:8"]]
- 00b69568 ["CALL", null, ["callee:00b6b0a4:8"]]
+ 00b6cea4 ["INT_ADD", "register:40f0:8", ["const:b6cea4:8", "const:4:8"]]
+ 00b6cea4 ["CALL", null, ["callee:00b6b0a4:8"]]
- 00b69568 bytes 80f8ff97
+ 00b6cea4 bytes 80f8ff97
- 00b69580 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b69580 ["INT_ADD", "register:40f0:8", ["const:b69580:8", "const:4:8"]]
- 00b69580 ["CALLIND", null, ["register:0:8"]]
+ 00b6cebc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6cebc ["INT_ADD", "register:40f0:8", ["const:b6cebc:8", "const:4:8"]]
+ 00b6cebc ["CALLIND", null, ["register:0:8"]]
- 00b69580 bytes 00013fd6
+ 00b6cebc bytes 00013fd6
- 00b695a0 ["INT_ADD", "register:40f0:8", ["const:b695a0:8", "const:4:8"]]
- 00b695a0 ["CALL", null, ["callee:00b65d7c:8"]]
+ 00b6cedc ["INT_ADD", "register:40f0:8", ["const:b6cedc:8", "const:4:8"]]
+ 00b6cedc ["CALL", null, ["callee:00b65d7c:8"]]
- 00b695a0 bytes a8e3ff97
+ 00b6cedc bytes a8e3ff97
~~~


<a id="compare-cebb5b48427f3b8415af5691adae5166"></a>

### [`00b6eb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md) → [`00b72444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72444.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4les

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd50.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md) [`00c5cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd50.md)
- 新版 呼出元 1件 [`00c60670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60670.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60650.md) [`00c60670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb24) · [`00b6eb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb30) · [`00b6eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb08.md#insn-00b6eb3c)
- 新版 [`00b72460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72444.md#insn-00b72460) · [`00b7246c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72444.md#insn-00b7246c) · [`00b72478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72444.md#insn-00b72478)

~~~diff
- 00b6eb24 ["INT_ADD", "register:40f0:8", ["const:b6eb24:8", "const:4:8"]]
- 00b6eb24 ["CALL", null, ["callee:00c60670:8"]]
+ 00b72460 ["INT_ADD", "register:40f0:8", ["const:b72460:8", "const:4:8"]]
+ 00b72460 ["CALL", null, ["callee:00c60670:8"]]
- 00b6eb24 bytes 8bb80394
+ 00b72460 bytes 84b80394
- 00b6eb30 ["INT_ADD", "register:40f0:8", ["const:b6eb30:8", "const:4:8"]]
- 00b6eb30 ["CALL", null, ["callee:00c60670:8"]]
+ 00b7246c ["INT_ADD", "register:40f0:8", ["const:b7246c:8", "const:4:8"]]
+ 00b7246c ["CALL", null, ["callee:00c60670:8"]]
- 00b6eb30 bytes 88b80394
+ 00b7246c bytes 81b80394
- 00b6eb3c ["INT_ADD", "register:40f0:8", ["const:b6eb3c:8", "const:4:8"]]
- 00b6eb3c ["CALL", null, ["callee:00c60650:8"]]
+ 00b72478 ["INT_ADD", "register:40f0:8", ["const:b72478:8", "const:4:8"]]
+ 00b72478 ["CALL", null, ["callee:00c60650:8"]]
- 00b6eb3c bytes 7db80394
+ 00b72478 bytes 76b80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48e821f8e1cb3136f1378d60116d31f3"></a>

### [`00b6eb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md) → [`00b724a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b724a0.md) _ZNSt6__ndk16__treeIN11flatbuffers12IncludedFileENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd30.md)
- 新版 呼出元 1件 [`00c60650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60650.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6eb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb80) · [`00b6eb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb8c) · [`00b6eb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6eb64.md#insn-00b6eb9c)
- 新版 [`00b724bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b724a0.md#insn-00b724bc) · [`00b724c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b724a0.md#insn-00b724c8) · [`00b724d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b724a0.md#insn-00b724d8)

~~~diff
- 00b6eb80 ["INT_ADD", "register:40f0:8", ["const:b6eb80:8", "const:4:8"]]
- 00b6eb80 ["CALL", null, ["callee:00c60650:8"]]
+ 00b724bc ["INT_ADD", "register:40f0:8", ["const:b724bc:8", "const:4:8"]]
+ 00b724bc ["CALL", null, ["callee:00c60650:8"]]
- 00b6eb80 bytes 6cb80394
+ 00b724bc bytes 65b80394
- 00b6eb8c ["INT_ADD", "register:40f0:8", ["const:b6eb8c:8", "const:4:8"]]
- 00b6eb8c ["CALL", null, ["callee:00c60650:8"]]
+ 00b724c8 ["INT_ADD", "register:40f0:8", ["const:b724c8:8", "const:4:8"]]
+ 00b724c8 ["CALL", null, ["callee:00c60650:8"]]
- 00b6eb8c bytes 69b80394
+ 00b724c8 bytes 62b80394
- 00b6eb9c ["INT_ADD", "register:40f0:8", ["const:b6eb9c:8", "const:4:8"]]
- 00b6eb9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b724d8 ["INT_ADD", "register:40f0:8", ["const:b724d8:8", "const:4:8"]]
+ 00b724d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6eb9c bytes 91a90394
+ 00b724d8 bytes 8aa90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7419a0f713db67e9cf45109f3b1ff59d"></a>

### [`00b6ebc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md) → [`00b72500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72500.md) _ZNSt6__ndk16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cde0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cde0.md)
- 新版 呼出元 1件 [`00c60700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60700.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60700.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebe0) · [`00b6ebec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebec) · [`00b6ebfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ebc4.md#insn-00b6ebfc)
- 新版 [`00b7251c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72500.md#insn-00b7251c) · [`00b72528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72500.md#insn-00b72528) · [`00b72538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72500.md#insn-00b72538)

~~~diff
- 00b6ebe0 ["INT_ADD", "register:40f0:8", ["const:b6ebe0:8", "const:4:8"]]
- 00b6ebe0 ["CALL", null, ["callee:00c60700:8"]]
+ 00b7251c ["INT_ADD", "register:40f0:8", ["const:b7251c:8", "const:4:8"]]
+ 00b7251c ["CALL", null, ["callee:00c60700:8"]]
- 00b6ebe0 bytes 80b80394
+ 00b7251c bytes 79b80394
- 00b6ebec ["INT_ADD", "register:40f0:8", ["const:b6ebec:8", "const:4:8"]]
- 00b6ebec ["CALL", null, ["callee:00c60700:8"]]
+ 00b72528 ["INT_ADD", "register:40f0:8", ["const:b72528:8", "const:4:8"]]
+ 00b72528 ["CALL", null, ["callee:00c60700:8"]]
- 00b6ebec bytes 7db80394
+ 00b72528 bytes 76b80394
- 00b6ebfc ["INT_ADD", "register:40f0:8", ["const:b6ebfc:8", "const:4:8"]]
- 00b6ebfc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72538 ["INT_ADD", "register:40f0:8", ["const:b72538:8", "const:4:8"]]
+ 00b72538 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6ebfc bytes 79a90394
+ 00b72538 bytes 72a90394
~~~


<a id="compare-7b9e6d12701a626e2ca953278f895feb"></a>

### [`00b6ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md) → [`00b72550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72550.md) _ZNSt6__ndk16__treeINS_4pairImmEEN11flexbuffers7Builder19StringOffsetCompareENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdf0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdf0.md)
- 新版 呼出元 1件 [`00c60710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60710.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60710.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md#insn-00b6ec30) · [`00b6ec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec14.md#insn-00b6ec3c)
- 新版 [`00b7256c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72550.md#insn-00b7256c) · [`00b72578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72550.md#insn-00b72578)

~~~diff
- 00b6ec30 ["INT_ADD", "register:40f0:8", ["const:b6ec30:8", "const:4:8"]]
- 00b6ec30 ["CALL", null, ["callee:00c60710:8"]]
+ 00b7256c ["INT_ADD", "register:40f0:8", ["const:b7256c:8", "const:4:8"]]
+ 00b7256c ["CALL", null, ["callee:00c60710:8"]]
- 00b6ec30 bytes 70b80394
+ 00b7256c bytes 69b80394
- 00b6ec3c ["INT_ADD", "register:40f0:8", ["const:b6ec3c:8", "const:4:8"]]
- 00b6ec3c ["CALL", null, ["callee:00c60710:8"]]
+ 00b72578 ["INT_ADD", "register:40f0:8", ["const:b72578:8", "const:4:8"]]
+ 00b72578 ["CALL", null, ["callee:00c60710:8"]]
- 00b6ec3c bytes 6db80394
+ 00b72578 bytes 66b80394
~~~


<a id="compare-322418b9e4edf9eb8eb3dfaa1777facf"></a>

### [`00b6ec54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md) → [`00b72590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72590.md) _ZNSt6__ndk16__treeImN11flexbuffers7Builder16KeyOffsetCompareENS_9allocatorImEEE7destroyEPNS_11__tree_nodeImPvEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce00.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce00.md)
- 新版 呼出元 1件 [`00c60720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60720.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md#insn-00b6ec70) · [`00b6ec7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec54.md#insn-00b6ec7c)
- 新版 [`00b725ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72590.md#insn-00b725ac) · [`00b725b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72590.md#insn-00b725b8)

~~~diff
- 00b6ec70 ["INT_ADD", "register:40f0:8", ["const:b6ec70:8", "const:4:8"]]
- 00b6ec70 ["CALL", null, ["callee:00c60720:8"]]
+ 00b725ac ["INT_ADD", "register:40f0:8", ["const:b725ac:8", "const:4:8"]]
+ 00b725ac ["CALL", null, ["callee:00c60720:8"]]
- 00b6ec70 bytes 64b80394
+ 00b725ac bytes 5db80394
- 00b6ec7c ["INT_ADD", "register:40f0:8", ["const:b6ec7c:8", "const:4:8"]]
- 00b6ec7c ["CALL", null, ["callee:00c60720:8"]]
+ 00b725b8 ["INT_ADD", "register:40f0:8", ["const:b725b8:8", "const:4:8"]]
+ 00b725b8 ["CALL", null, ["callee:00c60720:8"]]
- 00b6ec7c bytes 61b80394
+ 00b725b8 bytes 5ab80394
~~~


<a id="compare-60372b152d53cc1860868d2287b0b9c4"></a>

### [`00b6ec94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md) → [`00b725d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b725d0.md) _ZNSt6__ndk16__treeIN11flatbuffers6OffsetINS1_6StringEEENS1_21FlatBufferBuilderImplILb0EE19StringOffsetCompareENS_9allocatorIS4_EEE7destroyE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md)
- 新版 呼出元 1件 [`00c60660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60660.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ecb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md#insn-00b6ecb0) · [`00b6ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ec94.md#insn-00b6ecbc)
- 新版 [`00b725ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b725d0.md#insn-00b725ec) · [`00b725f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b725d0.md#insn-00b725f8)

~~~diff
- 00b6ecb0 ["INT_ADD", "register:40f0:8", ["const:b6ecb0:8", "const:4:8"]]
- 00b6ecb0 ["CALL", null, ["callee:00c60660:8"]]
+ 00b725ec ["INT_ADD", "register:40f0:8", ["const:b725ec:8", "const:4:8"]]
+ 00b725ec ["CALL", null, ["callee:00c60660:8"]]
- 00b6ecb0 bytes 24b80394
+ 00b725ec bytes 1db80394
- 00b6ecbc ["INT_ADD", "register:40f0:8", ["const:b6ecbc:8", "const:4:8"]]
- 00b6ecbc ["CALL", null, ["callee:00c60660:8"]]
+ 00b725f8 ["INT_ADD", "register:40f0:8", ["const:b725f8:8", "const:4:8"]]
+ 00b725f8 ["CALL", null, ["callee:00c60660:8"]]
- 00b6ecbc bytes 21b80394
+ 00b725f8 bytes 1ab80394
~~~


<a id="compare-a718650cf73e3c1adeeebbe196ae46e3"></a>

### [`00b6ecd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md) → [`00b72610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72610.md) _ZN11flatbuffers10DefinitionD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd80.md)
- 新版 呼出元 1件 [`00c604c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604c0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c606a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ed00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed00) · [`00b6ed0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed0c) · [`00b6ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ecd4.md#insn-00b6ed48)
- 新版 [`00b7263c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72610.md#insn-00b7263c) · [`00b72648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72610.md#insn-00b72648) · [`00b72684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72610.md#insn-00b72684)

~~~diff
- 00b6ed00 ["INT_ADD", "register:40f0:8", ["const:b6ed00:8", "const:4:8"]]
- 00b6ed00 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b7263c ["INT_ADD", "register:40f0:8", ["const:b7263c:8", "const:4:8"]]
+ 00b7263c ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6ed00 bytes 38a90394
+ 00b7263c bytes 31a90394
- 00b6ed0c ["INT_ADD", "register:40f0:8", ["const:b6ed0c:8", "const:4:8"]]
- 00b6ed0c ["CALL", null, ["callee:00c606a0:8"]]
+ 00b72648 ["INT_ADD", "register:40f0:8", ["const:b72648:8", "const:4:8"]]
+ 00b72648 ["CALL", null, ["callee:00c606a0:8"]]
- 00b6ed0c bytes 1db80394
+ 00b72648 bytes 16b80394
- 00b6ed48 ["INT_ADD", "register:40f0:8", ["const:b6ed48:8", "const:4:8"]]
- 00b6ed48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72684 ["INT_ADD", "register:40f0:8", ["const:b72684:8", "const:4:8"]]
+ 00b72684 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6ed48 bytes 26a90394
+ 00b72684 bytes 1fa90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


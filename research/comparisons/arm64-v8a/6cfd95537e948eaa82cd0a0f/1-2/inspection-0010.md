# v16.0.4 → v16.1.0 · 要調査の変更候補 (10)

[一覧の目次](README.md)

<a id="compare-a2b3fe80e496add699a020aac2858480"></a>

### [`00533928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md) → [`00535b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b58.md) FUN_00535b58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a850.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5e170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053393c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-0053393c) · [`00533954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-00533954) · [`00533964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-00533964)
- 新版 [`00535b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b58.md#insn-00535b6c) · [`00535b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b58.md#insn-00535b84) · [`00535b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b58.md#insn-00535b94)

~~~diff
- 0053393c ["INT_ADD", "register:40f0:8", ["const:53393c:8", "const:4:8"]]
- 0053393c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535b6c ["INT_ADD", "register:40f0:8", ["const:535b6c:8", "const:4:8"]]
+ 00535b6c ["CALL", null, ["callee:00c5cae0:8"]]
- 0053393c bytes 21961c94
+ 00535b6c bytes dd9b1c94
- 00533954 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533954 ["INT_ADD", "register:40f0:8", ["const:533954:8", "const:4:8"]]
- 00533954 ["CALLIND", null, ["register:0:8"]]
+ 00535b84 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535b84 ["INT_ADD", "register:40f0:8", ["const:535b84:8", "const:4:8"]]
+ 00535b84 ["CALLIND", null, ["register:0:8"]]
- 00533954 bytes 20013fd6
+ 00535b84 bytes 20013fd6
- 00533964 ["INT_ADD", "register:40f0:8", ["const:533964:8", "const:4:8"]]
- 00533964 ["CALL", null, ["callee:00c5e170:8"]]
+ 00535b94 ["INT_ADD", "register:40f0:8", ["const:535b94:8", "const:4:8"]]
+ 00535b94 ["CALL", null, ["callee:00c5e170:8"]]
- 00533964 bytes bb9b1c94
+ 00535b94 bytes 77a11c94
~~~


<a id="compare-b20c72b720cd789faab860fd49334437"></a>

### [`00533a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md) → [`00535c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535c98.md) FUN_00535c98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a860.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5e180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533a7c) · [`00533a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533a94) · [`00533aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533aa4)
- 新版 [`00535cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535c98.md#insn-00535cac) · [`00535cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535c98.md#insn-00535cc4) · [`00535cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535c98.md#insn-00535cd4)

~~~diff
- 00533a7c ["INT_ADD", "register:40f0:8", ["const:533a7c:8", "const:4:8"]]
- 00533a7c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535cac ["INT_ADD", "register:40f0:8", ["const:535cac:8", "const:4:8"]]
+ 00535cac ["CALL", null, ["callee:00c5cae0:8"]]
- 00533a7c bytes d1951c94
+ 00535cac bytes 8d9b1c94
- 00533a94 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533a94 ["INT_ADD", "register:40f0:8", ["const:533a94:8", "const:4:8"]]
- 00533a94 ["CALLIND", null, ["register:0:8"]]
+ 00535cc4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535cc4 ["INT_ADD", "register:40f0:8", ["const:535cc4:8", "const:4:8"]]
+ 00535cc4 ["CALLIND", null, ["register:0:8"]]
- 00533a94 bytes 20013fd6
+ 00535cc4 bytes 20013fd6
- 00533aa4 ["INT_ADD", "register:40f0:8", ["const:533aa4:8", "const:4:8"]]
- 00533aa4 ["CALL", null, ["callee:00c5e180:8"]]
+ 00535cd4 ["INT_ADD", "register:40f0:8", ["const:535cd4:8", "const:4:8"]]
+ 00535cd4 ["CALL", null, ["callee:00c5e180:8"]]
- 00533aa4 bytes 6f9b1c94
+ 00535cd4 bytes 2ba11c94
~~~


<a id="compare-72301704010cc573f262ea7fc2d8d78f"></a>

### [`00533ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ba8.md) → [`00535dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535dd8.md) FUN_00535dd8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00535d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535d0c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ba8.md#insn-00533bb8)
- 新版 [`00535de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535dd8.md#insn-00535de8)

~~~diff
- 00533bb8 ["INT_ADD", "register:40f0:8", ["const:533bb8:8", "const:4:8"]]
- 00533bb8 ["CALL", null, ["callee:00535d0c:8"]]
+ 00535de8 ["INT_ADD", "register:40f0:8", ["const:535de8:8", "const:4:8"]]
+ 00535de8 ["CALL", null, ["callee:00535d0c:8"]]
- 00533bb8 bytes c9ffff97
+ 00535de8 bytes c9ffff97
~~~


<a id="compare-6e08678ce90b1e13d7c6f9ee38d36977"></a>

### [`00533e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e30.md) → [`00536060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536060.md) FUN_00536060

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00535f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e30.md#insn-00533e40)
- 新版 [`00536070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536060.md#insn-00536070)

~~~diff
- 00533e40 ["INT_ADD", "register:40f0:8", ["const:533e40:8", "const:4:8"]]
- 00533e40 ["CALL", null, ["callee:00535f44:8"]]
+ 00536070 ["INT_ADD", "register:40f0:8", ["const:536070:8", "const:4:8"]]
+ 00536070 ["CALL", null, ["callee:00535f44:8"]]
- 00533e40 bytes b5ffff97
+ 00536070 bytes b5ffff97
~~~


<a id="compare-c007f3dc05cd7b063e88fd936fe7ddb5"></a>

### [`00533e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e5c.md) → [`0053608c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053608c.md) FUN_0053608c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00535f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535f44.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e5c.md#insn-00533e70)
- 新版 [`005360a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053608c.md#insn-005360a0)

~~~diff
- 00533e70 ["INT_ADD", "register:40f0:8", ["const:533e70:8", "const:4:8"]]
- 00533e70 ["CALL", null, ["callee:00535f44:8"]]
+ 005360a0 ["INT_ADD", "register:40f0:8", ["const:5360a0:8", "const:4:8"]]
+ 005360a0 ["CALL", null, ["callee:00535f44:8"]]
- 00533e70 bytes a9ffff97
+ 005360a0 bytes a9ffff97
~~~


<a id="compare-f7807f1f8b613e46c0b8a95bb44027ac"></a>

### [`005349e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md) → [`00536c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536c14.md) FUN_00536c14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a30) · [`00534a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a44) · [`00534a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a4c)
- 新版 [`00536c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536c14.md#insn-00536c60) · [`00536c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536c14.md#insn-00536c74) · [`00536c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536c14.md#insn-00536c7c)

~~~diff
- 00534a30 ["INT_ADD", "register:40f0:8", ["const:534a30:8", "const:4:8"]]
- 00534a30 ["CALL", null, ["callee:00c58950:8"]]
+ 00536c60 ["INT_ADD", "register:40f0:8", ["const:536c60:8", "const:4:8"]]
+ 00536c60 ["CALL", null, ["callee:00c58950:8"]]
- 00534a30 bytes 7c811c94
+ 00536c60 bytes 3c871c94
- 00534a44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534a44 ["INT_ADD", "register:40f0:8", ["const:534a44:8", "const:4:8"]]
- 00534a44 ["CALLIND", null, ["register:0:8"]]
+ 00536c74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00536c74 ["INT_ADD", "register:40f0:8", ["const:536c74:8", "const:4:8"]]
+ 00536c74 ["CALLIND", null, ["register:0:8"]]
- 00534a44 bytes 00013fd6
+ 00536c74 bytes 00013fd6
- 00534a4c ["INT_ADD", "register:40f0:8", ["const:534a4c:8", "const:4:8"]]
- 00534a4c ["CALL", null, ["callee:00c5cad0:8"]]
+ 00536c7c ["INT_ADD", "register:40f0:8", ["const:536c7c:8", "const:4:8"]]
+ 00536c7c ["CALL", null, ["callee:00c5cad0:8"]]
- 00534a4c bytes d9911c94
+ 00536c7c bytes 95971c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe0b4122e35d51b5bb15228a0fd4a6e4"></a>

### [`00534adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md) → [`00536d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d0c.md) FUN_00536d0c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md#insn-00534af8) · [`00534b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md#insn-00534b18)
- 新版 [`00536d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d0c.md#insn-00536d28) · [`00536d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d0c.md#insn-00536d48)

~~~diff
- 00534af8 ["INT_ADD", "register:40f0:8", ["const:534af8:8", "const:4:8"]]
- 00534af8 ["CALL", null, ["callee:00c58950:8"]]
+ 00536d28 ["INT_ADD", "register:40f0:8", ["const:536d28:8", "const:4:8"]]
+ 00536d28 ["CALL", null, ["callee:00c58950:8"]]
- 00534af8 bytes 4a811c94
+ 00536d28 bytes 0a871c94
- 00534b18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534b18 ["INT_ADD", "register:40f0:8", ["const:534b18:8", "const:4:8"]]
- 00534b18 ["CALLIND", null, ["register:0:8"]]
+ 00536d48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00536d48 ["INT_ADD", "register:40f0:8", ["const:536d48:8", "const:4:8"]]
+ 00536d48 ["CALLIND", null, ["register:0:8"]]
- 00534b18 bytes 00013fd6
+ 00536d48 bytes 00013fd6
~~~


<a id="compare-84c564de8de100d1acfe650b6a7277d7"></a>

### [`00534b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md) → [`00536d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d5c.md) FUN_00536d5c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b4c) · [`00534b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b60) · [`00534b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b68)
- 新版 [`00536d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d5c.md#insn-00536d7c) · [`00536d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d5c.md#insn-00536d90) · [`00536d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536d5c.md#insn-00536d98)

~~~diff
- 00534b4c ["INT_ADD", "register:40f0:8", ["const:534b4c:8", "const:4:8"]]
- 00534b4c ["CALL", null, ["callee:00c58950:8"]]
+ 00536d7c ["INT_ADD", "register:40f0:8", ["const:536d7c:8", "const:4:8"]]
+ 00536d7c ["CALL", null, ["callee:00c58950:8"]]
- 00534b4c bytes 35811c94
+ 00536d7c bytes f5861c94
- 00534b60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534b60 ["INT_ADD", "register:40f0:8", ["const:534b60:8", "const:4:8"]]
- 00534b60 ["CALLIND", null, ["register:0:8"]]
+ 00536d90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00536d90 ["INT_ADD", "register:40f0:8", ["const:536d90:8", "const:4:8"]]
+ 00536d90 ["CALLIND", null, ["register:0:8"]]
- 00534b60 bytes 00013fd6
+ 00536d90 bytes 00013fd6
- 00534b68 ["INT_ADD", "register:40f0:8", ["const:534b68:8", "const:4:8"]]
- 00534b68 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00536d98 ["INT_ADD", "register:40f0:8", ["const:536d98:8", "const:4:8"]]
+ 00536d98 ["CALL", null, ["callee:00c5cad0:8"]]
- 00534b68 bytes 92911c94
+ 00536d98 bytes 4e971c94
~~~


<a id="compare-389ecfc85c421306614166526417d915"></a>

### [`00535418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535418.md) → [`00537648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537648.md) FUN_00537648

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535418.md#insn-0053543c)
- 新版 [`0053766c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537648.md#insn-0053766c)

~~~diff
- 0053543c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053543c ["INT_ADD", "register:40f0:8", ["const:53543c:8", "const:4:8"]]
- 0053543c ["CALLIND", null, ["register:0:8"]]
+ 0053766c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053766c ["INT_ADD", "register:40f0:8", ["const:53766c:8", "const:4:8"]]
+ 0053766c ["CALLIND", null, ["register:0:8"]]
- 0053543c bytes 00013fd6
+ 0053766c bytes 00013fd6
~~~


<a id="compare-680b86aa79fd48736ed4b32000122690"></a>

### [`00535450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md) → [`00537680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537680.md) FUN_00537680

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md#insn-00535474) · [`0053547c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md#insn-0053547c)
- 新版 [`005376a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537680.md#insn-005376a4) · [`005376ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537680.md#insn-005376ac)

~~~diff
- 00535474 ["COPY", "register:0:8", ["register:4040:8"]]
- 00535474 ["INT_ADD", "register:40f0:8", ["const:535474:8", "const:4:8"]]
- 00535474 ["CALLIND", null, ["register:0:8"]]
+ 005376a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005376a4 ["INT_ADD", "register:40f0:8", ["const:5376a4:8", "const:4:8"]]
+ 005376a4 ["CALLIND", null, ["register:0:8"]]
- 00535474 bytes 00013fd6
+ 005376a4 bytes 00013fd6
- 0053547c ["INT_ADD", "register:40f0:8", ["const:53547c:8", "const:4:8"]]
- 0053547c ["CALL", null, ["callee:00c5cab0:8"]]
+ 005376ac ["INT_ADD", "register:40f0:8", ["const:5376ac:8", "const:4:8"]]
+ 005376ac ["CALL", null, ["callee:00c5cab0:8"]]
- 0053547c bytes 458f1c94
+ 005376ac bytes 01951c94
~~~


<a id="compare-a2f6e8e8241c850932e0189d171a0aa4"></a>

### [`00535490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md) → [`005376c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005376c0.md) FUN_005376c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005354b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md#insn-005354b0) · [`005354c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md#insn-005354c8)
- 新版 [`005376e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005376c0.md#insn-005376e0) · [`005376f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005376c0.md#insn-005376f8)

~~~diff
- 005354b0 ["INT_ADD", "register:40f0:8", ["const:5354b0:8", "const:4:8"]]
- 005354b0 ["CALL", null, ["callee:00c5cd30:8"]]
+ 005376e0 ["INT_ADD", "register:40f0:8", ["const:5376e0:8", "const:4:8"]]
+ 005376e0 ["CALL", null, ["callee:00c5cd30:8"]]
- 005354b0 bytes d88f1c94
+ 005376e0 bytes 94951c94
- 005354c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005354c8 ["INT_ADD", "register:40f0:8", ["const:5354c8:8", "const:4:8"]]
- 005354c8 ["CALLIND", null, ["register:0:8"]]
+ 005376f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005376f8 ["INT_ADD", "register:40f0:8", ["const:5376f8:8", "const:4:8"]]
+ 005376f8 ["CALLIND", null, ["register:0:8"]]
- 005354c8 bytes 00013fd6
+ 005376f8 bytes 00013fd6
~~~


<a id="compare-9e6cf0b092f6e329bddd814a73b8c799"></a>

### [`005354f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md) → [`00537724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537724.md) FUN_00537724

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md#insn-00535514) · [`0053552c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md#insn-0053552c)
- 新版 [`00537744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537724.md#insn-00537744) · [`0053775c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537724.md#insn-0053775c)

~~~diff
- 00535514 ["INT_ADD", "register:40f0:8", ["const:535514:8", "const:4:8"]]
- 00535514 ["CALL", null, ["callee:00c5cd30:8"]]
+ 00537744 ["INT_ADD", "register:40f0:8", ["const:537744:8", "const:4:8"]]
+ 00537744 ["CALL", null, ["callee:00c5cd30:8"]]
- 00535514 bytes bf8f1c94
+ 00537744 bytes 7b951c94
- 0053552c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053552c ["INT_ADD", "register:40f0:8", ["const:53552c:8", "const:4:8"]]
- 0053552c ["CALLIND", null, ["register:0:8"]]
+ 0053775c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053775c ["INT_ADD", "register:40f0:8", ["const:53775c:8", "const:4:8"]]
+ 0053775c ["CALLIND", null, ["register:0:8"]]
- 0053552c bytes 00013fd6
+ 0053775c bytes 00013fd6
~~~


<a id="compare-da12a822df16fc6b430c32702d102fad"></a>

### [`00535558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md) → [`00537788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537788.md) FUN_00537788

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md#insn-00535570) · [`00535584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md#insn-00535584)
- 新版 [`005377a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537788.md#insn-005377a0) · [`005377b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537788.md#insn-005377b4)

~~~diff
- 00535570 ["INT_ADD", "register:40f0:8", ["const:535570:8", "const:4:8"]]
- 00535570 ["CALL", null, ["callee:00c5cd30:8"]]
+ 005377a0 ["INT_ADD", "register:40f0:8", ["const:5377a0:8", "const:4:8"]]
+ 005377a0 ["CALL", null, ["callee:00c5cd30:8"]]
- 00535570 bytes a88f1c94
+ 005377a0 bytes 64951c94
- 00535584 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535584 ["INT_ADD", "register:40f0:8", ["const:535584:8", "const:4:8"]]
- 00535584 ["CALLIND", null, ["register:0:8"]]
+ 005377b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005377b4 ["INT_ADD", "register:40f0:8", ["const:5377b4:8", "const:4:8"]]
+ 005377b4 ["CALLIND", null, ["register:0:8"]]
- 00535584 bytes 20013fd6
+ 005377b4 bytes 20013fd6
~~~


<a id="compare-5d2c35dddbb898a311ff184672dde1fb"></a>

### [`005355ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md) → [`005377dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005377dc.md) FUN_005377dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005355c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md#insn-005355c0) · [`005355d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md#insn-005355d0)
- 新版 [`005377f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005377dc.md#insn-005377f0) · [`00537800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/005377dc.md#insn-00537800)

~~~diff
- 005355c0 ["INT_ADD", "register:40f0:8", ["const:5355c0:8", "const:4:8"]]
- 005355c0 ["CALL", null, ["callee:00c5cd30:8"]]
+ 005377f0 ["INT_ADD", "register:40f0:8", ["const:5377f0:8", "const:4:8"]]
+ 005377f0 ["CALL", null, ["callee:00c5cd30:8"]]
- 005355c0 bytes 948f1c94
+ 005377f0 bytes 50951c94
- 005355d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005355d0 ["INT_ADD", "register:40f0:8", ["const:5355d0:8", "const:4:8"]]
- 005355d0 ["CALLIND", null, ["register:0:8"]]
+ 00537800 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00537800 ["INT_ADD", "register:40f0:8", ["const:537800:8", "const:4:8"]]
+ 00537800 ["CALLIND", null, ["register:0:8"]]
- 005355d0 bytes 00013fd6
+ 00537800 bytes 00013fd6
~~~


<a id="compare-91c2f4d5323a599617b02411cdfaa2c9"></a>

### [`005355f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md) → [`00537828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537828.md) FUN_00537828

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-0053560c) · [`0053561c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-0053561c) · [`00535628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-00535628)
- 新版 [`0053783c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537828.md#insn-0053783c) · [`0053784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537828.md#insn-0053784c) · [`00537858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537828.md#insn-00537858)

~~~diff
- 0053560c ["INT_ADD", "register:40f0:8", ["const:53560c:8", "const:4:8"]]
- 0053560c ["CALL", null, ["callee:00c5cd30:8"]]
+ 0053783c ["INT_ADD", "register:40f0:8", ["const:53783c:8", "const:4:8"]]
+ 0053783c ["CALL", null, ["callee:00c5cd30:8"]]
- 0053560c bytes 818f1c94
+ 0053783c bytes 3d951c94
- 0053561c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053561c ["INT_ADD", "register:40f0:8", ["const:53561c:8", "const:4:8"]]
- 0053561c ["CALLIND", null, ["register:0:8"]]
+ 0053784c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053784c ["INT_ADD", "register:40f0:8", ["const:53784c:8", "const:4:8"]]
+ 0053784c ["CALLIND", null, ["register:0:8"]]
- 0053561c bytes 00013fd6
+ 0053784c bytes 00013fd6
- 00535628 ["INT_ADD", "register:40f0:8", ["const:535628:8", "const:4:8"]]
- 00535628 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00537858 ["INT_ADD", "register:40f0:8", ["const:537858:8", "const:4:8"]]
+ 00537858 ["CALL", null, ["callee:00c5cd40:8"]]
- 00535628 bytes 7e8f1c94
+ 00537858 bytes 3a951c94
~~~


<a id="compare-626be01391635a913031deed9d5b11fa"></a>

### [`00535650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md) → [`00537880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537880.md) FUN_00537880

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-00535674) · [`00535690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-00535690) · [`0053569c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-0053569c)
- 新版 [`005378a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537880.md#insn-005378a4) · [`005378c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537880.md#insn-005378c0) · [`005378cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537880.md#insn-005378cc)

~~~diff
- 00535674 ["INT_ADD", "register:40f0:8", ["const:535674:8", "const:4:8"]]
- 00535674 ["CALL", null, ["callee:00c5cd30:8"]]
+ 005378a4 ["INT_ADD", "register:40f0:8", ["const:5378a4:8", "const:4:8"]]
+ 005378a4 ["CALL", null, ["callee:00c5cd30:8"]]
- 00535674 bytes 678f1c94
+ 005378a4 bytes 23951c94
- 00535690 ["COPY", "register:0:8", ["register:4040:8"]]
- 00535690 ["INT_ADD", "register:40f0:8", ["const:535690:8", "const:4:8"]]
- 00535690 ["CALLIND", null, ["register:0:8"]]
+ 005378c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005378c0 ["INT_ADD", "register:40f0:8", ["const:5378c0:8", "const:4:8"]]
+ 005378c0 ["CALLIND", null, ["register:0:8"]]
- 00535690 bytes 00013fd6
+ 005378c0 bytes 00013fd6
- 0053569c ["INT_ADD", "register:40f0:8", ["const:53569c:8", "const:4:8"]]
- 0053569c ["CALL", null, ["callee:00c5cd40:8"]]
+ 005378cc ["INT_ADD", "register:40f0:8", ["const:5378cc:8", "const:4:8"]]
+ 005378cc ["CALL", null, ["callee:00c5cd40:8"]]
- 0053569c bytes 618f1c94
+ 005378cc bytes 1d951c94
~~~


<a id="compare-bfd433ef9e798d5e16b1bb62892b4f5d"></a>

### [`00536714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536714.md) → [`00538944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538944.md) FUN_00538944

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053673c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536714.md#insn-0053673c)
- 新版 [`0053896c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538944.md#insn-0053896c)

~~~diff
- 0053673c ["COPY", "register:0:8", ["register:4048:8"]]
- 0053673c ["INT_ADD", "register:40f0:8", ["const:53673c:8", "const:4:8"]]
- 0053673c ["CALLIND", null, ["register:0:8"]]
+ 0053896c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053896c ["INT_ADD", "register:40f0:8", ["const:53896c:8", "const:4:8"]]
+ 0053896c ["CALLIND", null, ["register:0:8"]]
- 0053673c bytes 20013fd6
+ 0053896c bytes 20013fd6
~~~


<a id="compare-8ed10e860fd3ef4245977d26c9de6e27"></a>

### [`00536c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md) → [`00538e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538e7c.md) FUN_00538e7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004ebfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`004ee20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee20c.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00536c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536c70) · [`00536cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536cb8) · [`00536cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536cd8)
- 新版 [`00538ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538e7c.md#insn-00538ea0) · [`00538ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538e7c.md#insn-00538ee8) · [`00538f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538e7c.md#insn-00538f08)

~~~diff
- 00536c70 ["INT_ADD", "register:40f0:8", ["const:536c70:8", "const:4:8"]]
- 00536c70 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00538ea0 ["INT_ADD", "register:40f0:8", ["const:538ea0:8", "const:4:8"]]
+ 00538ea0 ["CALL", null, ["callee:00c5cc30:8"]]
- 00536c70 bytes a8891c94
+ 00538ea0 bytes 648f1c94
- 00536cb8 ["INT_ADD", "register:40f0:8", ["const:536cb8:8", "const:4:8"]]
- 00536cb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00538ee8 ["INT_ADD", "register:40f0:8", ["const:538ee8:8", "const:4:8"]]
+ 00538ee8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00536cb8 bytes 42891c94
+ 00538ee8 bytes fe8e1c94
- 00536cd8 ["INT_ADD", "register:40f0:8", ["const:536cd8:8", "const:4:8"]]
- 00536cd8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00538f08 ["INT_ADD", "register:40f0:8", ["const:538f08:8", "const:4:8"]]
+ 00538f08 ["CALL", null, ["callee:00c5cb90:8"]]
- 00536cd8 bytes 66891c94
+ 00538f08 bytes 228f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77d4e092cb77d2b9dcb0e79806a808a4"></a>

### [`00537d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537d30.md) → [`00539f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/00539f60.md) FUN_00539f60

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5a620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a620.md) [`00c5a630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5df40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5df40.md) [`00c5df50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5df50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00537d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537d30.md#insn-00537d48)
- 新版 [`00539f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/00539f60.md#insn-00539f78)

~~~diff
- 00537d48 ["INT_ADD", "register:40f0:8", ["const:537d48:8", "const:4:8"]]
- 00537d48 ["CALL", null, ["callee:00c5df40:8"]]
+ 00539f78 ["INT_ADD", "register:40f0:8", ["const:539f78:8", "const:4:8"]]
+ 00539f78 ["CALL", null, ["callee:00c5df40:8"]]
- 00537d48 bytes 368a1c94
+ 00539f78 bytes f28f1c94
~~~


<a id="compare-4f8b162252a6e62e154c80f731b7a802"></a>

### [`00538f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md) → [`0053b1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b1a0.md) FUN_0053b1a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00538dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538dfc.md) [`0053930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053930c.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 2件 [`0053b02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b02c.md) [`0053b53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b53c.md) · 呼出先 6件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00538f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00538f9c) · [`00538fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00538fb4) · [`00539018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00539018)
- 新版 [`0053b1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b1a0.md#insn-0053b1cc) · [`0053b1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b1a0.md#insn-0053b1e4) · [`0053b248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b1a0.md#insn-0053b248)

~~~diff
- 00538f9c ["INT_ADD", "register:40f0:8", ["const:538f9c:8", "const:4:8"]]
- 00538f9c ["CALL", null, ["callee:00c5cd30:8"]]
+ 0053b1cc ["INT_ADD", "register:40f0:8", ["const:53b1cc:8", "const:4:8"]]
+ 0053b1cc ["CALL", null, ["callee:00c5cd30:8"]]
- 00538f9c bytes 1d811c94
+ 0053b1cc bytes d9861c94
- 00538fb4 ["INT_ADD", "register:40f0:8", ["const:538fb4:8", "const:4:8"]]
- 00538fb4 ["CALL", null, ["callee:00c5cf40:8"]]
+ 0053b1e4 ["INT_ADD", "register:40f0:8", ["const:53b1e4:8", "const:4:8"]]
+ 0053b1e4 ["CALL", null, ["callee:00c5cf40:8"]]
- 00538fb4 bytes 9b811c94
+ 0053b1e4 bytes 57871c94
- 00539018 ["INT_ADD", "register:40f0:8", ["const:539018:8", "const:4:8"]]
- 00539018 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 0053b248 ["INT_ADD", "register:40f0:8", ["const:53b248:8", "const:4:8"]]
+ 0053b248 ["CALL", null, ["callee:00c5cfd0:8"]]
- 00539018 bytes a6811c94
+ 0053b248 bytes 62871c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69b0b2f08043c7d3a44269a545fc95a2"></a>

### [`00539088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md) → [`0053b2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b2b8.md) FUN_0053b2b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00538b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538b1c.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 1件 [`0053ad4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053a/0053ad4c.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005390b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390b0) · [`005390c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390c0) · [`005390dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390dc)
- 新版 [`0053b2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b2b8.md#insn-0053b2e0) · [`0053b2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b2b8.md#insn-0053b2f0) · [`0053b30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b2b8.md#insn-0053b30c)

~~~diff
- 005390b0 ["INT_ADD", "register:40f0:8", ["const:5390b0:8", "const:4:8"]]
- 005390b0 ["CALL", null, ["callee:00c5cd80:8"]]
+ 0053b2e0 ["INT_ADD", "register:40f0:8", ["const:53b2e0:8", "const:4:8"]]
+ 0053b2e0 ["CALL", null, ["callee:00c5cd80:8"]]
- 005390b0 bytes ec801c94
+ 0053b2e0 bytes a8861c94
- 005390c0 ["INT_ADD", "register:40f0:8", ["const:5390c0:8", "const:4:8"]]
- 005390c0 ["CALL", null, ["callee:00c5cd90:8"]]
+ 0053b2f0 ["INT_ADD", "register:40f0:8", ["const:53b2f0:8", "const:4:8"]]
+ 0053b2f0 ["CALL", null, ["callee:00c5cd90:8"]]
- 005390c0 bytes ec801c94
+ 0053b2f0 bytes a8861c94
- 005390dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005390dc ["INT_ADD", "register:40f0:8", ["const:5390dc:8", "const:4:8"]]
- 005390dc ["CALLIND", null, ["register:0:8"]]
+ 0053b30c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053b30c ["INT_ADD", "register:40f0:8", ["const:53b30c:8", "const:4:8"]]
+ 0053b30c ["CALLIND", null, ["register:0:8"]]
- 005390dc bytes 00013fd6
+ 0053b30c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2345bc2907cbe3d8681978282c3faf87"></a>

### [`00539154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md) → [`0053b384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b384.md) FUN_0053b384

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053917c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md#insn-0053917c) · [`00539184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md#insn-00539184)
- 新版 [`0053b3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b384.md#insn-0053b3ac) · [`0053b3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b384.md#insn-0053b3b4)

~~~diff
- 0053917c ["INT_ADD", "register:40f0:8", ["const:53917c:8", "const:4:8"]]
- 0053917c ["CALL", null, ["callee:00c5cda0:8"]]
+ 0053b3ac ["INT_ADD", "register:40f0:8", ["const:53b3ac:8", "const:4:8"]]
+ 0053b3ac ["CALL", null, ["callee:00c5cda0:8"]]
- 0053917c bytes c1801c94
+ 0053b3ac bytes 7d861c94
- 00539184 ["INT_ADD", "register:40f0:8", ["const:539184:8", "const:4:8"]]
- 00539184 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053b3b4 ["INT_ADD", "register:40f0:8", ["const:53b3b4:8", "const:4:8"]]
+ 0053b3b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00539184 bytes 17801c94
+ 0053b3b4 bytes d3851c94
~~~


<a id="compare-446d303d8ed73c812a5dba2ed1b58831"></a>

### [`0053941c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md) → [`0053b64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b64c.md) FUN_0053b64c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00537f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537f08.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`0053a138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053a/0053a138.md) · 呼出先 8件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00539458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539458) · [`00539464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539464) · [`00539478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539478)
- 新版 [`0053b688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b64c.md#insn-0053b688) · [`0053b694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b64c.md#insn-0053b694) · [`0053b6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053b64c.md#insn-0053b6a8)

~~~diff
- 00539458 ["INT_ADD", "register:40f0:8", ["const:539458:8", "const:4:8"]]
- 00539458 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0053b688 ["INT_ADD", "register:40f0:8", ["const:53b688:8", "const:4:8"]]
+ 0053b688 ["CALL", null, ["callee:00c5cd30:8"]]
- 00539458 bytes ee7f1c94
+ 0053b688 bytes aa851c94
- 00539464 ["INT_ADD", "register:40f0:8", ["const:539464:8", "const:4:8"]]
- 00539464 ["CALL", null, ["callee:00c5d0f0:8"]]
+ 0053b694 ["INT_ADD", "register:40f0:8", ["const:53b694:8", "const:4:8"]]
+ 0053b694 ["CALL", null, ["callee:00c5d0f0:8"]]
- 00539464 bytes db801c94
+ 0053b694 bytes 97861c94
- 00539478 ["INT_ADD", "register:40f0:8", ["const:539478:8", "const:4:8"]]
- 00539478 ["CALL", null, ["callee:00c5cf40:8"]]
+ 0053b6a8 ["INT_ADD", "register:40f0:8", ["const:53b6a8:8", "const:4:8"]]
+ 0053b6a8 ["CALL", null, ["callee:00c5cf40:8"]]
- 00539478 bytes 6a801c94
+ 0053b6a8 bytes 26861c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c190c0fffa86a882ad3827e301b0d4c"></a>

### [`00539d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539d84.md) → [`0053bfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053bfb4.md) FUN_0053bfb4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00539d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539d84.md#insn-00539d98)
- 新版 [`0053bfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053b/0053bfb4.md#insn-0053bfc8)

~~~diff
- 00539d98 ["INT_ADD", "register:40f0:8", ["const:539d98:8", "const:4:8"]]
- 00539d98 ["CALL", null, ["callee:00c5e420:8"]]
+ 0053bfc8 ["INT_ADD", "register:40f0:8", ["const:53bfc8:8", "const:4:8"]]
+ 0053bfc8 ["CALL", null, ["callee:00c5e420:8"]]
- 00539d98 bytes 5a831c94
+ 0053bfc8 bytes 16891c94
~~~


<a id="compare-1dd1c2d7a26c335490b9595453779621"></a>

### [`0053a1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md) → [`0053c408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c408.md) FUN_0053c408

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a21c) · [`0053a24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a24c) · [`0053a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a280)
- 新版 [`0053c44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c408.md#insn-0053c44c) · [`0053c47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c408.md#insn-0053c47c) · [`0053c4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c408.md#insn-0053c4b0)

~~~diff
- 0053a21c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053a21c ["INT_ADD", "register:40f0:8", ["const:53a21c:8", "const:4:8"]]
- 0053a21c ["CALLIND", null, ["register:0:8"]]
+ 0053c44c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053c44c ["INT_ADD", "register:40f0:8", ["const:53c44c:8", "const:4:8"]]
+ 0053c44c ["CALLIND", null, ["register:0:8"]]
- 0053a21c bytes 00013fd6
+ 0053c44c bytes 00013fd6
- 0053a24c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053a24c ["INT_ADD", "register:40f0:8", ["const:53a24c:8", "const:4:8"]]
- 0053a24c ["CALLIND", null, ["register:0:8"]]
+ 0053c47c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053c47c ["INT_ADD", "register:40f0:8", ["const:53c47c:8", "const:4:8"]]
+ 0053c47c ["CALLIND", null, ["register:0:8"]]
- 0053a24c bytes 00013fd6
+ 0053c47c bytes 00013fd6
- 0053a280 ["INT_ADD", "register:40f0:8", ["const:53a280:8", "const:4:8"]]
- 0053a280 ["CALL", null, ["callee:0045c314:8"]]
+ 0053c4b0 ["INT_ADD", "register:40f0:8", ["const:53c4b0:8", "const:4:8"]]
+ 0053c4b0 ["CALL", null, ["callee:0045c314:8"]]
- 0053a280 bytes 997ffc97
+ 0053c4b0 bytes 997ffc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35744101492df9f8b0bef2f14ceb0ecf"></a>

### [`0053a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md) → [`0053c4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c4bc.md) FUN_0053c4bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004fe49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a328) · [`0053a374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a374) · [`0053a3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a3c0)
- 新版 [`0053c558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c4bc.md#insn-0053c558) · [`0053c5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c4bc.md#insn-0053c5a4) · [`0053c5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c4bc.md#insn-0053c5f0)

~~~diff
- 0053a328 ["INT_ADD", "register:40f0:8", ["const:53a328:8", "const:4:8"]]
- 0053a328 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053c558 ["INT_ADD", "register:40f0:8", ["const:53c558:8", "const:4:8"]]
+ 0053c558 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053a328 bytes ae7b1c94
+ 0053c558 bytes 6a811c94
- 0053a374 ["INT_ADD", "register:40f0:8", ["const:53a374:8", "const:4:8"]]
- 0053a374 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053c5a4 ["INT_ADD", "register:40f0:8", ["const:53c5a4:8", "const:4:8"]]
+ 0053c5a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053a374 bytes 9b7b1c94
+ 0053c5a4 bytes 57811c94
- 0053a3c0 ["INT_ADD", "register:40f0:8", ["const:53a3c0:8", "const:4:8"]]
- 0053a3c0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053c5f0 ["INT_ADD", "register:40f0:8", ["const:53c5f0:8", "const:4:8"]]
+ 0053c5f0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053a3c0 bytes 887b1c94
+ 0053c5f0 bytes 44811c94
~~~


<a id="compare-4e8abde9b095306181ede7857bcbe2f3"></a>

### [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) → [`0053c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md) FUN_0053c654

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0053a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md) [`0053aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md) [`0053abf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004fe49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cb14.md) [`0053cc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cc9c.md) [`0053ce28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053ce28.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a4bc) · [`0053a500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a500) · [`0053a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a510)
- 新版 [`0053c6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md#insn-0053c6ec) · [`0053c730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md#insn-0053c730) · [`0053c740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md#insn-0053c740)

~~~diff
- 0053a4bc ["INT_ADD", "register:40f0:8", ["const:53a4bc:8", "const:4:8"]]
- 0053a4bc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0053c6ec ["INT_ADD", "register:40f0:8", ["const:53c6ec:8", "const:4:8"]]
+ 0053c6ec ["CALL", null, ["callee:00c5cb90:8"]]
- 0053a4bc bytes 6d7b1c94
+ 0053c6ec bytes 29811c94
- 0053a500 ["INT_ADD", "register:40f0:8", ["const:53a500:8", "const:4:8"]]
- 0053a500 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053c730 ["INT_ADD", "register:40f0:8", ["const:53c730:8", "const:4:8"]]
+ 0053c730 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053a500 bytes 307b1c94
+ 0053c730 bytes ec801c94
- 0053a510 ["INT_ADD", "register:40f0:8", ["const:53a510:8", "const:4:8"]]
- 0053a510 ["CALL", null, ["callee:0053cb14:8"]]
+ 0053c740 ["INT_ADD", "register:40f0:8", ["const:53c740:8", "const:4:8"]]
+ 0053c740 ["CALL", null, ["callee:0053cb14:8"]]
- 0053a510 bytes f5000094
+ 0053c740 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49cf1466b67278bb816bbe9757f483e5"></a>

### [`0053a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md) → [`0053cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cb14.md) FUN_0053cb14

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0053c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053a94c) · [`0053a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053a984) · [`0053aa34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053aa34)
- 新版 [`0053cb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cb14.md#insn-0053cb7c) · [`0053cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cb14.md#insn-0053cbb4) · [`0053cc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cb14.md#insn-0053cc64)

~~~diff
- 0053a94c ["INT_ADD", "register:40f0:8", ["const:53a94c:8", "const:4:8"]]
- 0053a94c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0053cb7c ["INT_ADD", "register:40f0:8", ["const:53cb7c:8", "const:4:8"]]
+ 0053cb7c ["CALL", null, ["callee:00c5cb90:8"]]
- 0053a94c bytes 497a1c94
+ 0053cb7c bytes 05801c94
- 0053a984 ["INT_ADD", "register:40f0:8", ["const:53a984:8", "const:4:8"]]
- 0053a984 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053cbb4 ["INT_ADD", "register:40f0:8", ["const:53cbb4:8", "const:4:8"]]
+ 0053cbb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053a984 bytes 0f7a1c94
+ 0053cbb4 bytes cb7f1c94
- 0053aa34 ["INT_ADD", "register:40f0:8", ["const:53aa34:8", "const:4:8"]]
- 0053aa34 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053cc64 ["INT_ADD", "register:40f0:8", ["const:53cc64:8", "const:4:8"]]
+ 0053cc64 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053aa34 bytes eb791c94
+ 0053cc64 bytes a77f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa2ef215c2a99bf275b0419c02b80439"></a>

### [`0053aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md) → [`0053cc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cc9c.md) FUN_0053cc9c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0053c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053aadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053aadc) · [`0053ab14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053ab14) · [`0053abc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053abc4)
- 新版 [`0053cd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cc9c.md#insn-0053cd0c) · [`0053cd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cc9c.md#insn-0053cd44) · [`0053cdf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053cc9c.md#insn-0053cdf4)

~~~diff
- 0053aadc ["INT_ADD", "register:40f0:8", ["const:53aadc:8", "const:4:8"]]
- 0053aadc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0053cd0c ["INT_ADD", "register:40f0:8", ["const:53cd0c:8", "const:4:8"]]
+ 0053cd0c ["CALL", null, ["callee:00c5cb90:8"]]
- 0053aadc bytes e5791c94
+ 0053cd0c bytes a17f1c94
- 0053ab14 ["INT_ADD", "register:40f0:8", ["const:53ab14:8", "const:4:8"]]
- 0053ab14 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053cd44 ["INT_ADD", "register:40f0:8", ["const:53cd44:8", "const:4:8"]]
+ 0053cd44 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053ab14 bytes ab791c94
+ 0053cd44 bytes 677f1c94
- 0053abc4 ["INT_ADD", "register:40f0:8", ["const:53abc4:8", "const:4:8"]]
- 0053abc4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053cdf4 ["INT_ADD", "register:40f0:8", ["const:53cdf4:8", "const:4:8"]]
+ 0053cdf4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053abc4 bytes 87791c94
+ 0053cdf4 bytes 437f1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23adfda1b51fa106feffe47db1aa0f5f"></a>

### [`0053abf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md) → [`0053ce28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053ce28.md) FUN_0053ce28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0053c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053ac68) · [`0053aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053aca0) · [`0053ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053ad50)
- 新版 [`0053ce98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053ce28.md#insn-0053ce98) · [`0053ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053ce28.md#insn-0053ced0) · [`0053cf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053ce28.md#insn-0053cf80)

~~~diff
- 0053ac68 ["INT_ADD", "register:40f0:8", ["const:53ac68:8", "const:4:8"]]
- 0053ac68 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0053ce98 ["INT_ADD", "register:40f0:8", ["const:53ce98:8", "const:4:8"]]
+ 0053ce98 ["CALL", null, ["callee:00c5cb90:8"]]
- 0053ac68 bytes 82791c94
+ 0053ce98 bytes 3e7f1c94
- 0053aca0 ["INT_ADD", "register:40f0:8", ["const:53aca0:8", "const:4:8"]]
- 0053aca0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053ced0 ["INT_ADD", "register:40f0:8", ["const:53ced0:8", "const:4:8"]]
+ 0053ced0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053aca0 bytes 48791c94
+ 0053ced0 bytes 047f1c94
- 0053ad50 ["INT_ADD", "register:40f0:8", ["const:53ad50:8", "const:4:8"]]
- 0053ad50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053cf80 ["INT_ADD", "register:40f0:8", ["const:53cf80:8", "const:4:8"]]
+ 0053cf80 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053ad50 bytes 24791c94
+ 0053cf80 bytes e07e1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a826c8a00be4e9703b4039a3b42d621"></a>

### [`0053ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md) → [`0053d044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md) FUN_0053d044

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) [`0051e708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md) [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053af14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053af14.md) [`0053b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b194.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 6件 [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) [`00520938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md) [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053d144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d144.md) [`0053d3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d3c4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae4c) · [`0053ae64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae64) · [`0053ae80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae80)
- 新版 [`0053d07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md#insn-0053d07c) · [`0053d094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md#insn-0053d094) · [`0053d0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md#insn-0053d0b0)

~~~diff
- 0053ae4c ["INT_ADD", "register:40f0:8", ["const:53ae4c:8", "const:4:8"]]
- 0053ae4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053d07c ["INT_ADD", "register:40f0:8", ["const:53d07c:8", "const:4:8"]]
+ 0053d07c ["CALL", null, ["callee:00c5cae0:8"]]
- 0053ae4c bytes dd781c94
+ 0053d07c bytes 997e1c94
- 0053ae64 ["INT_ADD", "register:40f0:8", ["const:53ae64:8", "const:4:8"]]
- 0053ae64 ["CALL", null, ["callee:0053d3c4:8"]]
+ 0053d094 ["INT_ADD", "register:40f0:8", ["const:53d094:8", "const:4:8"]]
+ 0053d094 ["CALL", null, ["callee:0053d3c4:8"]]
- 0053ae64 bytes cc000094
+ 0053d094 bytes cc000094
- 0053ae80 ["INT_ADD", "register:40f0:8", ["const:53ae80:8", "const:4:8"]]
- 0053ae80 ["CALL", null, ["callee:0053d144:8"]]
+ 0053d0b0 ["INT_ADD", "register:40f0:8", ["const:53d0b0:8", "const:4:8"]]
+ 0053d0b0 ["CALL", null, ["callee:0053d144:8"]]
- 0053ae80 bytes 25000094
+ 0053d0b0 bytes 25000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c57ac3ff49b5506f03a83389bfd9b29"></a>

### [`0053b128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md) → [`0053d358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d358.md) FUN_0053d358

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b154) · [`0053b164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b164) · [`0053b174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b174)
- 新版 [`0053d384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d358.md#insn-0053d384) · [`0053d394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d358.md#insn-0053d394) · [`0053d3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d358.md#insn-0053d3a4)

~~~diff
- 0053b154 ["INT_ADD", "register:40f0:8", ["const:53b154:8", "const:4:8"]]
- 0053b154 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053d384 ["INT_ADD", "register:40f0:8", ["const:53d384:8", "const:4:8"]]
+ 0053d384 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053b154 bytes 23781c94
+ 0053d384 bytes df7d1c94
- 0053b164 ["INT_ADD", "register:40f0:8", ["const:53b164:8", "const:4:8"]]
- 0053b164 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053d394 ["INT_ADD", "register:40f0:8", ["const:53d394:8", "const:4:8"]]
+ 0053d394 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053b164 bytes 1f781c94
+ 0053d394 bytes db7d1c94
- 0053b174 ["INT_ADD", "register:40f0:8", ["const:53b174:8", "const:4:8"]]
- 0053b174 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053d3a4 ["INT_ADD", "register:40f0:8", ["const:53d3a4:8", "const:4:8"]]
+ 0053d3a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053b174 bytes 1b781c94
+ 0053d3a4 bytes d77d1c94
~~~


<a id="compare-2a5ee5811cb17e18eb999dd0a478a2f2"></a>

### [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) → [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) FUN_0053d530

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 43件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) [`00501b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md) [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 43件 [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) [`005023c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md) [`005034ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034ac.md) [`00503d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d98.md) [`00504b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md) · 呼出先 2件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b31c) · [`0053b328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b328) · [`0053b338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b338)
- 新版 [`0053d54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md#insn-0053d54c) · [`0053d558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md#insn-0053d558) · [`0053d568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md#insn-0053d568)

~~~diff
- 0053b31c ["INT_ADD", "register:40f0:8", ["const:53b31c:8", "const:4:8"]]
- 0053b31c ["CALL", null, ["local:b0:8"]]
+ 0053d54c ["INT_ADD", "register:40f0:8", ["const:53d54c:8", "const:4:8"]]
+ 0053d54c ["CALL", null, ["local:b0:8"]]
- 0053b31c bytes f9ffff97
+ 0053d54c bytes f9ffff97
- 0053b328 ["INT_ADD", "register:40f0:8", ["const:53b328:8", "const:4:8"]]
- 0053b328 ["CALL", null, ["local:b0:8"]]
+ 0053d558 ["INT_ADD", "register:40f0:8", ["const:53d558:8", "const:4:8"]]
+ 0053d558 ["CALL", null, ["local:b0:8"]]
- 0053b328 bytes f6ffff97
+ 0053d558 bytes f6ffff97
- 0053b338 ["INT_ADD", "register:40f0:8", ["const:53b338:8", "const:4:8"]]
- 0053b338 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053d568 ["INT_ADD", "register:40f0:8", ["const:53d568:8", "const:4:8"]]
+ 0053d568 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053b338 bytes aa771c94
+ 0053d568 bytes 667d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-172f883609f9cb395760a127e68b1ead"></a>

### [`0053b728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b728.md) → [`0053d958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d958.md) FUN_0053d958

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b728.md#insn-0053b750)
- 新版 [`0053d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d958.md#insn-0053d980)

~~~diff
- 0053b750 ["COPY", "register:0:8", ["register:4040:8"]]
- 0053b750 ["INT_ADD", "register:40f0:8", ["const:53b750:8", "const:4:8"]]
- 0053b750 ["CALLIND", null, ["register:0:8"]]
+ 0053d980 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053d980 ["INT_ADD", "register:40f0:8", ["const:53d980:8", "const:4:8"]]
+ 0053d980 ["CALLIND", null, ["register:0:8"]]
- 0053b750 bytes 00013fd6
+ 0053d980 bytes 00013fd6
~~~


<a id="compare-c3ec81012510b6c410229b6fe02801d9"></a>

### [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) → [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) FUN_0053d9c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 17件 [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) [`0050b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md) [`0050d224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md) [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) [`0051244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md) · 呼出先 4件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 17件 [`0050c1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md) [`0050d8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d8fc.md) [`0050f454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md) [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) [`0051467c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md) · 呼出先 4件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7b0) · [`0053b7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7bc) · [`0053b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7cc)
- 新版 [`0053d9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md#insn-0053d9e0) · [`0053d9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md#insn-0053d9ec) · [`0053d9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md#insn-0053d9fc)

~~~diff
- 0053b7b0 ["INT_ADD", "register:40f0:8", ["const:53b7b0:8", "const:4:8"]]
- 0053b7b0 ["CALL", null, ["local:b0:8"]]
+ 0053d9e0 ["INT_ADD", "register:40f0:8", ["const:53d9e0:8", "const:4:8"]]
+ 0053d9e0 ["CALL", null, ["local:b0:8"]]
- 0053b7b0 bytes f9ffff97
+ 0053d9e0 bytes f9ffff97
- 0053b7bc ["INT_ADD", "register:40f0:8", ["const:53b7bc:8", "const:4:8"]]
- 0053b7bc ["CALL", null, ["local:b0:8"]]
+ 0053d9ec ["INT_ADD", "register:40f0:8", ["const:53d9ec:8", "const:4:8"]]
+ 0053d9ec ["CALL", null, ["local:b0:8"]]
- 0053b7bc bytes f6ffff97
+ 0053d9ec bytes f6ffff97
- 0053b7cc ["INT_ADD", "register:40f0:8", ["const:53b7cc:8", "const:4:8"]]
- 0053b7cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053d9fc ["INT_ADD", "register:40f0:8", ["const:53d9fc:8", "const:4:8"]]
+ 0053d9fc ["CALL", null, ["callee:00c5cb00:8"]]
- 0053b7cc bytes 85761c94
+ 0053d9fc bytes 417c1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3441c0676b4f6b5a74b553b35e87b24"></a>

### [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) → [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) FUN_0053dd1c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`0051ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ee30.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) [`00bb8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md) · 呼出先 5件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 7件 [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) [`00521060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521060.md) [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) [`0075fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075f/0075fc58.md) [`00bbc8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc8a0.md) · 呼出先 5件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053dfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dfb0.md) [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbd4) · [`0053bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbe0) · [`0053bbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbec)
- 新版 [`0053de04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md#insn-0053de04) · [`0053de10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md#insn-0053de10) · [`0053de1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md#insn-0053de1c)

~~~diff
- 0053bbd4 ["INT_ADD", "register:40f0:8", ["const:53bbd4:8", "const:4:8"]]
- 0053bbd4 ["CALL", null, ["callee:00c5d080:8"]]
+ 0053de04 ["INT_ADD", "register:40f0:8", ["const:53de04:8", "const:4:8"]]
+ 0053de04 ["CALL", null, ["callee:00c5d080:8"]]
- 0053bbd4 bytes e3761c94
+ 0053de04 bytes 9f7c1c94
- 0053bbe0 ["INT_ADD", "register:40f0:8", ["const:53bbe0:8", "const:4:8"]]
- 0053bbe0 ["CALL", null, ["callee:00c5d080:8"]]
+ 0053de10 ["INT_ADD", "register:40f0:8", ["const:53de10:8", "const:4:8"]]
+ 0053de10 ["CALL", null, ["callee:00c5d080:8"]]
- 0053bbe0 bytes e0761c94
+ 0053de10 bytes 9c7c1c94
- 0053bbec ["INT_ADD", "register:40f0:8", ["const:53bbec:8", "const:4:8"]]
- 0053bbec ["CALL", null, ["callee:0053dfb0:8"]]
+ 0053de1c ["INT_ADD", "register:40f0:8", ["const:53de1c:8", "const:4:8"]]
+ 0053de1c ["CALL", null, ["callee:0053dfb0:8"]]
- 0053bbec bytes 65000094
+ 0053de1c bytes 65000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49223f1356213c173bdc7847cdbe1861"></a>

### [`0053bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md) → [`0053dfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dfb0.md) FUN_0053dfb0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md#insn-0053bdfc) · [`0053be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md#insn-0053be60)
- 新版 [`0053e02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dfb0.md#insn-0053e02c) · [`0053e090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dfb0.md#insn-0053e090)

~~~diff
- 0053bdfc ["INT_ADD", "register:40f0:8", ["const:53bdfc:8", "const:4:8"]]
- 0053bdfc ["CALL", null, ["callee:00c5cca0:8"]]
+ 0053e02c ["INT_ADD", "register:40f0:8", ["const:53e02c:8", "const:4:8"]]
+ 0053e02c ["CALL", null, ["callee:00c5cca0:8"]]
- 0053bdfc bytes 61751c94
+ 0053e02c bytes 1d7b1c94
- 0053be60 ["INT_ADD", "register:40f0:8", ["const:53be60:8", "const:4:8"]]
- 0053be60 ["CALL", null, ["callee:0043e144:8"]]
+ 0053e090 ["INT_ADD", "register:40f0:8", ["const:53e090:8", "const:4:8"]]
+ 0053e090 ["CALL", null, ["callee:0043e144:8"]]
- 0053be60 bytes 2d00fc97
+ 0053e090 bytes 2d00fc97
~~~


<a id="compare-5acecac932e85b45e78a1edeefa74b45"></a>

### [`0053be88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053be88.md) → [`0053e0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e0b8.md) FUN_0053e0b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053be88.md#insn-0053bea0)
- 新版 [`0053e0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e0b8.md#insn-0053e0d0)

~~~diff
- 0053bea0 ["INT_ADD", "register:40f0:8", ["const:53bea0:8", "const:4:8"]]
- 0053bea0 ["CALL", null, ["callee:0046fa30:8"]]
+ 0053e0d0 ["INT_ADD", "register:40f0:8", ["const:53e0d0:8", "const:4:8"]]
+ 0053e0d0 ["CALL", null, ["callee:0046fa30:8"]]
- 0053bea0 bytes 58c6fc97
+ 0053e0d0 bytes 58c6fc97
~~~


<a id="compare-ee544e35b38d613b40785a77fdf7eeed"></a>

### [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) → [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md) FUN_0053e110

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00505100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md) [`00519d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md) [`00519e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 5件 [`00507330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507330.md) [`0051bf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bf9c.md) [`0051c084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c084.md) [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) [`0053dd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053dd1c.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bf10) · [`0053bf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bf78) · [`0053bfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bfdc)
- 新版 [`0053e140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md#insn-0053e140) · [`0053e1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md#insn-0053e1a8) · [`0053e20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md#insn-0053e20c)

~~~diff
- 0053bf10 ["INT_ADD", "register:40f0:8", ["const:53bf10:8", "const:4:8"]]
- 0053bf10 ["CALL", null, ["callee:0053e250:8"]]
+ 0053e140 ["INT_ADD", "register:40f0:8", ["const:53e140:8", "const:4:8"]]
+ 0053e140 ["CALL", null, ["callee:0053e250:8"]]
- 0053bf10 bytes 44000094
+ 0053e140 bytes 44000094
- 0053bf78 ["INT_ADD", "register:40f0:8", ["const:53bf78:8", "const:4:8"]]
- 0053bf78 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0053e1a8 ["INT_ADD", "register:40f0:8", ["const:53e1a8:8", "const:4:8"]]
+ 0053e1a8 ["CALL", null, ["callee:00c5cca0:8"]]
- 0053bf78 bytes 02751c94
+ 0053e1a8 bytes be7a1c94
- 0053bfdc ["INT_ADD", "register:40f0:8", ["const:53bfdc:8", "const:4:8"]]
- 0053bfdc ["CALL", null, ["callee:0043e144:8"]]
+ 0053e20c ["INT_ADD", "register:40f0:8", ["const:53e20c:8", "const:4:8"]]
+ 0053e20c ["CALL", null, ["callee:0043e144:8"]]
- 0053bfdc bytes cefffb97
+ 0053e20c bytes cefffb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bb1f812337a344af4abab10db400630"></a>

### [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) → [`0053e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md) FUN_0053e250

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`0053cdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md) [`00726688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md) [`0094631c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/0094631c.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 5件 [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`0053e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e110.md) [`0053f028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md) [`00728798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728798.md) [`00949fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00949/00949fdc.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md#insn-0053c040) · [`0053c074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md#insn-0053c074) · [`0053c0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md#insn-0053c0a0)
- 新版 [`0053e270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md#insn-0053e270) · [`0053e2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md#insn-0053e2a4) · [`0053e2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md#insn-0053e2d0)

~~~diff
- 0053c040 ["INT_ADD", "register:40f0:8", ["const:53c040:8", "const:4:8"]]
- 0053c040 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053e270 ["INT_ADD", "register:40f0:8", ["const:53e270:8", "const:4:8"]]
+ 0053e270 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053c040 bytes 60741c94
+ 0053e270 bytes 1c7a1c94
- 0053c074 ["INT_ADD", "register:40f0:8", ["const:53c074:8", "const:4:8"]]
- 0053c074 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0053e2a4 ["INT_ADD", "register:40f0:8", ["const:53e2a4:8", "const:4:8"]]
+ 0053e2a4 ["CALL", null, ["callee:0043e0c0:8"]]
- 0053c074 bytes 87fffb97
+ 0053e2a4 bytes 87fffb97
- 0053c0a0 ["INT_ADD", "register:40f0:8", ["const:53c0a0:8", "const:4:8"]]
- 0053c0a0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0053e2d0 ["INT_ADD", "register:40f0:8", ["const:53e2d0:8", "const:4:8"]]
+ 0053e2d0 ["CALL", null, ["callee:0043e0c0:8"]]
- 0053c0a0 bytes 7cfffb97
+ 0053e2d0 bytes 7cfffb97
~~~


<a id="compare-69c553b84411e8aaebb15691d035f7bc"></a>

### [`0053c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md) → [`0053e318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md) FUN_0053e318

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0050ae54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050ae54.md) [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`00513078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md) [`0051ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ee30.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) · 呼出先 7件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053c3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c3a4.md) [`0053c4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md) [`0053c618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c618.md) [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md)
- 新版 呼出元 5件 [`0050d084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d084.md) [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) [`005152a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md) [`00521060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521060.md) [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) · 呼出先 7件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053e5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e5d4.md) [`0053e718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md) [`0053e848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e848.md) [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md#insn-0053c1e0) · [`0053c1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md#insn-0053c1f0) · [`0053c1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md#insn-0053c1fc)
- 新版 [`0053e410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md#insn-0053e410) · [`0053e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md#insn-0053e420) · [`0053e42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md#insn-0053e42c)

~~~diff
- 0053c1e0 ["INT_ADD", "register:40f0:8", ["const:53c1e0:8", "const:4:8"]]
- 0053c1e0 ["CALL", null, ["callee:0053e718:8"]]
+ 0053e410 ["INT_ADD", "register:40f0:8", ["const:53e410:8", "const:4:8"]]
+ 0053e410 ["CALL", null, ["callee:0053e718:8"]]
- 0053c1e0 bytes c2000094
+ 0053e410 bytes c2000094
- 0053c1f0 ["INT_ADD", "register:40f0:8", ["const:53c1f0:8", "const:4:8"]]
- 0053c1f0 ["CALL", null, ["callee:0054b408:8"]]
+ 0053e420 ["INT_ADD", "register:40f0:8", ["const:53e420:8", "const:4:8"]]
+ 0053e420 ["CALL", null, ["callee:0054b408:8"]]
- 0053c1f0 bytes fa330094
+ 0053e420 bytes fa330094
- 0053c1fc ["INT_ADD", "register:40f0:8", ["const:53c1fc:8", "const:4:8"]]
- 0053c1fc ["CALL", null, ["callee:00c5d080:8"]]
+ 0053e42c ["INT_ADD", "register:40f0:8", ["const:53e42c:8", "const:4:8"]]
+ 0053e42c ["CALL", null, ["callee:00c5d080:8"]]
- 0053c1fc bytes 59751c94
+ 0053e42c bytes 157b1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc8dce433c21bf61fa96d8ce69ed0331"></a>

### [`0053c3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c3a4.md) → [`0053e5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e5d4.md) FUN_0053e5d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md) · 呼出先 1件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md)
- 新版 呼出元 1件 [`0053e318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md) · 呼出先 1件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c3a4.md#insn-0053c470)
- 新版 [`0053e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e5d4.md#insn-0053e6a0)

~~~diff
- 0053c470 ["INT_ADD", "register:40f0:8", ["const:53c470:8", "const:4:8"]]
- 0053c470 ["CALL", null, ["callee:0043e144:8"]]
+ 0053e6a0 ["INT_ADD", "register:40f0:8", ["const:53e6a0:8", "const:4:8"]]
+ 0053e6a0 ["CALL", null, ["callee:0043e144:8"]]
- 0053c470 bytes a9fefb97
+ 0053e6a0 bytes a9fefb97
~~~


<a id="compare-63b5b2f5fcc37ceab1ca5a362e96933d"></a>

### [`0053c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c490.md) → [`0053e6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e6c0.md) FUN_0053e6c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c490.md#insn-0053c4a8)
- 新版 [`0053e6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e6c0.md#insn-0053e6d8)

~~~diff
- 0053c4a8 ["INT_ADD", "register:40f0:8", ["const:53c4a8:8", "const:4:8"]]
- 0053c4a8 ["CALL", null, ["callee:0053d530:8"]]
+ 0053e6d8 ["INT_ADD", "register:40f0:8", ["const:53e6d8:8", "const:4:8"]]
+ 0053e6d8 ["CALL", null, ["callee:0053d530:8"]]
- 0053c4a8 bytes 96fbff97
+ 0053e6d8 bytes 96fbff97
~~~


<a id="compare-caccfbe183a84c9bacbbae7ef8f8f9df"></a>

### [`0053c4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md) → [`0053e718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md) FUN_0053e718

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004e47ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e47ec.md) [`0053c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md) [`0053efe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053efe0.md) [`0054a568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a568.md) [`0055d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d1d8.md) · 呼出先 5件 [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`004e6a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e6/004e6a1c.md) [`0053e318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md) [`00541210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541210.md) [`0054c798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c798.md) [`0055f408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f408.md) · 呼出先 5件 [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md#insn-0053c52c) · [`0053c574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md#insn-0053c574) · [`0053c59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md#insn-0053c59c)
- 新版 [`0053e75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md#insn-0053e75c) · [`0053e7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md#insn-0053e7a4) · [`0053e7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md#insn-0053e7cc)

~~~diff
- 0053c52c ["INT_ADD", "register:40f0:8", ["const:53c52c:8", "const:4:8"]]
- 0053c52c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053e75c ["INT_ADD", "register:40f0:8", ["const:53e75c:8", "const:4:8"]]
+ 0053e75c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053c52c bytes 2d731c94
+ 0053e75c bytes e9781c94
- 0053c574 ["INT_ADD", "register:40f0:8", ["const:53c574:8", "const:4:8"]]
- 0053c574 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053e7a4 ["INT_ADD", "register:40f0:8", ["const:53e7a4:8", "const:4:8"]]
+ 0053e7a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053c574 bytes 13731c94
+ 0053e7a4 bytes cf781c94
- 0053c59c ["INT_ADD", "register:40f0:8", ["const:53c59c:8", "const:4:8"]]
- 0053c59c ["CALL", null, ["callee:00c5cc50:8"]]
+ 0053e7cc ["INT_ADD", "register:40f0:8", ["const:53e7cc:8", "const:4:8"]]
+ 0053e7cc ["CALL", null, ["callee:00c5cc50:8"]]
- 0053c59c bytes 65731c94
+ 0053e7cc bytes 21791c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4681f0469280bc6188b82db3bfbc85bb"></a>

### [`0053c618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c618.md) → [`0053e848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e848.md) FUN_0053e848

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b194.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0053e318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053d3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d3c4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c618.md#insn-0053c64c) · [`0053c664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c618.md#insn-0053c664) · [`0053c718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c618.md#insn-0053c718)
- 新版 [`0053e87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e848.md#insn-0053e87c) · [`0053e894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e848.md#insn-0053e894) · [`0053e948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e848.md#insn-0053e948)

~~~diff
- 0053c64c ["INT_ADD", "register:40f0:8", ["const:53c64c:8", "const:4:8"]]
- 0053c64c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053e87c ["INT_ADD", "register:40f0:8", ["const:53e87c:8", "const:4:8"]]
+ 0053e87c ["CALL", null, ["callee:00c5cae0:8"]]
- 0053c64c bytes dd721c94
+ 0053e87c bytes 99781c94
- 0053c664 ["INT_ADD", "register:40f0:8", ["const:53c664:8", "const:4:8"]]
- 0053c664 ["CALL", null, ["callee:0053d3c4:8"]]
+ 0053e894 ["INT_ADD", "register:40f0:8", ["const:53e894:8", "const:4:8"]]
+ 0053e894 ["CALL", null, ["callee:0053d3c4:8"]]
- 0053c664 bytes ccfaff97
+ 0053e894 bytes ccfaff97
- 0053c718 ["INT_ADD", "register:40f0:8", ["const:53c718:8", "const:4:8"]]
- 0053c718 ["CALL", null, ["callee:0043e144:8"]]
+ 0053e948 ["INT_ADD", "register:40f0:8", ["const:53e948:8", "const:4:8"]]
+ 0053e948 ["CALL", null, ["callee:0043e144:8"]]
- 0053c718 bytes fffdfb97
+ 0053e948 bytes fffdfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc0080f4948a16925cfa82ed6582b5c6"></a>

### [`0053c77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md) → [`0053e9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md) FUN_0053e9ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00511594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005177f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md) [`0053c888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c888.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005137c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00519a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md) [`0053eab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eab8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053c7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md#insn-0053c7b4) · [`0053c7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md#insn-0053c7d4) · [`0053c7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md#insn-0053c7ec)
- 新版 [`0053e9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md#insn-0053e9e4) · [`0053ea04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md#insn-0053ea04) · [`0053ea1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md#insn-0053ea1c)

~~~diff
- 0053c7b4 ["INT_ADD", "register:40f0:8", ["const:53c7b4:8", "const:4:8"]]
- 0053c7b4 ["CALL", null, ["callee:0053eab8:8"]]
+ 0053e9e4 ["INT_ADD", "register:40f0:8", ["const:53e9e4:8", "const:4:8"]]
+ 0053e9e4 ["CALL", null, ["callee:0053eab8:8"]]
- 0053c7b4 bytes 35000094
+ 0053e9e4 bytes 35000094
- 0053c7d4 ["INT_ADD", "register:40f0:8", ["const:53c7d4:8", "const:4:8"]]
- 0053c7d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053ea04 ["INT_ADD", "register:40f0:8", ["const:53ea04:8", "const:4:8"]]
+ 0053ea04 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053c7d4 bytes 7b721c94
+ 0053ea04 bytes 37781c94
- 0053c7ec ["INT_ADD", "register:40f0:8", ["const:53c7ec:8", "const:4:8"]]
- 0053c7ec ["CALL", null, ["callee:00519a28:8"]]
+ 0053ea1c ["INT_ADD", "register:40f0:8", ["const:53ea1c:8", "const:4:8"]]
+ 0053ea1c ["CALL", null, ["callee:00519a28:8"]]
- 0053c7ec bytes 036cff97
+ 0053ea1c bytes 036cff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5082d57f673c6935e50fc4b73cb8566"></a>

### [`0053cc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cc24.md) → [`0053ee54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053ee54.md) FUN_0053ee54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053cc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cc24.md#insn-0053cc50) · [`0053cc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cc24.md#insn-0053cc64) · [`0053cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cc24.md#insn-0053cc78)
- 新版 [`0053ee80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053ee54.md#insn-0053ee80) · [`0053ee94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053ee54.md#insn-0053ee94) · [`0053eea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053ee54.md#insn-0053eea8)

~~~diff
- 0053cc50 ["INT_ADD", "register:40f0:8", ["const:53cc50:8", "const:4:8"]]
- 0053cc50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053ee80 ["INT_ADD", "register:40f0:8", ["const:53ee80:8", "const:4:8"]]
+ 0053ee80 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053cc50 bytes 64711c94
+ 0053ee80 bytes 20771c94
- 0053cc64 ["INT_ADD", "register:40f0:8", ["const:53cc64:8", "const:4:8"]]
- 0053cc64 ["CALL", null, ["callee:00c58950:8"]]
+ 0053ee94 ["INT_ADD", "register:40f0:8", ["const:53ee94:8", "const:4:8"]]
+ 0053ee94 ["CALL", null, ["callee:00c58950:8"]]
- 0053cc64 bytes ef601c94
+ 0053ee94 bytes af661c94
- 0053cc78 ["COPY", "register:0:8", ["register:4040:8"]]
- 0053cc78 ["INT_ADD", "register:40f0:8", ["const:53cc78:8", "const:4:8"]]
- 0053cc78 ["CALLIND", null, ["register:0:8"]]
+ 0053eea8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053eea8 ["INT_ADD", "register:40f0:8", ["const:53eea8:8", "const:4:8"]]
+ 0053eea8 ["CALLIND", null, ["register:0:8"]]
- 0053cc78 bytes 00013fd6
+ 0053eea8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ebf8d271dacc94e82db659a1b45052e"></a>

### [`0053cdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md) → [`0053f028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md) FUN_0053f028

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) [`0051e708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md) [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) [`0053ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053ccb0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`0053cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cecc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 5件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) [`00520938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md) [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) [`0053eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eee0.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md) [`0053f0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f0fc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ce28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md#insn-0053ce28) · [`0053ce40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md#insn-0053ce40) · [`0053ce6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md#insn-0053ce6c)
- 新版 [`0053f058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md#insn-0053f058) · [`0053f070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md#insn-0053f070) · [`0053f09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md#insn-0053f09c)

~~~diff
- 0053ce28 ["INT_ADD", "register:40f0:8", ["const:53ce28:8", "const:4:8"]]
- 0053ce28 ["CALL", null, ["callee:0053e250:8"]]
+ 0053f058 ["INT_ADD", "register:40f0:8", ["const:53f058:8", "const:4:8"]]
+ 0053f058 ["CALL", null, ["callee:0053e250:8"]]
- 0053ce28 bytes 7efcff97
+ 0053f058 bytes 7efcff97
- 0053ce40 ["INT_ADD", "register:40f0:8", ["const:53ce40:8", "const:4:8"]]
- 0053ce40 ["CALL", null, ["callee:0053f0fc:8"]]
+ 0053f070 ["INT_ADD", "register:40f0:8", ["const:53f070:8", "const:4:8"]]
+ 0053f070 ["CALL", null, ["callee:0053f0fc:8"]]
- 0053ce40 bytes 23000094
+ 0053f070 bytes 23000094
- 0053ce6c ["INT_ADD", "register:40f0:8", ["const:53ce6c:8", "const:4:8"]]
- 0053ce6c ["CALL", null, ["callee:0043e144:8"]]
+ 0053f09c ["INT_ADD", "register:40f0:8", ["const:53f09c:8", "const:4:8"]]
+ 0053f09c ["CALL", null, ["callee:0043e144:8"]]
- 0053ce6c bytes 2afcfb97
+ 0053f09c bytes 2afcfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d27836e011b7d75391aa310fc94a9915"></a>

### [`0053cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cecc.md) → [`0053f0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f0fc.md) FUN_0053f0fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053cdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`0053f028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053cf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cecc.md#insn-0053cf40) · [`0053cf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cecc.md#insn-0053cf94) · [`0053d048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cecc.md#insn-0053d048)
- 新版 [`0053f170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f0fc.md#insn-0053f170) · [`0053f1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f0fc.md#insn-0053f1c4) · [`0053f278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f0fc.md#insn-0053f278)

~~~diff
- 0053cf40 ["INT_ADD", "register:40f0:8", ["const:53cf40:8", "const:4:8"]]
- 0053cf40 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0053f170 ["INT_ADD", "register:40f0:8", ["const:53f170:8", "const:4:8"]]
+ 0053f170 ["CALL", null, ["callee:00c5cca0:8"]]
- 0053cf40 bytes 10711c94
+ 0053f170 bytes cc761c94
- 0053cf94 ["INT_ADD", "register:40f0:8", ["const:53cf94:8", "const:4:8"]]
- 0053cf94 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0053f1c4 ["INT_ADD", "register:40f0:8", ["const:53f1c4:8", "const:4:8"]]
+ 0053f1c4 ["CALL", null, ["callee:00c5cca0:8"]]
- 0053cf94 bytes fb701c94
+ 0053f1c4 bytes b7761c94
- 0053d048 ["INT_ADD", "register:40f0:8", ["const:53d048:8", "const:4:8"]]
- 0053d048 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0053f278 ["INT_ADD", "register:40f0:8", ["const:53f278:8", "const:4:8"]]
+ 0053f278 ["CALL", null, ["callee:00c5cca0:8"]]
- 0053d048 bytes ce701c94
+ 0053f278 bytes 8a761c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c904d8e45783504d8411e2c6e79bb510"></a>

### [`0053da24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da24.md) → [`0053fc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fc54.md) FUN_0053fc54

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053da40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da24.md#insn-0053da40) · [`0053da60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da24.md#insn-0053da60)
- 新版 [`0053fc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fc54.md#insn-0053fc70) · [`0053fc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fc54.md#insn-0053fc90)

~~~diff
- 0053da40 ["INT_ADD", "register:40f0:8", ["const:53da40:8", "const:4:8"]]
- 0053da40 ["CALL", null, ["callee:00c58950:8"]]
+ 0053fc70 ["INT_ADD", "register:40f0:8", ["const:53fc70:8", "const:4:8"]]
+ 0053fc70 ["CALL", null, ["callee:00c58950:8"]]
- 0053da40 bytes 785d1c94
+ 0053fc70 bytes 38631c94
- 0053da60 ["COPY", "register:0:8", ["register:4040:8"]]
- 0053da60 ["INT_ADD", "register:40f0:8", ["const:53da60:8", "const:4:8"]]
- 0053da60 ["CALLIND", null, ["register:0:8"]]
+ 0053fc90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053fc90 ["INT_ADD", "register:40f0:8", ["const:53fc90:8", "const:4:8"]]
+ 0053fc90 ["CALLIND", null, ["register:0:8"]]
- 0053da60 bytes 00013fd6
+ 0053fc90 bytes 00013fd6
~~~


<a id="compare-139ea4d6f757c83664b3b943b68f144a"></a>

### [`0053da74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da74.md) → [`0053fca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fca4.md) FUN_0053fca4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053da84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da74.md#insn-0053da84)
- 新版 [`0053fcb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fca4.md#insn-0053fcb4)

~~~diff
- 0053da84 ["INT_ADD", "register:40f0:8", ["const:53da84:8", "const:4:8"]]
- 0053da84 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0053fcb4 ["INT_ADD", "register:40f0:8", ["const:53fcb4:8", "const:4:8"]]
+ 0053fcb4 ["CALL", null, ["callee:00c5caf0:8"]]
- 0053da84 bytes d36d1c94
+ 0053fcb4 bytes 8f731c94
~~~


<a id="compare-b3ef7ebd3152084f5b5e31fcf8853d09"></a>

### [`0053dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md) → [`0053fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd00.md) FUN_0053fd00

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) [`0053fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0051cf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md) [`00541eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053db34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md#insn-0053db34) · [`0053db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md#insn-0053db44)
- 新版 [`0053fd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd00.md#insn-0053fd64) · [`0053fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd00.md#insn-0053fd74)

~~~diff
- 0053db34 ["INT_ADD", "register:40f0:8", ["const:53db34:8", "const:4:8"]]
- 0053db34 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053fd64 ["INT_ADD", "register:40f0:8", ["const:53fd64:8", "const:4:8"]]
+ 0053fd64 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053db34 bytes ab6d1c94
+ 0053fd64 bytes 67731c94
- 0053db44 ["INT_ADD", "register:40f0:8", ["const:53db44:8", "const:4:8"]]
- 0053db44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053fd74 ["INT_ADD", "register:40f0:8", ["const:53fd74:8", "const:4:8"]]
+ 0053fd74 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053db44 bytes a76d1c94
+ 0053fd74 bytes 63731c94
~~~


<a id="compare-18736fe70aa9fd2f54ff228c0bb39027"></a>

### [`0053dcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dcd0.md) → [`0053ff00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff00.md) FUN_0053ff00

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053dd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dcd0.md#insn-0053dd10) · [`0053dd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dcd0.md#insn-0053dd20)
- 新版 [`0053ff40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff00.md#insn-0053ff40) · [`0053ff50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff00.md#insn-0053ff50)

~~~diff
- 0053dd10 ["INT_ADD", "register:40f0:8", ["const:53dd10:8", "const:4:8"]]
- 0053dd10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053ff40 ["INT_ADD", "register:40f0:8", ["const:53ff40:8", "const:4:8"]]
+ 0053ff40 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053dd10 bytes 346d1c94
+ 0053ff40 bytes f0721c94
- 0053dd20 ["INT_ADD", "register:40f0:8", ["const:53dd20:8", "const:4:8"]]
- 0053dd20 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053ff50 ["INT_ADD", "register:40f0:8", ["const:53ff50:8", "const:4:8"]]
+ 0053ff50 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053dd20 bytes 306d1c94
+ 0053ff50 bytes ec721c94
~~~


<a id="compare-ea4899b2a88ff542198f32b17345e616"></a>

### [`0053dd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dd34.md) → [`0053ff64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff64.md) FUN_0053ff64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053dd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dd34.md#insn-0053dd54) · [`0053dd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dd34.md#insn-0053dd68)
- 新版 [`0053ff84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff64.md#insn-0053ff84) · [`0053ff98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ff64.md#insn-0053ff98)

~~~diff
- 0053dd54 ["INT_ADD", "register:40f0:8", ["const:53dd54:8", "const:4:8"]]
- 0053dd54 ["CALL", null, ["callee:00c5d300:8"]]
+ 0053ff84 ["INT_ADD", "register:40f0:8", ["const:53ff84:8", "const:4:8"]]
+ 0053ff84 ["CALL", null, ["callee:00c5d300:8"]]
- 0053dd54 bytes 236f1c94
+ 0053ff84 bytes df741c94
- 0053dd68 ["COPY", "register:0:8", ["register:4040:8"]]
- 0053dd68 ["INT_ADD", "register:40f0:8", ["const:53dd68:8", "const:4:8"]]
- 0053dd68 ["CALLIND", null, ["register:0:8"]]
+ 0053ff98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053ff98 ["INT_ADD", "register:40f0:8", ["const:53ff98:8", "const:4:8"]]
+ 0053ff98 ["CALLIND", null, ["register:0:8"]]
- 0053dd68 bytes 00013fd6
+ 0053ff98 bytes 00013fd6
~~~


<a id="compare-480c6a962af11807b1b33bb63ae82d22"></a>

### [`0053de80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053de80.md) → [`005400b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/005400b0.md) FUN_005400b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053de80.md#insn-0053dea0)
- 新版 [`005400d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/005400b0.md#insn-005400d0)

~~~diff
- 0053dea0 ["INT_ADD", "register:40f0:8", ["const:53dea0:8", "const:4:8"]]
- 0053dea0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005400d0 ["INT_ADD", "register:40f0:8", ["const:5400d0:8", "const:4:8"]]
+ 005400d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053dea0 bytes d06c1c94
+ 005400d0 bytes 8c721c94
~~~


<a id="compare-ea516290136d286f8b0163d502fef526"></a>

### [`0053ed7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053ed7c.md) → [`00540fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/00540fac.md) FUN_00540fac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) · 呼出先 6件 [`0053db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db68.md) [`0053db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) · 呼出先 6件 [`0053fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd98.md) [`0053fdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fdac.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053ed7c.md#insn-0053ee00) · [`0053ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053ed7c.md#insn-0053ee10) · [`0053ee4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053ed7c.md#insn-0053ee4c)
- 新版 [`00541030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/00540fac.md#insn-00541030) · [`00541040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/00540fac.md#insn-00541040) · [`0054107c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00540/00540fac.md#insn-0054107c)

~~~diff
- 0053ee00 ["INT_ADD", "register:40f0:8", ["const:53ee00:8", "const:4:8"]]
- 0053ee00 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00541030 ["INT_ADD", "register:40f0:8", ["const:541030:8", "const:4:8"]]
+ 00541030 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053ee00 bytes f8681c94
+ 00541030 bytes b46e1c94
- 0053ee10 ["INT_ADD", "register:40f0:8", ["const:53ee10:8", "const:4:8"]]
- 0053ee10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00541040 ["INT_ADD", "register:40f0:8", ["const:541040:8", "const:4:8"]]
+ 00541040 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053ee10 bytes f4681c94
+ 00541040 bytes b06e1c94
- 0053ee4c ["INT_ADD", "register:40f0:8", ["const:53ee4c:8", "const:4:8"]]
- 0053ee4c ["CALL", null, ["callee:00c5d080:8"]]
+ 0054107c ["INT_ADD", "register:40f0:8", ["const:54107c:8", "const:4:8"]]
+ 0054107c ["CALL", null, ["callee:00c5d080:8"]]
- 0053ee4c bytes 456a1c94
+ 0054107c bytes 01701c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17fcac990761c925e04c4774af51ef9b"></a>

### [`0053efe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053efe0.md) → [`00541210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541210.md) FUN_00541210

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0050b4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b4f4.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) · 呼出先 6件 [`0053c4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c4e8.md) [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`0050d724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d724.md) [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) · 呼出先 6件 [`0053e718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e718.md) [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053efe0.md#insn-0053f050) · [`0053f0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053efe0.md#insn-0053f0a4) · [`0053f0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053e/0053efe0.md#insn-0053f0e0)
- 新版 [`00541280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541210.md#insn-00541280) · [`005412d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541210.md#insn-005412d4) · [`00541310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541210.md#insn-00541310)

~~~diff
- 0053f050 ["INT_ADD", "register:40f0:8", ["const:53f050:8", "const:4:8"]]
- 0053f050 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00541280 ["INT_ADD", "register:40f0:8", ["const:541280:8", "const:4:8"]]
+ 00541280 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053f050 bytes 64681c94
+ 00541280 bytes 206e1c94
- 0053f0a4 ["INT_ADD", "register:40f0:8", ["const:53f0a4:8", "const:4:8"]]
- 0053f0a4 ["CALL", null, ["callee:0053e718:8"]]
+ 005412d4 ["INT_ADD", "register:40f0:8", ["const:5412d4:8", "const:4:8"]]
+ 005412d4 ["CALL", null, ["callee:0053e718:8"]]
- 0053f0a4 bytes 11f5ff97
+ 005412d4 bytes 11f5ff97
- 0053f0e0 ["INT_ADD", "register:40f0:8", ["const:53f0e0:8", "const:4:8"]]
- 0053f0e0 ["CALL", null, ["callee:0053e718:8"]]
+ 00541310 ["INT_ADD", "register:40f0:8", ["const:541310:8", "const:4:8"]]
+ 00541310 ["CALL", null, ["callee:0053e718:8"]]
- 0053f0e0 bytes 02f5ff97
+ 00541310 bytes 02f5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95e2c2486d1d00bad9cdf63bfdf54841"></a>

### [`0053f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f320.md) → [`00541550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541550.md) FUN_00541550

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053f360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f320.md#insn-0053f360)
- 新版 [`00541590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541550.md#insn-00541590)

~~~diff
- 0053f360 ["INT_ADD", "register:40f0:8", ["const:53f360:8", "const:4:8"]]
- 0053f360 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00541590 ["INT_ADD", "register:40f0:8", ["const:541590:8", "const:4:8"]]
+ 00541590 ["CALL", null, ["callee:00c5cb00:8"]]
- 0053f360 bytes a0671c94
+ 00541590 bytes 5c6d1c94
~~~


<a id="compare-f4025c4aae5d16bb7db77384c3eeabec"></a>

### [`0053f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md) → [`005415b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md) FUN_005415b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`005b6868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md) [`008a6444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a6/008a6444.md) [`008a7988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a7/008a7988.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00479a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479a20.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 4件 [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) [`005b8a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a94.md) [`008a8c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a8/008a8c24.md) [`008aa168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aa168.md) · 呼出先 8件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`0047bc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bc50.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md#insn-0053f41c) · [`0053f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md#insn-0053f450) · [`0053f4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md#insn-0053f4c4)
- 新版 [`0054164c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md#insn-0054164c) · [`00541680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md#insn-00541680) · [`005416f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md#insn-005416f4)

~~~diff
- 0053f41c ["INT_ADD", "register:40f0:8", ["const:53f41c:8", "const:4:8"]]
- 0053f41c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054164c ["INT_ADD", "register:40f0:8", ["const:54164c:8", "const:4:8"]]
+ 0054164c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053f41c bytes 71671c94
+ 0054164c bytes 2d6d1c94
- 0053f450 ["INT_ADD", "register:40f0:8", ["const:53f450:8", "const:4:8"]]
- 0053f450 ["CALL", null, ["callee:00c5d080:8"]]
+ 00541680 ["INT_ADD", "register:40f0:8", ["const:541680:8", "const:4:8"]]
+ 00541680 ["CALL", null, ["callee:00c5d080:8"]]
- 0053f450 bytes c4681c94
+ 00541680 bytes 806e1c94
- 0053f4c4 ["INT_ADD", "register:40f0:8", ["const:53f4c4:8", "const:4:8"]]
- 0053f4c4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005416f4 ["INT_ADD", "register:40f0:8", ["const:5416f4:8", "const:4:8"]]
+ 005416f4 ["CALL", null, ["callee:0043e0c0:8"]]
- 0053f4c4 bytes 73f2fb97
+ 005416f4 bytes 73f2fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cbb85d390c921e5da3734fc1b012a0a"></a>

### [`0053f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md) → [`005418d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md) FUN_005418d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0053f8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md) [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`0053fc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00541ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md) [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00541e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541e4c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md#insn-0053f740) · [`0053f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md#insn-0053f780) · [`0053f7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md#insn-0053f7fc)
- 新版 [`00541970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md#insn-00541970) · [`005419b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md#insn-005419b0) · [`00541a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md#insn-00541a2c)

~~~diff
- 0053f740 ["INT_ADD", "register:40f0:8", ["const:53f740:8", "const:4:8"]]
- 0053f740 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00541970 ["INT_ADD", "register:40f0:8", ["const:541970:8", "const:4:8"]]
+ 00541970 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053f740 bytes a0661c94
+ 00541970 bytes 5c6c1c94
- 0053f780 ["INT_ADD", "register:40f0:8", ["const:53f780:8", "const:4:8"]]
- 0053f780 ["CALL", null, ["callee:00541ae4:8"]]
+ 005419b0 ["INT_ADD", "register:40f0:8", ["const:5419b0:8", "const:4:8"]]
+ 005419b0 ["CALL", null, ["callee:00541ae4:8"]]
- 0053f780 bytes 4d000094
+ 005419b0 bytes 4d000094
- 0053f7fc ["INT_ADD", "register:40f0:8", ["const:53f7fc:8", "const:4:8"]]
- 0053f7fc ["CALL", null, ["callee:00541db0:8"]]
+ 00541a2c ["INT_ADD", "register:40f0:8", ["const:541a2c:8", "const:4:8"]]
+ 00541a2c ["CALL", null, ["callee:00541db0:8"]]
- 0053f7fc bytes e1000094
+ 00541a2c bytes e1000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ce26ec6ae2f66f5e6142a60e41c329d"></a>

### [`0053f8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md) → [`00541ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md) FUN_00541ae4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) [`0053f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md) [`0054eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053f9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f9d8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) [`005418d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md) [`0055112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00541c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541c08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053f910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md#insn-0053f910) · [`0053f930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md#insn-0053f930) · [`0053f96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md#insn-0053f96c)
- 新版 [`00541b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md#insn-00541b40) · [`00541b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md#insn-00541b60) · [`00541b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md#insn-00541b9c)

~~~diff
- 0053f910 ["INT_ADD", "register:40f0:8", ["const:53f910:8", "const:4:8"]]
- 0053f910 ["CALL", null, ["callee:00541c08:8"]]
+ 00541b40 ["INT_ADD", "register:40f0:8", ["const:541b40:8", "const:4:8"]]
+ 00541b40 ["CALL", null, ["callee:00541c08:8"]]
- 0053f910 bytes 32000094
+ 00541b40 bytes 32000094
- 0053f930 ["INT_ADD", "register:40f0:8", ["const:53f930:8", "const:4:8"]]
- 0053f930 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00541b60 ["INT_ADD", "register:40f0:8", ["const:541b60:8", "const:4:8"]]
+ 00541b60 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053f930 bytes 24661c94
+ 00541b60 bytes e06b1c94
- 0053f96c ["INT_ADD", "register:40f0:8", ["const:53f96c:8", "const:4:8"]]
- 0053f96c ["CALL", null, ["callee:0043e144:8"]]
+ 00541b9c ["INT_ADD", "register:40f0:8", ["const:541b9c:8", "const:4:8"]]
+ 00541b9c ["CALL", null, ["callee:0043e144:8"]]
- 0053f96c bytes 6af1fb97
+ 00541b9c bytes 6af1fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca0f9c9c99fb52b1893882f896b5f19a"></a>

### [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) → [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) FUN_00541db0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) [`00528714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md) [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) · 呼出先 2件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 12件 [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) [`0052a944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md) [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) [`0052e7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md) · 呼出先 2件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053fba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md#insn-0053fba0) · [`0053fbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md#insn-0053fbac)
- 新版 [`00541dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md#insn-00541dd0) · [`00541ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md#insn-00541ddc)

~~~diff
- 0053fba0 ["INT_ADD", "register:40f0:8", ["const:53fba0:8", "const:4:8"]]
- 0053fba0 ["CALL", null, ["local:b0:8"]]
+ 00541dd0 ["INT_ADD", "register:40f0:8", ["const:541dd0:8", "const:4:8"]]
+ 00541dd0 ["CALL", null, ["local:b0:8"]]
- 0053fba0 bytes f8ffff97
+ 00541dd0 bytes f8ffff97
- 0053fbac ["INT_ADD", "register:40f0:8", ["const:53fbac:8", "const:4:8"]]
- 0053fbac ["CALL", null, ["local:b0:8"]]
+ 00541ddc ["INT_ADD", "register:40f0:8", ["const:541ddc:8", "const:4:8"]]
+ 00541ddc ["CALL", null, ["local:b0:8"]]
- 0053fbac bytes f5ffff97
+ 00541ddc bytes f5ffff97
~~~


<a id="compare-b5cacfa26c1a5d773e37549a05c52e63"></a>

### [`0053fbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fbc4.md) → [`00541df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541df4.md) FUN_00541df4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053fbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fbc4.md#insn-0053fbec)
- 新版 [`00541e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541df4.md#insn-00541e1c)

~~~diff
- 0053fbec ["INT_ADD", "register:40f0:8", ["const:53fbec:8", "const:4:8"]]
- 0053fbec ["CALL", null, ["callee:00541db0:8"]]
+ 00541e1c ["INT_ADD", "register:40f0:8", ["const:541e1c:8", "const:4:8"]]
+ 00541e1c ["CALL", null, ["callee:00541db0:8"]]
- 0053fbec bytes e5ffff97
+ 00541e1c bytes e5ffff97
~~~


<a id="compare-b14333dd4e114c3b7a532943a3dab633"></a>

### [`0053fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc30.md) → [`00541e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541e60.md) FUN_00541e60

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053fc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc30.md#insn-0053fc68)
- 新版 [`00541e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541e60.md#insn-00541e98)

~~~diff
- 0053fc68 ["INT_ADD", "register:40f0:8", ["const:53fc68:8", "const:4:8"]]
- 0053fc68 ["CALL", null, ["callee:00541db0:8"]]
+ 00541e98 ["INT_ADD", "register:40f0:8", ["const:541e98:8", "const:4:8"]]
+ 00541e98 ["CALL", null, ["callee:00541db0:8"]]
- 0053fc68 bytes c6ffff97
+ 00541e98 bytes c6ffff97
~~~


<a id="compare-b186b19889973c52f0a64691a9009fb5"></a>

### [`0053fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md) → [`00541eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md) FUN_00541eb0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00532044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532044.md) · 呼出先 7件 [`0051b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b114.md) [`0053dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dad0.md) [`0053db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db68.md) [`0053db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`00534274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534274.md) · 呼出先 7件 [`0051d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d344.md) [`0053fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd00.md) [`0053fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd98.md) [`0053fdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fdac.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053fcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md#insn-0053fcf8) · [`0053fd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md#insn-0053fd1c) · [`0053fd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fc80.md#insn-0053fd68)
- 新版 [`00541f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md#insn-00541f28) · [`00541f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md#insn-00541f4c) · [`00541f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541eb0.md#insn-00541f98)

~~~diff
- 0053fcf8 ["INT_ADD", "register:40f0:8", ["const:53fcf8:8", "const:4:8"]]
- 0053fcf8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00541f28 ["INT_ADD", "register:40f0:8", ["const:541f28:8", "const:4:8"]]
+ 00541f28 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053fcf8 bytes 32651c94
+ 00541f28 bytes ee6a1c94
- 0053fd1c ["INT_ADD", "register:40f0:8", ["const:53fd1c:8", "const:4:8"]]
- 0053fd1c ["CALL", null, ["callee:0053fdac:8"]]
+ 00541f4c ["INT_ADD", "register:40f0:8", ["const:541f4c:8", "const:4:8"]]
+ 00541f4c ["CALL", null, ["callee:0053fdac:8"]]
- 0053fd1c bytes 98f7ff97
+ 00541f4c bytes 98f7ff97
- 0053fd68 ["INT_ADD", "register:40f0:8", ["const:53fd68:8", "const:4:8"]]
- 0053fd68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00541f98 ["INT_ADD", "register:40f0:8", ["const:541f98:8", "const:4:8"]]
+ 00541f98 ["CALL", null, ["callee:00c5cae0:8"]]
- 0053fd68 bytes 16651c94
+ 00541f98 bytes d26a1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e0363764546df01c106bddb7948ef47"></a>

### [`0053ff7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053ff7c.md) → [`005421ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005421ac.md) FUN_005421ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053fe48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fe48.md) · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00542078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542078.md) · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053ff7c.md#insn-0053ffd0) · [`0053ffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053ff7c.md#insn-0053ffdc)
- 新版 [`00542200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005421ac.md#insn-00542200) · [`0054220c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005421ac.md#insn-0054220c)

~~~diff
- 0053ffd0 ["INT_ADD", "register:40f0:8", ["const:53ffd0:8", "const:4:8"]]
- 0053ffd0 ["CALL", null, ["callee:0053d530:8"]]
+ 00542200 ["INT_ADD", "register:40f0:8", ["const:542200:8", "const:4:8"]]
+ 00542200 ["CALL", null, ["callee:0053d530:8"]]
- 0053ffd0 bytes ccecff97
+ 00542200 bytes ccecff97
- 0053ffdc ["INT_ADD", "register:40f0:8", ["const:53ffdc:8", "const:4:8"]]
- 0053ffdc ["CALL", null, ["callee:0046fa30:8"]]
+ 0054220c ["INT_ADD", "register:40f0:8", ["const:54220c:8", "const:4:8"]]
+ 0054220c ["CALL", null, ["callee:0046fa30:8"]]
- 0053ffdc bytes 09b6fc97
+ 0054220c bytes 09b6fc97
~~~


<a id="compare-a84d1a9998ed16beee8fb2ba29f9b320"></a>

### [`00540024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540024.md) → [`00542254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542254.md) FUN_00542254

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0054005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540024.md#insn-0054005c) · [`00540068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540024.md#insn-00540068)
- 新版 [`0054228c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542254.md#insn-0054228c) · [`00542298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542254.md#insn-00542298)

~~~diff
- 0054005c ["INT_ADD", "register:40f0:8", ["const:54005c:8", "const:4:8"]]
- 0054005c ["CALL", null, ["callee:0053d530:8"]]
+ 0054228c ["INT_ADD", "register:40f0:8", ["const:54228c:8", "const:4:8"]]
+ 0054228c ["CALL", null, ["callee:0053d530:8"]]
- 0054005c bytes a9ecff97
+ 0054228c bytes a9ecff97
- 00540068 ["INT_ADD", "register:40f0:8", ["const:540068:8", "const:4:8"]]
- 00540068 ["CALL", null, ["callee:0046fa30:8"]]
+ 00542298 ["INT_ADD", "register:40f0:8", ["const:542298:8", "const:4:8"]]
+ 00542298 ["CALL", null, ["callee:0046fa30:8"]]
- 00540068 bytes e6b5fc97
+ 00542298 bytes e6b5fc97
~~~


<a id="compare-650d463502a31471e5f61b2dbec2f025"></a>

### [`00540088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540088.md) → [`005422b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005422b8.md) FUN_005422b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005330f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330f0.md) [`00540310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540310.md) · 呼出先 6件 [`005401b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005401b8.md) [`00540274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540274.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00535320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535320.md) [`00542540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542540.md) · 呼出先 6件 [`005423e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005423e8.md) [`005424a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005424a4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005400d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540088.md#insn-005400d4) · [`00540114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540088.md#insn-00540114) · [`00540178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540088.md#insn-00540178)
- 新版 [`00542304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005422b8.md#insn-00542304) · [`00542344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005422b8.md#insn-00542344) · [`005423a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005422b8.md#insn-005423a8)

~~~diff
- 005400d4 ["INT_ADD", "register:40f0:8", ["const:5400d4:8", "const:4:8"]]
- 005400d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00542304 ["INT_ADD", "register:40f0:8", ["const:542304:8", "const:4:8"]]
+ 00542304 ["CALL", null, ["callee:00c5cae0:8"]]
- 005400d4 bytes 3b641c94
+ 00542304 bytes f7691c94
- 00540114 ["INT_ADD", "register:40f0:8", ["const:540114:8", "const:4:8"]]
- 00540114 ["CALL", null, ["callee:00c5d790:8"]]
+ 00542344 ["INT_ADD", "register:40f0:8", ["const:542344:8", "const:4:8"]]
+ 00542344 ["CALL", null, ["callee:00c5d790:8"]]
- 00540114 bytes 57671c94
+ 00542344 bytes 136d1c94
- 00540178 ["INT_ADD", "register:40f0:8", ["const:540178:8", "const:4:8"]]
- 00540178 ["CALL", null, ["callee:005424a4:8"]]
+ 005423a8 ["INT_ADD", "register:40f0:8", ["const:5423a8:8", "const:4:8"]]
+ 005423a8 ["CALL", null, ["callee:005424a4:8"]]
- 00540178 bytes 3f000094
+ 005423a8 bytes 3f000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68a451a77a8e2682abde9dcf3af1f85b"></a>

### [`00540a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md) → [`00542c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md) FUN_00542c74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0050f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md) [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) [`00511594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md) [`00531d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531d5c.md) [`005321cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005321cc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`0051198c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md) [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) [`005137c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md) [`00533f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533f8c.md) [`005343fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005343fc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00540aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md#insn-00540aa8)
- 新版 [`00542cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md#insn-00542cd8)

~~~diff
- 00540aa8 ["INT_ADD", "register:40f0:8", ["const:540aa8:8", "const:4:8"]]
- 00540aa8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00542cd8 ["INT_ADD", "register:40f0:8", ["const:542cd8:8", "const:4:8"]]
+ 00542cd8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00540aa8 bytes ce611c94
+ 00542cd8 bytes 8a671c94
~~~


<a id="compare-6b76adefdba6dfaf66a916c6563e78fa"></a>

### [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) → [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) FUN_00542cfc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 29件 [`004e79b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`00523368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523368.md) [`00524d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524d50.md) [`005324dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005324dc.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00479994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 29件 [`004e9be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9be4.md) [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) [`00525598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525598.md) [`00526f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f80.md) [`0053470c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053470c.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`0047bbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bbc4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00540b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md#insn-00540b28) · [`00540b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md#insn-00540b9c) · [`00540bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md#insn-00540bec)
- 新版 [`00542d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md#insn-00542d58) · [`00542dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md#insn-00542dcc) · [`00542e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md#insn-00542e1c)

~~~diff
- 00540b28 ["INT_ADD", "register:40f0:8", ["const:540b28:8", "const:4:8"]]
- 00540b28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00542d58 ["INT_ADD", "register:40f0:8", ["const:542d58:8", "const:4:8"]]
+ 00542d58 ["CALL", null, ["callee:00c5cae0:8"]]
- 00540b28 bytes a6611c94
+ 00542d58 bytes 62671c94
- 00540b9c ["INT_ADD", "register:40f0:8", ["const:540b9c:8", "const:4:8"]]
- 00540b9c ["CALL", null, ["callee:0043e0c0:8"]]
+ 00542dcc ["INT_ADD", "register:40f0:8", ["const:542dcc:8", "const:4:8"]]
+ 00542dcc ["CALL", null, ["callee:0043e0c0:8"]]
- 00540b9c bytes bdecfb97
+ 00542dcc bytes bdecfb97
- 00540bec ["INT_ADD", "register:40f0:8", ["const:540bec:8", "const:4:8"]]
- 00540bec ["CALL", null, ["callee:004434fc:8"]]
+ 00542e1c ["INT_ADD", "register:40f0:8", ["const:542e1c:8", "const:4:8"]]
+ 00542e1c ["CALL", null, ["callee:004434fc:8"]]
- 00540bec bytes b801fc97
+ 00542e1c bytes b801fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfce604d46f209fbfd9ca9355e23bd0e"></a>

### [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) → [`00542e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md) FUN_00542e70

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) [`00b6bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6b/00b6bb50.md) · 呼出先 2件 [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) [`0052b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md) [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) [`00542e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md) [`00b6f48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b6f/00b6f48c.md) · 呼出先 2件 [`00542e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00540c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md#insn-00540c5c) · [`00540c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md#insn-00540c68) · [`00540c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md#insn-00540c78)
- 新版 [`00542e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md#insn-00542e8c) · [`00542e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md#insn-00542e98) · [`00542ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md#insn-00542ea8)

~~~diff
- 00540c5c ["INT_ADD", "register:40f0:8", ["const:540c5c:8", "const:4:8"]]
- 00540c5c ["CALL", null, ["local:b0:8"]]
+ 00542e8c ["INT_ADD", "register:40f0:8", ["const:542e8c:8", "const:4:8"]]
+ 00542e8c ["CALL", null, ["local:b0:8"]]
- 00540c5c bytes f9ffff97
+ 00542e8c bytes f9ffff97
- 00540c68 ["INT_ADD", "register:40f0:8", ["const:540c68:8", "const:4:8"]]
- 00540c68 ["CALL", null, ["local:b0:8"]]
+ 00542e98 ["INT_ADD", "register:40f0:8", ["const:542e98:8", "const:4:8"]]
+ 00542e98 ["CALL", null, ["local:b0:8"]]
- 00540c68 bytes f6ffff97
+ 00542e98 bytes f6ffff97
- 00540c78 ["INT_ADD", "register:40f0:8", ["const:540c78:8", "const:4:8"]]
- 00540c78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00542ea8 ["INT_ADD", "register:40f0:8", ["const:542ea8:8", "const:4:8"]]
+ 00542ea8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00540c78 bytes 5a611c94
+ 00542ea8 bytes 16671c94
~~~


<a id="compare-cef088372d479bf1d48578ea9aa1b50a"></a>

### [`00540fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540fd4.md) → [`00543204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543204.md) FUN_00543204

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004adae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004adae4.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004afd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004afd14.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00541018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540fd4.md#insn-00541018) · [`00541050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540fd4.md#insn-00541050) · [`00541098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540fd4.md#insn-00541098)
- 新版 [`00543248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543204.md#insn-00543248) · [`00543280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543204.md#insn-00543280) · [`005432c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543204.md#insn-005432c8)

~~~diff
- 00541018 ["INT_ADD", "register:40f0:8", ["const:541018:8", "const:4:8"]]
- 00541018 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00543248 ["INT_ADD", "register:40f0:8", ["const:543248:8", "const:4:8"]]
+ 00543248 ["CALL", null, ["callee:00c5cb00:8"]]
- 00541018 bytes 72601c94
+ 00543248 bytes 2e661c94
- 00541050 ["INT_ADD", "register:40f0:8", ["const:541050:8", "const:4:8"]]
- 00541050 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00543280 ["INT_ADD", "register:40f0:8", ["const:543280:8", "const:4:8"]]
+ 00543280 ["CALL", null, ["callee:00c5cae0:8"]]
- 00541050 bytes 5c601c94
+ 00543280 bytes 18661c94
- 00541098 ["INT_ADD", "register:40f0:8", ["const:541098:8", "const:4:8"]]
- 00541098 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005432c8 ["INT_ADD", "register:40f0:8", ["const:5432c8:8", "const:4:8"]]
+ 005432c8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00541098 bytes 76601c94
+ 005432c8 bytes 32661c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fcb338e2883c0b2479f215cc2c22591"></a>

### [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) → [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) FUN_0054331c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 34件 [`004ae0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004ae0d4.md) [`004bc5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md) [`004cc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md) [`004cdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md) [`004cea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 34件 [`004b0304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b0/004b0304.md) [`004be818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md) [`004ce5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md) [`004cfe48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md) [`004d0c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00541190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md#insn-00541190) · [`005411d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md#insn-005411d8) · [`00541200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md#insn-00541200)
- 新版 [`005433c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md#insn-005433c0) · [`00543408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md#insn-00543408) · [`00543430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md#insn-00543430)

~~~diff
- 00541190 ["INT_ADD", "register:40f0:8", ["const:541190:8", "const:4:8"]]
- 00541190 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005433c0 ["INT_ADD", "register:40f0:8", ["const:5433c0:8", "const:4:8"]]
+ 005433c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00541190 bytes 0c601c94
+ 005433c0 bytes c8651c94
- 005411d8 ["INT_ADD", "register:40f0:8", ["const:5411d8:8", "const:4:8"]]
- 005411d8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00543408 ["INT_ADD", "register:40f0:8", ["const:543408:8", "const:4:8"]]
+ 00543408 ["CALL", null, ["callee:0043e0c0:8"]]
- 005411d8 bytes 2eebfb97
+ 00543408 bytes 2eebfb97
- 00541200 ["INT_ADD", "register:40f0:8", ["const:541200:8", "const:4:8"]]
- 00541200 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00543430 ["INT_ADD", "register:40f0:8", ["const:543430:8", "const:4:8"]]
+ 00543430 ["CALL", null, ["callee:00c5cc50:8"]]
- 00541200 bytes 4c601c94
+ 00543430 bytes 08661c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a93c63955d3754da49614adf6714b242"></a>

### [`005413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005413fc.md) → [`0054362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054362c.md) FUN_0054362c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004b1ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b1ec4.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004b40f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b40f4.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00541440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005413fc.md#insn-00541440) · [`00541478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005413fc.md#insn-00541478) · [`005414c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005413fc.md#insn-005414c0)
- 新版 [`00543670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054362c.md#insn-00543670) · [`005436a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054362c.md#insn-005436a8) · [`005436f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054362c.md#insn-005436f0)

~~~diff
- 00541440 ["INT_ADD", "register:40f0:8", ["const:541440:8", "const:4:8"]]
- 00541440 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00543670 ["INT_ADD", "register:40f0:8", ["const:543670:8", "const:4:8"]]
+ 00543670 ["CALL", null, ["callee:00c5cb00:8"]]
- 00541440 bytes 685f1c94
+ 00543670 bytes 24651c94
- 00541478 ["INT_ADD", "register:40f0:8", ["const:541478:8", "const:4:8"]]
- 00541478 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005436a8 ["INT_ADD", "register:40f0:8", ["const:5436a8:8", "const:4:8"]]
+ 005436a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00541478 bytes 525f1c94
+ 005436a8 bytes 0e651c94
- 005414c0 ["INT_ADD", "register:40f0:8", ["const:5414c0:8", "const:4:8"]]
- 005414c0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005436f0 ["INT_ADD", "register:40f0:8", ["const:5436f0:8", "const:4:8"]]
+ 005436f0 ["CALL", null, ["callee:00c5cb90:8"]]
- 005414c0 bytes 6c5f1c94
+ 005436f0 bytes 28651c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27f18f1c89dcb6d24db5b9edf60c1f25"></a>

### [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) → [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) FUN_00543850

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004b225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b225c.md) [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) · 呼出先 9件 [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) [`00541c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541c34.md) [`00541e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541e98.md) [`005421cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005421cc.md) [`005424fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md)
- 新版 呼出元 2件 [`004b448c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b448c.md) [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) · 呼出先 9件 [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) [`00543e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543e64.md) [`005440c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005440c8.md) [`005443fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005443fc.md) [`0054472c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005416e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md#insn-005416e0) · [`00541708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md#insn-00541708) · [`0054171c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md#insn-0054171c)
- 新版 [`00543910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md#insn-00543910) · [`00543938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md#insn-00543938) · [`0054394c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md#insn-0054394c)

~~~diff
- 005416e0 ["INT_ADD", "register:40f0:8", ["const:5416e0:8", "const:4:8"]]
- 005416e0 ["CALL", null, ["callee:00543e64:8"]]
+ 00543910 ["INT_ADD", "register:40f0:8", ["const:543910:8", "const:4:8"]]
+ 00543910 ["CALL", null, ["callee:00543e64:8"]]
- 005416e0 bytes 55010094
+ 00543910 bytes 55010094
- 00541708 ["INT_ADD", "register:40f0:8", ["const:541708:8", "const:4:8"]]
- 00541708 ["CALL", null, ["callee:00543e64:8"]]
+ 00543938 ["INT_ADD", "register:40f0:8", ["const:543938:8", "const:4:8"]]
+ 00543938 ["CALL", null, ["callee:00543e64:8"]]
- 00541708 bytes 4b010094
+ 00543938 bytes 4b010094
- 0054171c ["INT_ADD", "register:40f0:8", ["const:54171c:8", "const:4:8"]]
- 0054171c ["CALL", null, ["callee:00543e64:8"]]
+ 0054394c ["INT_ADD", "register:40f0:8", ["const:54394c:8", "const:4:8"]]
+ 0054394c ["CALL", null, ["callee:00543e64:8"]]
- 0054171c bytes 46010094
+ 0054394c bytes 46010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d403b0f81889bc181e96e14e4b434045"></a>

### [`005424fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md) → [`0054472c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md) FUN_0054472c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) · 呼出先 3件 [`00541c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541c34.md) [`00542784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542784.md) [`00542918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542918.md)
- 新版 呼出元 1件 [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) · 呼出先 3件 [`00543e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543e64.md) [`005449b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005449b4.md) [`00544b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/00544b48.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00542560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md#insn-00542560) · [`005425d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md#insn-005425d0) · [`005425f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md#insn-005425f4)
- 新版 [`00544790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md#insn-00544790) · [`00544800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md#insn-00544800) · [`00544824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md#insn-00544824)

~~~diff
- 00542560 ["INT_ADD", "register:40f0:8", ["const:542560:8", "const:4:8"]]
- 00542560 ["CALL", null, ["callee:00544b48:8"]]
+ 00544790 ["INT_ADD", "register:40f0:8", ["const:544790:8", "const:4:8"]]
+ 00544790 ["CALL", null, ["callee:00544b48:8"]]
- 00542560 bytes ee000094
+ 00544790 bytes ee000094
- 005425d0 ["INT_ADD", "register:40f0:8", ["const:5425d0:8", "const:4:8"]]
- 005425d0 ["CALL", null, ["callee:00543e64:8"]]
+ 00544800 ["INT_ADD", "register:40f0:8", ["const:544800:8", "const:4:8"]]
+ 00544800 ["CALL", null, ["callee:00543e64:8"]]
- 005425d0 bytes 99fdff97
+ 00544800 bytes 99fdff97
- 005425f4 ["INT_ADD", "register:40f0:8", ["const:5425f4:8", "const:4:8"]]
- 005425f4 ["CALL", null, ["callee:00543e64:8"]]
+ 00544824 ["INT_ADD", "register:40f0:8", ["const:544824:8", "const:4:8"]]
+ 00544824 ["CALL", null, ["callee:00543e64:8"]]
- 005425f4 bytes 90fdff97
+ 00544824 bytes 90fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-422a8e4f0b9623f3ac02bc4d48772f6a"></a>

### [`00542784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542784.md) → [`005449b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005449b4.md) FUN_005449b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) [`005424fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md) [`00542918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542918.md) · 呼出先 1件 [`00541c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541c34.md)
- 新版 呼出元 3件 [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) [`0054472c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md) [`00544b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/00544b48.md) · 呼出先 1件 [`00543e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543e64.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005427a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542784.md#insn-005427a8)
- 新版 [`005449d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005449b4.md#insn-005449d8)

~~~diff
- 005427a8 ["INT_ADD", "register:40f0:8", ["const:5427a8:8", "const:4:8"]]
- 005427a8 ["CALL", null, ["callee:00543e64:8"]]
+ 005449d8 ["INT_ADD", "register:40f0:8", ["const:5449d8:8", "const:4:8"]]
+ 005449d8 ["CALL", null, ["callee:00543e64:8"]]
- 005427a8 bytes 23fdff97
+ 005449d8 bytes 23fdff97
~~~


<a id="compare-c16c141e0e9140ef5291c7b1a21851c2"></a>

### [`00542918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542918.md) → [`00544b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/00544b48.md) FUN_00544b48

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00541620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541620.md) [`005424fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/005424fc.md) · 呼出先 1件 [`00542784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542784.md)
- 新版 呼出元 2件 [`00543850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543850.md) [`0054472c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/0054472c.md) · 呼出先 1件 [`005449b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/005449b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00542944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00542/00542918.md#insn-00542944)
- 新版 [`00544b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00544/00544b48.md#insn-00544b74)

~~~diff
- 00542944 ["INT_ADD", "register:40f0:8", ["const:542944:8", "const:4:8"]]
- 00542944 ["CALL", null, ["callee:005449b4:8"]]
+ 00544b74 ["INT_ADD", "register:40f0:8", ["const:544b74:8", "const:4:8"]]
+ 00544b74 ["CALL", null, ["callee:005449b4:8"]]
- 00542944 bytes 90ffff97
+ 00544b74 bytes 90ffff97
~~~


<a id="compare-2035815ea308bb1cf59d8ea68500a4d6"></a>

### [`005432f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005432f8.md) → [`00545528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545528.md) FUN_00545528

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004a5748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5748.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`005434ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005434ac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004a7978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7978.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`005456dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005456dc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00543398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005432f8.md#insn-00543398) · [`00543460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005432f8.md#insn-00543460) · [`00543484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005432f8.md#insn-00543484)
- 新版 [`005455c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545528.md#insn-005455c8) · [`00545690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545528.md#insn-00545690) · [`005456b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545528.md#insn-005456b4)

~~~diff
- 00543398 ["INT_ADD", "register:40f0:8", ["const:543398:8", "const:4:8"]]
- 00543398 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005455c8 ["INT_ADD", "register:40f0:8", ["const:5455c8:8", "const:4:8"]]
+ 005455c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00543398 bytes 8a571c94
+ 005455c8 bytes 465d1c94
- 00543460 ["INT_ADD", "register:40f0:8", ["const:543460:8", "const:4:8"]]
- 00543460 ["CALL", null, ["callee:00538120:8"]]
+ 00545690 ["INT_ADD", "register:40f0:8", ["const:545690:8", "const:4:8"]]
+ 00545690 ["CALL", null, ["callee:00538120:8"]]
- 00543460 bytes a4caff97
+ 00545690 bytes a4caff97
- 00543484 ["INT_ADD", "register:40f0:8", ["const:543484:8", "const:4:8"]]
- 00543484 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005456b4 ["INT_ADD", "register:40f0:8", ["const:5456b4:8", "const:4:8"]]
+ 005456b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00543484 bytes 57571c94
+ 005456b4 bytes 135d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97cba997e7e681ac8be2f73e5ed41b1d"></a>

### [`005434c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005434c0.md) → [`005456f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005456f0.md) FUN_005456f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004b4254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4254.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0054371c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/0054371c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004b6484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6484.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054594c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/0054594c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00543544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005434c0.md#insn-00543544) · [`00543594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005434c0.md#insn-00543594) · [`0054360c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005434c0.md#insn-0054360c)
- 新版 [`00545774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005456f0.md#insn-00545774) · [`005457c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005456f0.md#insn-005457c4) · [`0054583c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005456f0.md#insn-0054583c)

~~~diff
- 00543544 ["INT_ADD", "register:40f0:8", ["const:543544:8", "const:4:8"]]
- 00543544 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00545774 ["INT_ADD", "register:40f0:8", ["const:545774:8", "const:4:8"]]
+ 00545774 ["CALL", null, ["callee:00c5cae0:8"]]
- 00543544 bytes 1f571c94
+ 00545774 bytes db5c1c94
- 00543594 ["INT_ADD", "register:40f0:8", ["const:543594:8", "const:4:8"]]
- 00543594 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005457c4 ["INT_ADD", "register:40f0:8", ["const:5457c4:8", "const:4:8"]]
+ 005457c4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00543594 bytes 3fe2fb97
+ 005457c4 bytes 3fe2fb97
- 0054360c ["INT_ADD", "register:40f0:8", ["const:54360c:8", "const:4:8"]]
- 0054360c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054583c ["INT_ADD", "register:40f0:8", ["const:54583c:8", "const:4:8"]]
+ 0054583c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054360c bytes f5561c94
+ 0054583c bytes b15c1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e96c5729ab0c1fd396811e6481c30d0e"></a>

### [`005436b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005436b4.md) → [`005458e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005458e4.md) FUN_005458e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00543704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/005436b4.md#insn-00543704)
- 新版 [`00545934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/005458e4.md#insn-00545934)

~~~diff
- 00543704 ["INT_ADD", "register:40f0:8", ["const:543704:8", "const:4:8"]]
- 00543704 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00545934 ["INT_ADD", "register:40f0:8", ["const:545934:8", "const:4:8"]]
+ 00545934 ["CALL", null, ["callee:00c5cb00:8"]]
- 00543704 bytes b7561c94
+ 00545934 bytes 735c1c94
~~~


<a id="compare-69fad0f7b9e7e63f82ce672532db7a89"></a>

### [`00543898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543898.md) → [`00545ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545ac8.md) FUN_00545ac8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004b88b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b88b0.md) [`004fe798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md) · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)
- 新版 呼出元 2件 [`004baae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baae0.md) [`005009c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md) · 呼出先 4件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md) [`00c5ea20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005438d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543898.md#insn-005438d4) · [`00543934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543898.md#insn-00543934) · [`00543954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543898.md#insn-00543954)
- 新版 [`00545b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545ac8.md#insn-00545b04) · [`00545b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545ac8.md#insn-00545b64) · [`00545b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545ac8.md#insn-00545b84)

~~~diff
- 005438d4 ["INT_ADD", "register:40f0:8", ["const:5438d4:8", "const:4:8"]]
- 005438d4 ["CALL", null, ["callee:00c5ea20:8"]]
+ 00545b04 ["INT_ADD", "register:40f0:8", ["const:545b04:8", "const:4:8"]]
+ 00545b04 ["CALL", null, ["callee:00c5ea20:8"]]
- 005438d4 bytes 0b5e1c94
+ 00545b04 bytes c7631c94
- 00543934 ["COPY", "register:0:8", ["register:4040:8"]]
- 00543934 ["INT_ADD", "register:40f0:8", ["const:543934:8", "const:4:8"]]
- 00543934 ["CALLIND", null, ["register:0:8"]]
+ 00545b64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00545b64 ["INT_ADD", "register:40f0:8", ["const:545b64:8", "const:4:8"]]
+ 00545b64 ["CALLIND", null, ["register:0:8"]]
- 00543934 bytes 00013fd6
+ 00545b64 bytes 00013fd6
- 00543954 ["INT_ADD", "register:40f0:8", ["const:543954:8", "const:4:8"]]
- 00543954 ["CALL", null, ["callee:00c5d250:8"]]
+ 00545b84 ["INT_ADD", "register:40f0:8", ["const:545b84:8", "const:4:8"]]
+ 00545b84 ["CALL", null, ["callee:00c5d250:8"]]
- 00543954 bytes f7571c94
+ 00545b84 bytes b35d1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e29b889fb92a7d91f1826aa87c28481e"></a>

### [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) → [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) FUN_005461fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 20件 [`004c4288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md) [`004c43d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md) [`004c4570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md) [`004c4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md) [`004c4a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005440f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005440f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 20件 [`004c64b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c64b8.md) [`004c6608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md) [`004c67a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c67a0.md) [`004c6a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md) [`004c6c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c94.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00546328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546328.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md#insn-00544044) · [`00544068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md#insn-00544068) · [`00544094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md#insn-00544094)
- 新版 [`00546274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md#insn-00546274) · [`00546298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md#insn-00546298) · [`005462c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md#insn-005462c4)

~~~diff
- 00544044 ["INT_ADD", "register:40f0:8", ["const:544044:8", "const:4:8"]]
- 00544044 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00546274 ["INT_ADD", "register:40f0:8", ["const:546274:8", "const:4:8"]]
+ 00546274 ["CALL", null, ["callee:00c5cae0:8"]]
- 00544044 bytes 5f541c94
+ 00546274 bytes 1b5a1c94
- 00544068 ["INT_ADD", "register:40f0:8", ["const:544068:8", "const:4:8"]]
- 00544068 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00546298 ["INT_ADD", "register:40f0:8", ["const:546298:8", "const:4:8"]]
+ 00546298 ["CALL", null, ["callee:00c5cce0:8"]]
- 00544068 bytes d6541c94
+ 00546298 bytes 925a1c94
- 00544094 ["INT_ADD", "register:40f0:8", ["const:544094:8", "const:4:8"]]
- 00544094 ["CALL", null, ["callee:00c5cce0:8"]]
+ 005462c4 ["INT_ADD", "register:40f0:8", ["const:5462c4:8", "const:4:8"]]
+ 005462c4 ["CALL", null, ["callee:00c5cce0:8"]]
- 00544094 bytes cb541c94
+ 005462c4 bytes 875a1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56a0456d605fb21428c02d55043da56e"></a>

### [`0054410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md) → [`0054633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md) FUN_0054633c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004c56f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md) [`004c5850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md) [`004c6e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6e7c.md) [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 5件 [`005440f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005440f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 4件 [`004c7928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7928.md) [`004c7a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7a80.md) [`004c90ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c90ac.md) [`004ccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004ccf10.md) · 呼出先 5件 [`00546328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546328.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md#insn-00544150) · [`00544198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md#insn-00544198) · [`005441c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md#insn-005441c0)
- 新版 [`00546380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md#insn-00546380) · [`005463c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md#insn-005463c8) · [`005463f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md#insn-005463f0)

~~~diff
- 00544150 ["INT_ADD", "register:40f0:8", ["const:544150:8", "const:4:8"]]
- 00544150 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546380 ["INT_ADD", "register:40f0:8", ["const:546380:8", "const:4:8"]]
+ 00546380 ["CALL", null, ["callee:00c5cb00:8"]]
- 00544150 bytes 24541c94
+ 00546380 bytes e0591c94
- 00544198 ["INT_ADD", "register:40f0:8", ["const:544198:8", "const:4:8"]]
- 00544198 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005463c8 ["INT_ADD", "register:40f0:8", ["const:5463c8:8", "const:4:8"]]
+ 005463c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00544198 bytes 0a541c94
+ 005463c8 bytes c6591c94
- 005441c0 ["INT_ADD", "register:40f0:8", ["const:5441c0:8", "const:4:8"]]
- 005441c0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005463f0 ["INT_ADD", "register:40f0:8", ["const:5463f0:8", "const:4:8"]]
+ 005463f0 ["CALL", null, ["callee:00c5cc50:8"]]
- 005441c0 bytes 5c541c94
+ 005463f0 bytes 185a1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2cb13a0a24b7203d70bf6fe949b4f5a"></a>

### [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) → [`0054646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md) FUN_0054646c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c7e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005446fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005446fc.md) [`00544884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544884.md) [`00544a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544a10.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004ca068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca068.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0054692c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054692c.md) [`00546ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546ab4.md) [`00546c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546c40.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005442d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md#insn-005442d4) · [`00544318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md#insn-00544318) · [`00544328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md#insn-00544328)
- 新版 [`00546504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md#insn-00546504) · [`00546548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md#insn-00546548) · [`00546558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md#insn-00546558)

~~~diff
- 005442d4 ["INT_ADD", "register:40f0:8", ["const:5442d4:8", "const:4:8"]]
- 005442d4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00546504 ["INT_ADD", "register:40f0:8", ["const:546504:8", "const:4:8"]]
+ 00546504 ["CALL", null, ["callee:00c5cb90:8"]]
- 005442d4 bytes e7531c94
+ 00546504 bytes a3591c94
- 00544318 ["INT_ADD", "register:40f0:8", ["const:544318:8", "const:4:8"]]
- 00544318 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00546548 ["INT_ADD", "register:40f0:8", ["const:546548:8", "const:4:8"]]
+ 00546548 ["CALL", null, ["callee:00c5cae0:8"]]
- 00544318 bytes aa531c94
+ 00546548 bytes 66591c94
- 00544328 ["INT_ADD", "register:40f0:8", ["const:544328:8", "const:4:8"]]
- 00544328 ["CALL", null, ["callee:0054692c:8"]]
+ 00546558 ["INT_ADD", "register:40f0:8", ["const:546558:8", "const:4:8"]]
+ 00546558 ["CALL", null, ["callee:0054692c:8"]]
- 00544328 bytes f5000094
+ 00546558 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b41e6619c1871bd81419dd39b1409a2"></a>

### [`005446fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005446fc.md) → [`0054692c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054692c.md) FUN_0054692c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0054646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005446fc.md#insn-00544764) · [`0054479c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005446fc.md#insn-0054479c) · [`0054484c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/005446fc.md#insn-0054484c)
- 新版 [`00546994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054692c.md#insn-00546994) · [`005469cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054692c.md#insn-005469cc) · [`00546a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054692c.md#insn-00546a7c)

~~~diff
- 00544764 ["INT_ADD", "register:40f0:8", ["const:544764:8", "const:4:8"]]
- 00544764 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00546994 ["INT_ADD", "register:40f0:8", ["const:546994:8", "const:4:8"]]
+ 00546994 ["CALL", null, ["callee:00c5cb90:8"]]
- 00544764 bytes c3521c94
+ 00546994 bytes 7f581c94
- 0054479c ["INT_ADD", "register:40f0:8", ["const:54479c:8", "const:4:8"]]
- 0054479c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005469cc ["INT_ADD", "register:40f0:8", ["const:5469cc:8", "const:4:8"]]
+ 005469cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0054479c bytes 89521c94
+ 005469cc bytes 45581c94
- 0054484c ["INT_ADD", "register:40f0:8", ["const:54484c:8", "const:4:8"]]
- 0054484c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546a7c ["INT_ADD", "register:40f0:8", ["const:546a7c:8", "const:4:8"]]
+ 00546a7c ["CALL", null, ["callee:00c5cb00:8"]]
- 0054484c bytes 65521c94
+ 00546a7c bytes 21581c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c08588968d2b3a71d664828a80cc1da5"></a>

### [`00544884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544884.md) → [`00546ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546ab4.md) FUN_00546ab4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0054646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005448f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544884.md#insn-005448f4) · [`0054492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544884.md#insn-0054492c) · [`005449dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544884.md#insn-005449dc)
- 新版 [`00546b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546ab4.md#insn-00546b24) · [`00546b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546ab4.md#insn-00546b5c) · [`00546c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546ab4.md#insn-00546c0c)

~~~diff
- 005448f4 ["INT_ADD", "register:40f0:8", ["const:5448f4:8", "const:4:8"]]
- 005448f4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00546b24 ["INT_ADD", "register:40f0:8", ["const:546b24:8", "const:4:8"]]
+ 00546b24 ["CALL", null, ["callee:00c5cb90:8"]]
- 005448f4 bytes 5f521c94
+ 00546b24 bytes 1b581c94
- 0054492c ["INT_ADD", "register:40f0:8", ["const:54492c:8", "const:4:8"]]
- 0054492c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00546b5c ["INT_ADD", "register:40f0:8", ["const:546b5c:8", "const:4:8"]]
+ 00546b5c ["CALL", null, ["callee:00c5cae0:8"]]
- 0054492c bytes 25521c94
+ 00546b5c bytes e1571c94
- 005449dc ["INT_ADD", "register:40f0:8", ["const:5449dc:8", "const:4:8"]]
- 005449dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546c0c ["INT_ADD", "register:40f0:8", ["const:546c0c:8", "const:4:8"]]
+ 00546c0c ["CALL", null, ["callee:00c5cb00:8"]]
- 005449dc bytes 01521c94
+ 00546c0c bytes bd571c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea38adf35063cd4c27f5c1ccafcc7230"></a>

### [`00544a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544a10.md) → [`00546c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546c40.md) FUN_00546c40

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0054646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544a10.md#insn-00544a80) · [`00544ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544a10.md#insn-00544ab8) · [`00544b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544a10.md#insn-00544b68)
- 新版 [`00546cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546c40.md#insn-00546cb0) · [`00546ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546c40.md#insn-00546ce8) · [`00546d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546c40.md#insn-00546d98)

~~~diff
- 00544a80 ["INT_ADD", "register:40f0:8", ["const:544a80:8", "const:4:8"]]
- 00544a80 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00546cb0 ["INT_ADD", "register:40f0:8", ["const:546cb0:8", "const:4:8"]]
+ 00546cb0 ["CALL", null, ["callee:00c5cb90:8"]]
- 00544a80 bytes fc511c94
+ 00546cb0 bytes b8571c94
- 00544ab8 ["INT_ADD", "register:40f0:8", ["const:544ab8:8", "const:4:8"]]
- 00544ab8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00546ce8 ["INT_ADD", "register:40f0:8", ["const:546ce8:8", "const:4:8"]]
+ 00546ce8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00544ab8 bytes c2511c94
+ 00546ce8 bytes 7e571c94
- 00544b68 ["INT_ADD", "register:40f0:8", ["const:544b68:8", "const:4:8"]]
- 00544b68 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546d98 ["INT_ADD", "register:40f0:8", ["const:546d98:8", "const:4:8"]]
+ 00546d98 ["CALL", null, ["callee:00c5cb00:8"]]
- 00544b68 bytes 9e511c94
+ 00546d98 bytes 5a571c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-864045cba6d88a936841e4c724be4843"></a>

### [`00544b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md) → [`00546dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md) FUN_00546dcc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004c8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8480.md) [`004c84bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md) · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`004ca6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6b0.md) [`004ca6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6ec.md) · 呼出先 2件 [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md#insn-00544c20) · [`00544c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md#insn-00544c28) · [`00544c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md#insn-00544c70)
- 新版 [`00546e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md#insn-00546e50) · [`00546e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md#insn-00546e58) · [`00546ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md#insn-00546ea0)

~~~diff
- 00544c20 ["INT_ADD", "register:40f0:8", ["const:544c20:8", "const:4:8"]]
- 00544c20 ["CALL", null, ["callee:00532d6c:8"]]
+ 00546e50 ["INT_ADD", "register:40f0:8", ["const:546e50:8", "const:4:8"]]
+ 00546e50 ["CALL", null, ["callee:00532d6c:8"]]
- 00544c20 bytes c7afff97
+ 00546e50 bytes c7afff97
- 00544c28 ["INT_ADD", "register:40f0:8", ["const:544c28:8", "const:4:8"]]
- 00544c28 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546e58 ["INT_ADD", "register:40f0:8", ["const:546e58:8", "const:4:8"]]
+ 00546e58 ["CALL", null, ["callee:00c5cb00:8"]]
- 00544c28 bytes 6e511c94
+ 00546e58 bytes 2a571c94
- 00544c70 ["INT_ADD", "register:40f0:8", ["const:544c70:8", "const:4:8"]]
- 00544c70 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00546ea0 ["INT_ADD", "register:40f0:8", ["const:546ea0:8", "const:4:8"]]
+ 00546ea0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00544c70 bytes 5c511c94
+ 00546ea0 bytes 18571c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7443f0b82cc4ac2bceb828ae00f743f4"></a>

### [`00544d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d34.md) → [`00546f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f64.md) FUN_00546f64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cb574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb574.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 1件 [`004cd7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd7a4.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d34.md#insn-00544d5c) · [`00544d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d34.md#insn-00544d6c) · [`00544d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d34.md#insn-00544d8c)
- 新版 [`00546f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f64.md#insn-00546f8c) · [`00546f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f64.md#insn-00546f9c) · [`00546fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f64.md#insn-00546fbc)

~~~diff
- 00544d5c ["INT_ADD", "register:40f0:8", ["const:544d5c:8", "const:4:8"]]
- 00544d5c ["CALL", null, ["callee:00c5cd80:8"]]
+ 00546f8c ["INT_ADD", "register:40f0:8", ["const:546f8c:8", "const:4:8"]]
+ 00546f8c ["CALL", null, ["callee:00c5cd80:8"]]
- 00544d5c bytes c1511c94
+ 00546f8c bytes 7d571c94
- 00544d6c ["INT_ADD", "register:40f0:8", ["const:544d6c:8", "const:4:8"]]
- 00544d6c ["CALL", null, ["callee:00c5cd90:8"]]
+ 00546f9c ["INT_ADD", "register:40f0:8", ["const:546f9c:8", "const:4:8"]]
+ 00546f9c ["CALL", null, ["callee:00c5cd90:8"]]
- 00544d6c bytes c1511c94
+ 00546f9c bytes 7d571c94
- 00544d8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00544d8c ["INT_ADD", "register:40f0:8", ["const:544d8c:8", "const:4:8"]]
- 00544d8c ["CALLIND", null, ["register:0:8"]]
+ 00546fbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00546fbc ["INT_ADD", "register:40f0:8", ["const:546fbc:8", "const:4:8"]]
+ 00546fbc ["CALLIND", null, ["register:0:8"]]
- 00544d8c bytes 00013fd6
+ 00546fbc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3619609be7074a94e20bc7aac3c6ebeb"></a>

### [`00544e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e04.md) → [`00547034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547034.md) FUN_00547034

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e04.md#insn-00544e2c) · [`00544e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e04.md#insn-00544e34)
- 新版 [`0054705c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547034.md#insn-0054705c) · [`00547064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547034.md#insn-00547064)

~~~diff
- 00544e2c ["INT_ADD", "register:40f0:8", ["const:544e2c:8", "const:4:8"]]
- 00544e2c ["CALL", null, ["callee:00c5cda0:8"]]
+ 0054705c ["INT_ADD", "register:40f0:8", ["const:54705c:8", "const:4:8"]]
+ 0054705c ["CALL", null, ["callee:00c5cda0:8"]]
- 00544e2c bytes 95511c94
+ 0054705c bytes 51571c94
- 00544e34 ["INT_ADD", "register:40f0:8", ["const:544e34:8", "const:4:8"]]
- 00544e34 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547064 ["INT_ADD", "register:40f0:8", ["const:547064:8", "const:4:8"]]
+ 00547064 ["CALL", null, ["callee:00c5cb00:8"]]
- 00544e34 bytes eb501c94
+ 00547064 bytes a7561c94
~~~


<a id="compare-5d4a2603aa561240f83c77f764782be6"></a>

### [`00544e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e54.md) → [`00547084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547084.md) FUN_00547084

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c594b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e54.md#insn-00544e70)
- 新版 [`005470a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547084.md#insn-005470a0)

~~~diff
- 00544e70 ["INT_ADD", "register:40f0:8", ["const:544e70:8", "const:4:8"]]
- 00544e70 ["CALL", null, ["callee:00c5cdd0:8"]]
+ 005470a0 ["INT_ADD", "register:40f0:8", ["const:5470a0:8", "const:4:8"]]
+ 005470a0 ["CALL", null, ["callee:00c5cdd0:8"]]
- 00544e70 bytes 90511c94
+ 005470a0 bytes 4c571c94
~~~


<a id="compare-dfe1a2f8da978da7eedca578031a5be9"></a>

### [`00544e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e90.md) → [`005470c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005470c0.md) FUN_005470c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544e90.md#insn-00544ea0)
- 新版 [`005470d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005470c0.md#insn-005470d0)

~~~diff
- 00544ea0 ["INT_ADD", "register:40f0:8", ["const:544ea0:8", "const:4:8"]]
- 00544ea0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005470d0 ["INT_ADD", "register:40f0:8", ["const:5470d0:8", "const:4:8"]]
+ 005470d0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00544ea0 bytes cc501c94
+ 005470d0 bytes 88561c94
~~~


<a id="compare-386e0b55b8e819cdd87ebad910e1c45e"></a>

### [`00544eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544eb4.md) → [`005470e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005470e4.md) FUN_005470e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c594b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594b0.md)
- 新版 呼出元 1件 [`004ccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004ccf10.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cdd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544eb4.md#insn-00544ecc)
- 新版 [`005470fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005470e4.md#insn-005470fc)

~~~diff
- 00544ecc ["INT_ADD", "register:40f0:8", ["const:544ecc:8", "const:4:8"]]
- 00544ecc ["CALL", null, ["callee:00c5cdd0:8"]]
+ 005470fc ["INT_ADD", "register:40f0:8", ["const:5470fc:8", "const:4:8"]]
+ 005470fc ["CALL", null, ["callee:00c5cdd0:8"]]
- 00544ecc bytes 79511c94
+ 005470fc bytes 35571c94
~~~


<a id="compare-9dab15265b3a5e5c49be6a4367e322d0"></a>

### [`00544f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544f0c.md) → [`0054713c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054713c.md) FUN_0054713c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00544d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d20.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004ccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004ccf10.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00546f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f50.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00544f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544f0c.md#insn-00544f78) · [`00544fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544f0c.md#insn-00544fe8) · [`00544ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544f0c.md#insn-00544ffc)
- 新版 [`005471a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054713c.md#insn-005471a8) · [`00547218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054713c.md#insn-00547218) · [`0054722c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054713c.md#insn-0054722c)

~~~diff
- 00544f78 ["INT_ADD", "register:40f0:8", ["const:544f78:8", "const:4:8"]]
- 00544f78 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005471a8 ["INT_ADD", "register:40f0:8", ["const:5471a8:8", "const:4:8"]]
+ 005471a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00544f78 bytes 92501c94
+ 005471a8 bytes 4e561c94
- 00544fe8 ["INT_ADD", "register:40f0:8", ["const:544fe8:8", "const:4:8"]]
- 00544fe8 ["CALL", null, ["callee:00c58950:8"]]
+ 00547218 ["INT_ADD", "register:40f0:8", ["const:547218:8", "const:4:8"]]
+ 00547218 ["CALL", null, ["callee:00c58950:8"]]
- 00544fe8 bytes 0e401c94
+ 00547218 bytes ce451c94
- 00544ffc ["COPY", "register:0:8", ["register:4040:8"]]
- 00544ffc ["INT_ADD", "register:40f0:8", ["const:544ffc:8", "const:4:8"]]
- 00544ffc ["CALLIND", null, ["register:0:8"]]
+ 0054722c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0054722c ["INT_ADD", "register:40f0:8", ["const:54722c:8", "const:4:8"]]
+ 0054722c ["CALLIND", null, ["register:0:8"]]
- 00544ffc bytes 00013fd6
+ 0054722c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd210003da6bdb12d2991dadcaa5ec24"></a>

### [`005451cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451cc.md) → [`005473fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005473fc.md) FUN_005473fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004df2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df2b8.md) [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00540274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540274.md) [`0054542c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/0054542c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`004e14e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e14e8.md) [`004e1c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e1c7c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005424a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/005424a4.md) [`0054765c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054765c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451cc.md#insn-00545260) · [`005452f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451cc.md#insn-005452f0) · [`00545308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451cc.md#insn-00545308)
- 新版 [`00547490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005473fc.md#insn-00547490) · [`00547520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005473fc.md#insn-00547520) · [`00547538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/005473fc.md#insn-00547538)

~~~diff
- 00545260 ["INT_ADD", "register:40f0:8", ["const:545260:8", "const:4:8"]]
- 00545260 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00547490 ["INT_ADD", "register:40f0:8", ["const:547490:8", "const:4:8"]]
+ 00547490 ["CALL", null, ["callee:00c5cae0:8"]]
- 00545260 bytes d84f1c94
+ 00547490 bytes 94551c94
- 005452f0 ["INT_ADD", "register:40f0:8", ["const:5452f0:8", "const:4:8"]]
- 005452f0 ["CALL", null, ["callee:0054765c:8"]]
+ 00547520 ["INT_ADD", "register:40f0:8", ["const:547520:8", "const:4:8"]]
+ 00547520 ["CALL", null, ["callee:0054765c:8"]]
- 005452f0 bytes 4f000094
+ 00547520 bytes 4f000094
- 00545308 ["INT_ADD", "register:40f0:8", ["const:545308:8", "const:4:8"]]
- 00545308 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547538 ["INT_ADD", "register:40f0:8", ["const:547538:8", "const:4:8"]]
+ 00547538 ["CALL", null, ["callee:00c5cb00:8"]]
- 00545308 bytes b64f1c94
+ 00547538 bytes 72551c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56d9346a42ac14e4f2d148fa94d65f7d"></a>

### [`00545548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md) → [`00547778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md) FUN_00547778

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004e7804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md) · 呼出先 2件 [`005458ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005458ac.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`004e9a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md) · 呼出先 2件 [`00547adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547adc.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005455d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md#insn-005455d0) · [`00545624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md#insn-00545624) · [`005456c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md#insn-005456c0)
- 新版 [`00547800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md#insn-00547800) · [`00547854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md#insn-00547854) · [`005478f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md#insn-005478f0)

~~~diff
- 005455d0 ["INT_ADD", "register:40f0:8", ["const:5455d0:8", "const:4:8"]]
- 005455d0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00547800 ["INT_ADD", "register:40f0:8", ["const:547800:8", "const:4:8"]]
+ 00547800 ["CALL", null, ["callee:00c5cca0:8"]]
- 005455d0 bytes 6c4f1c94
+ 00547800 bytes 28551c94
- 00545624 ["INT_ADD", "register:40f0:8", ["const:545624:8", "const:4:8"]]
- 00545624 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00547854 ["INT_ADD", "register:40f0:8", ["const:547854:8", "const:4:8"]]
+ 00547854 ["CALL", null, ["callee:00c5cca0:8"]]
- 00545624 bytes 574f1c94
+ 00547854 bytes 13551c94
- 005456c0 ["INT_ADD", "register:40f0:8", ["const:5456c0:8", "const:4:8"]]
- 005456c0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005478f0 ["INT_ADD", "register:40f0:8", ["const:5478f0:8", "const:4:8"]]
+ 005478f0 ["CALL", null, ["callee:00c5cca0:8"]]
- 005456c0 bytes 304f1c94
+ 005478f0 bytes ec541c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1f943476644e70d36d9e1c3c1261155"></a>

### [`005457e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md) → [`00547a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547a14.md) FUN_00547a14

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004e7804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004e9a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md#insn-00545804) · [`00545838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md#insn-00545838) · [`00545860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md#insn-00545860)
- 新版 [`00547a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547a14.md#insn-00547a34) · [`00547a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547a14.md#insn-00547a68) · [`00547a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547a14.md#insn-00547a90)

~~~diff
- 00545804 ["INT_ADD", "register:40f0:8", ["const:545804:8", "const:4:8"]]
- 00545804 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00547a34 ["INT_ADD", "register:40f0:8", ["const:547a34:8", "const:4:8"]]
+ 00547a34 ["CALL", null, ["callee:00c5cae0:8"]]
- 00545804 bytes 6f4e1c94
+ 00547a34 bytes 2b541c94
- 00545838 ["INT_ADD", "register:40f0:8", ["const:545838:8", "const:4:8"]]
- 00545838 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00547a68 ["INT_ADD", "register:40f0:8", ["const:547a68:8", "const:4:8"]]
+ 00547a68 ["CALL", null, ["callee:0043e0c0:8"]]
- 00545838 bytes 96d9fb97
+ 00547a68 bytes 96d9fb97
- 00545860 ["INT_ADD", "register:40f0:8", ["const:545860:8", "const:4:8"]]
- 00545860 ["CALL", null, ["callee:00542cfc:8"]]
+ 00547a90 ["INT_ADD", "register:40f0:8", ["const:547a90:8", "const:4:8"]]
+ 00547a90 ["CALL", null, ["callee:00542cfc:8"]]
- 00545860 bytes 9becff97
+ 00547a90 bytes 9becff97
~~~


<a id="compare-9cbe7722d98245a2891ef7be5a69bfca"></a>

### [`005458ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005458ac.md) → [`00547adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547adc.md) FUN_00547adc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004e79b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md) [`00545548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`004e9be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9be4.md) [`00547778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005458ac.md#insn-00545930) · [`0054595c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005458ac.md#insn-0054595c)
- 新版 [`00547b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547adc.md#insn-00547b60) · [`00547b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547adc.md#insn-00547b8c)

~~~diff
- 00545930 ["INT_ADD", "register:40f0:8", ["const:545930:8", "const:4:8"]]
- 00545930 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00547b60 ["INT_ADD", "register:40f0:8", ["const:547b60:8", "const:4:8"]]
+ 00547b60 ["CALL", null, ["callee:00c5cca0:8"]]
- 00545930 bytes 944e1c94
+ 00547b60 bytes 50541c94
- 0054595c ["INT_ADD", "register:40f0:8", ["const:54595c:8", "const:4:8"]]
- 0054595c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00547b8c ["INT_ADD", "register:40f0:8", ["const:547b8c:8", "const:4:8"]]
+ 00547b8c ["CALL", null, ["callee:00c5cca0:8"]]
- 0054595c bytes 894e1c94
+ 00547b8c bytes 45541c94
~~~


<a id="compare-f0520cd3be420770ca3868f1699be346"></a>

### [`005459b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005459b0.md) → [`00547be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547be0.md) FUN_00547be0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00545a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005459b0.md#insn-00545a0c) · [`00545a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005459b0.md#insn-00545a2c) · [`00545a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005459b0.md#insn-00545a3c)
- 新版 [`00547c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547be0.md#insn-00547c3c) · [`00547c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547be0.md#insn-00547c5c) · [`00547c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547be0.md#insn-00547c6c)

~~~diff
- 00545a0c ["INT_ADD", "register:40f0:8", ["const:545a0c:8", "const:4:8"]]
- 00545a0c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547c3c ["INT_ADD", "register:40f0:8", ["const:547c3c:8", "const:4:8"]]
+ 00547c3c ["CALL", null, ["callee:00c5cb00:8"]]
- 00545a0c bytes f54d1c94
+ 00547c3c bytes b1531c94
- 00545a2c ["INT_ADD", "register:40f0:8", ["const:545a2c:8", "const:4:8"]]
- 00545a2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547c5c ["INT_ADD", "register:40f0:8", ["const:547c5c:8", "const:4:8"]]
+ 00547c5c ["CALL", null, ["callee:00c5cb00:8"]]
- 00545a2c bytes ed4d1c94
+ 00547c5c bytes a9531c94
- 00545a3c ["INT_ADD", "register:40f0:8", ["const:545a3c:8", "const:4:8"]]
- 00545a3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00547c6c ["INT_ADD", "register:40f0:8", ["const:547c6c:8", "const:4:8"]]
+ 00547c6c ["CALL", null, ["callee:00c5cb00:8"]]
- 00545a3c bytes e94d1c94
+ 00547c6c bytes a5531c94
~~~



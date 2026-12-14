# v16.0.4 → v16.1.0 · 要調査の変更候補 (29)

[一覧の目次](README.md)

<a id="compare-c0f3994b8a0f3ec15dbfa252440a338c"></a>

### [`00c3912c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3912c.md) → [`00c3ca68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca68.md) _ZNSt16invalid_argumentD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f460.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3912c.md#insn-00c39140)
- 新版 [`00c3ca7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca68.md#insn-00c3ca7c)

~~~diff
- 00c39140 ["INT_ADD", "register:40f0:8", ["const:c39140:8", "const:4:8"]]
- 00c39140 ["CALL", null, ["callee:00c62d80:8"]]
+ 00c3ca7c ["INT_ADD", "register:40f0:8", ["const:c3ca7c:8", "const:4:8"]]
+ 00c3ca7c ["CALL", null, ["callee:00c62d80:8"]]
- 00c39140 bytes c8980094
+ 00c3ca7c bytes c1980094
~~~


<a id="compare-a6db3a57e39b1d3c3c937a3db312611f"></a>

### [`00c39158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39158.md) → [`00c3ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca94.md) _ZNSt12length_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59230.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3916c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39158.md#insn-00c3916c)
- 新版 [`00c3caa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ca94.md#insn-00c3caa8)

~~~diff
- 00c3916c ["INT_ADD", "register:40f0:8", ["const:c3916c:8", "const:4:8"]]
- 00c3916c ["CALL", null, ["callee:00c5cb50:8"]]
+ 00c3caa8 ["INT_ADD", "register:40f0:8", ["const:c3caa8:8", "const:4:8"]]
+ 00c3caa8 ["CALL", null, ["callee:00c5cb50:8"]]
- 00c3916c bytes 31800094
+ 00c3caa8 bytes 2a800094
~~~


<a id="compare-ffdae351865aa8e111c0eb18fe98028a"></a>

### [`00c39184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39184.md) → [`00c3cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cac0.md) _ZNSt12out_of_rangeD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5ccf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39184.md#insn-00c39198)
- 新版 [`00c3cad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cac0.md#insn-00c3cad4)

~~~diff
- 00c39198 ["INT_ADD", "register:40f0:8", ["const:c39198:8", "const:4:8"]]
- 00c39198 ["CALL", null, ["callee:00c5ccf0:8"]]
+ 00c3cad4 ["INT_ADD", "register:40f0:8", ["const:c3cad4:8", "const:4:8"]]
+ 00c3cad4 ["CALL", null, ["callee:00c5ccf0:8"]]
- 00c39198 bytes 8e800094
+ 00c3cad4 bytes 87800094
~~~


<a id="compare-5b02bc87b3c6d2d0c022ae5fa2b97ece"></a>

### [`00c391b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c391b0.md) → [`00c3caec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3caec.md) _ZNSt11range_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbf0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c391c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c391b0.md#insn-00c391c4)
- 新版 [`00c3cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3caec.md#insn-00c3cb00)

~~~diff
- 00c391c4 ["INT_ADD", "register:40f0:8", ["const:c391c4:8", "const:4:8"]]
- 00c391c4 ["CALL", null, ["callee:00c5f510:8"]]
+ 00c3cb00 ["INT_ADD", "register:40f0:8", ["const:c3cb00:8", "const:4:8"]]
+ 00c3cb00 ["CALL", null, ["callee:00c5f510:8"]]
- 00c391c4 bytes 8b8a0094
+ 00c3cb00 bytes 848a0094
~~~


<a id="compare-a2ef550c2b88b36cfbbff41c84f64576"></a>

### [`00c391dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c391dc.md) → [`00c3cb18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb18.md) _ZNSt14overflow_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c391f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c391dc.md#insn-00c391f0)
- 新版 [`00c3cb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb18.md#insn-00c3cb2c)

~~~diff
- 00c391f0 ["INT_ADD", "register:40f0:8", ["const:c391f0:8", "const:4:8"]]
- 00c391f0 ["CALL", null, ["callee:00c62bc0:8"]]
+ 00c3cb2c ["INT_ADD", "register:40f0:8", ["const:c3cb2c:8", "const:4:8"]]
+ 00c3cb2c ["CALL", null, ["callee:00c62bc0:8"]]
- 00c391f0 bytes 2c980094
+ 00c3cb2c bytes 25980094
~~~


<a id="compare-09edd599769c218ba7c6c8d583170774"></a>

### [`00c39208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39208.md) → [`00c3cb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb44.md) _ZNSt15underflow_errorD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60170.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63a90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39208.md#insn-00c3921c)
- 新版 [`00c3cb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb44.md#insn-00c3cb58)

~~~diff
- 00c3921c ["INT_ADD", "register:40f0:8", ["const:c3921c:8", "const:4:8"]]
- 00c3921c ["CALL", null, ["callee:00c63a90:8"]]
+ 00c3cb58 ["INT_ADD", "register:40f0:8", ["const:c3cb58:8", "const:4:8"]]
+ 00c3cb58 ["CALL", null, ["callee:00c63a90:8"]]
- 00c3921c bytes d59b0094
+ 00c3cb58 bytes ce9b0094
~~~


<a id="compare-b4af85ef68329f980abddc74717dc5a5"></a>

### [`00c3923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3923c.md) → [`00c3cb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb78.md) _ZNSt9type_infoD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63ab0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3923c.md#insn-00c39250)
- 新版 [`00c3cb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cb78.md#insn-00c3cb8c)

~~~diff
- 00c39250 ["INT_ADD", "register:40f0:8", ["const:c39250:8", "const:4:8"]]
- 00c39250 ["CALL", null, ["callee:00c63ab0:8"]]
+ 00c3cb8c ["INT_ADD", "register:40f0:8", ["const:c3cb8c:8", "const:4:8"]]
+ 00c3cb8c ["CALL", null, ["callee:00c63ab0:8"]]
- 00c39250 bytes d09b0094
+ 00c3cb8c bytes c99b0094
~~~


<a id="compare-c4659855c8636ab1f99df7b7af45fca7"></a>

### [`00c39288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39288.md) → [`00c3cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cbc4.md) _ZNSt8bad_castD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c630e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3929c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39288.md#insn-00c3929c)
- 新版 [`00c3cbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cbc4.md#insn-00c3cbd8)

~~~diff
- 00c3929c ["INT_ADD", "register:40f0:8", ["const:c3929c:8", "const:4:8"]]
- 00c3929c ["CALL", null, ["callee:00c630e0:8"]]
+ 00c3cbd8 ["INT_ADD", "register:40f0:8", ["const:c3cbd8:8", "const:4:8"]]
+ 00c3cbd8 ["CALL", null, ["callee:00c630e0:8"]]
- 00c3929c bytes 49990094
+ 00c3cbd8 bytes 42990094
~~~


<a id="compare-f76892f70bcca5f9804fdb0100b96232"></a>

### [`00c392e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c392e4.md) → [`00c3cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc20.md) _ZNSt10bad_typeidD0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c600b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c639d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c392f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c392e4.md#insn-00c392f8)
- 新版 [`00c3cc34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc20.md#insn-00c3cc34)

~~~diff
- 00c392f8 ["INT_ADD", "register:40f0:8", ["const:c392f8:8", "const:4:8"]]
- 00c392f8 ["CALL", null, ["callee:00c639d0:8"]]
+ 00c3cc34 ["INT_ADD", "register:40f0:8", ["const:c3cc34:8", "const:4:8"]]
+ 00c3cc34 ["CALL", null, ["callee:00c639d0:8"]]
- 00c392f8 bytes 6e9b0094
+ 00c3cc34 bytes 679b0094
~~~


<a id="compare-1e91e443f0c35cd69dff4d1e4b4bc0b3"></a>

### [`00c39444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39444.md) → [`00c3cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cd80.md) FUN_00c3cd80

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39444.md#insn-00c39458)
- 新版 [`00c3cd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cd80.md#insn-00c3cd94)

~~~diff
- 00c39458 ["INT_ADD", "register:40f0:8", ["const:c39458:8", "const:4:8"]]
- 00c39458 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cd94 ["INT_ADD", "register:40f0:8", ["const:c3cd94:8", "const:4:8"]]
+ 00c3cd94 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c39458 bytes 4a9b0094
+ 00c3cd94 bytes 439b0094
~~~


<a id="compare-20924b17412052e5d9f5942c7e9d7c52"></a>

### [`00c39470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39470.md) → [`00c3cdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cdac.md) FUN_00c3cdac

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39470.md#insn-00c39484)
- 新版 [`00c3cdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cdac.md#insn-00c3cdc0)

~~~diff
- 00c39484 ["INT_ADD", "register:40f0:8", ["const:c39484:8", "const:4:8"]]
- 00c39484 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cdc0 ["INT_ADD", "register:40f0:8", ["const:c3cdc0:8", "const:4:8"]]
+ 00c3cdc0 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c39484 bytes 3f9b0094
+ 00c3cdc0 bytes 389b0094
~~~


<a id="compare-8cee29dc46815ba584bb14954a0cb15f"></a>

### [`00c3949c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3949c.md) → [`00c3cdd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cdd8.md) FUN_00c3cdd8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c394b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3949c.md#insn-00c394b0)
- 新版 [`00c3cdec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cdd8.md#insn-00c3cdec)

~~~diff
- 00c394b0 ["INT_ADD", "register:40f0:8", ["const:c394b0:8", "const:4:8"]]
- 00c394b0 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cdec ["INT_ADD", "register:40f0:8", ["const:c3cdec:8", "const:4:8"]]
+ 00c3cdec ["CALL", null, ["callee:00c63aa0:8"]]
- 00c394b0 bytes 349b0094
+ 00c3cdec bytes 2d9b0094
~~~


<a id="compare-bf6db13ee62ddc7c721876837e0cffa1"></a>

### [`00c394c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c394c8.md) → [`00c3ce04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce04.md) FUN_00c3ce04

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c394dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c394c8.md#insn-00c394dc)
- 新版 [`00c3ce18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce04.md#insn-00c3ce18)

~~~diff
- 00c394dc ["INT_ADD", "register:40f0:8", ["const:c394dc:8", "const:4:8"]]
- 00c394dc ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3ce18 ["INT_ADD", "register:40f0:8", ["const:c3ce18:8", "const:4:8"]]
+ 00c3ce18 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c394dc bytes 299b0094
+ 00c3ce18 bytes 229b0094
~~~


<a id="compare-6760acea290cd1aabaf184c78eb28bfc"></a>

### [`00c394f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c394f4.md) → [`00c3ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce30.md) FUN_00c3ce30

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c394f4.md#insn-00c39508)
- 新版 [`00c3ce44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce30.md#insn-00c3ce44)

~~~diff
- 00c39508 ["INT_ADD", "register:40f0:8", ["const:c39508:8", "const:4:8"]]
- 00c39508 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3ce44 ["INT_ADD", "register:40f0:8", ["const:c3ce44:8", "const:4:8"]]
+ 00c3ce44 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c39508 bytes 1e9b0094
+ 00c3ce44 bytes 179b0094
~~~


<a id="compare-5cac2a4ea15361ed4e7b8e6b10bc43c8"></a>

### [`00c39520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39520.md) → [`00c3ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce5c.md) FUN_00c3ce5c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39520.md#insn-00c39534)
- 新版 [`00c3ce70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce5c.md#insn-00c3ce70)

~~~diff
- 00c39534 ["INT_ADD", "register:40f0:8", ["const:c39534:8", "const:4:8"]]
- 00c39534 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3ce70 ["INT_ADD", "register:40f0:8", ["const:c3ce70:8", "const:4:8"]]
+ 00c3ce70 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c39534 bytes 139b0094
+ 00c3ce70 bytes 0c9b0094
~~~


<a id="compare-916f856bf0efb1ff1a9f363fa363fd81"></a>

### [`00c3954c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3954c.md) → [`00c3ce88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce88.md) FUN_00c3ce88

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3954c.md#insn-00c39560)
- 新版 [`00c3ce9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ce88.md#insn-00c3ce9c)

~~~diff
- 00c39560 ["INT_ADD", "register:40f0:8", ["const:c39560:8", "const:4:8"]]
- 00c39560 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3ce9c ["INT_ADD", "register:40f0:8", ["const:c3ce9c:8", "const:4:8"]]
+ 00c3ce9c ["CALL", null, ["callee:00c63aa0:8"]]
- 00c39560 bytes 089b0094
+ 00c3ce9c bytes 019b0094
~~~


<a id="compare-c81c96227df2b7ffc2ae7612dd6fe60e"></a>

### [`00c39578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39578.md) → [`00c3ceb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ceb4.md) FUN_00c3ceb4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39578.md#insn-00c3958c)
- 新版 [`00c3cec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3ceb4.md#insn-00c3cec8)

~~~diff
- 00c3958c ["INT_ADD", "register:40f0:8", ["const:c3958c:8", "const:4:8"]]
- 00c3958c ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cec8 ["INT_ADD", "register:40f0:8", ["const:c3cec8:8", "const:4:8"]]
+ 00c3cec8 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c3958c bytes fd9a0094
+ 00c3cec8 bytes f69a0094
~~~


<a id="compare-85a9a361bda1e97afe736d194607e08e"></a>

### [`00c395a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395a4.md) → [`00c3cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cee0.md) FUN_00c3cee0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c395b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395a4.md#insn-00c395b8)
- 新版 [`00c3cef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cee0.md#insn-00c3cef4)

~~~diff
- 00c395b8 ["INT_ADD", "register:40f0:8", ["const:c395b8:8", "const:4:8"]]
- 00c395b8 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cef4 ["INT_ADD", "register:40f0:8", ["const:c3cef4:8", "const:4:8"]]
+ 00c3cef4 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c395b8 bytes f29a0094
+ 00c3cef4 bytes eb9a0094
~~~


<a id="compare-3ad34ddc59b0d20d73c86710f99b478f"></a>

### [`00c395d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395d0.md) → [`00c3cf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf0c.md) FUN_00c3cf0c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63aa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c395e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395d0.md#insn-00c395e4)
- 新版 [`00c3cf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cf0c.md#insn-00c3cf20)

~~~diff
- 00c395e4 ["INT_ADD", "register:40f0:8", ["const:c395e4:8", "const:4:8"]]
- 00c395e4 ["CALL", null, ["callee:00c63aa0:8"]]
+ 00c3cf20 ["INT_ADD", "register:40f0:8", ["const:c3cf20:8", "const:4:8"]]
+ 00c3cf20 ["CALL", null, ["callee:00c63aa0:8"]]
- 00c395e4 bytes e79a0094
+ 00c3cf20 bytes e09a0094
~~~


<a id="compare-bc3c94e2656f53a90d179d80dd4e448f"></a>

### [`00c39730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md) → [`00c3d06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d06c.md) __dynamic_cast

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c397d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c397d4) · [`00c39834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c39834) · [`00c3990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c3990c)
- 新版 [`00c3d110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d06c.md#insn-00c3d110) · [`00c3d170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d06c.md#insn-00c3d170) · [`00c3d248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d06c.md#insn-00c3d248)

~~~diff
- 00c397d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c397d4 ["INT_ADD", "register:40f0:8", ["const:c397d4:8", "const:4:8"]]
- 00c397d4 ["CALLIND", null, ["register:0:8"]]
+ 00c3d110 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c3d110 ["INT_ADD", "register:40f0:8", ["const:c3d110:8", "const:4:8"]]
+ 00c3d110 ["CALLIND", null, ["register:0:8"]]
- 00c397d4 bytes 20013fd6
+ 00c3d110 bytes 20013fd6
- 00c39834 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c39834 ["INT_ADD", "register:40f0:8", ["const:c39834:8", "const:4:8"]]
- 00c39834 ["CALLIND", null, ["register:0:8"]]
+ 00c3d170 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3d170 ["INT_ADD", "register:40f0:8", ["const:c3d170:8", "const:4:8"]]
+ 00c3d170 ["CALLIND", null, ["register:0:8"]]
- 00c39834 bytes 00013fd6
+ 00c3d170 bytes 00013fd6
- 00c3990c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3990c ["INT_ADD", "register:40f0:8", ["const:c3990c:8", "const:4:8"]]
- 00c3990c ["CALLIND", null, ["register:0:8"]]
+ 00c3d248 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3d248 ["INT_ADD", "register:40f0:8", ["const:c3d248:8", "const:4:8"]]
+ 00c3d248 ["CALLIND", null, ["register:0:8"]]
- 00c3990c bytes 00013fd6
+ 00c3d248 bytes 00013fd6
~~~


<a id="compare-1d3a1020b9ed204cc160f9c7c6889160"></a>

### [`00c39a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md) → [`00c3d394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d394.md) FUN_00c3d394

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md#insn-00c39b60) · [`00c39be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md#insn-00c39be4)
- 新版 [`00c3d49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d394.md#insn-00c3d49c) · [`00c3d520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3d394.md#insn-00c3d520)

~~~diff
- 00c39b60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c39b60 ["INT_ADD", "register:40f0:8", ["const:c39b60:8", "const:4:8"]]
- 00c39b60 ["CALLIND", null, ["register:0:8"]]
+ 00c3d49c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3d49c ["INT_ADD", "register:40f0:8", ["const:c3d49c:8", "const:4:8"]]
+ 00c3d49c ["CALLIND", null, ["register:0:8"]]
- 00c39b60 bytes 00013fd6
+ 00c3d49c bytes 00013fd6
- 00c39be4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c39be4 ["INT_ADD", "register:40f0:8", ["const:c39be4:8", "const:4:8"]]
- 00c39be4 ["CALLIND", null, ["register:0:8"]]
+ 00c3d520 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3d520 ["INT_ADD", "register:40f0:8", ["const:c3d520:8", "const:4:8"]]
+ 00c3d520 ["CALLIND", null, ["register:0:8"]]
- 00c39be4 bytes 00013fd6
+ 00c3d520 bytes 00013fd6
~~~


<a id="compare-322c0e4f77b0df20e3bfe2cd5b77a0d6"></a>

### [`00c3a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md) → [`00c3dbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3dbcc.md) FUN_00c3dbcc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a2e0) · [`00c3a2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a2fc) · [`00c3a3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a3ac)
- 新版 [`00c3dc1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3dbcc.md#insn-00c3dc1c) · [`00c3dc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3dbcc.md#insn-00c3dc38) · [`00c3dce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3dbcc.md#insn-00c3dce8)

~~~diff
- 00c3a2e0 ["INT_ADD", "register:40f0:8", ["const:c3a2e0:8", "const:4:8"]]
- 00c3a2e0 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3dc1c ["INT_ADD", "register:40f0:8", ["const:c3dc1c:8", "const:4:8"]]
+ 00c3dc1c ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a2e0 bytes 288a0094
+ 00c3dc1c bytes 218a0094
- 00c3a2fc ["INT_ADD", "register:40f0:8", ["const:c3a2fc:8", "const:4:8"]]
- 00c3a2fc ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3dc38 ["INT_ADD", "register:40f0:8", ["const:c3dc38:8", "const:4:8"]]
+ 00c3dc38 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a2fc bytes 218a0094
+ 00c3dc38 bytes 1a8a0094
- 00c3a3ac ["COPY", "register:0:8", ["register:4050:8"]]
- 00c3a3ac ["INT_ADD", "register:40f0:8", ["const:c3a3ac:8", "const:4:8"]]
- 00c3a3ac ["CALLIND", null, ["register:0:8"]]
+ 00c3dce8 ["COPY", "register:0:8", ["register:4050:8"]]
+ 00c3dce8 ["INT_ADD", "register:40f0:8", ["const:c3dce8:8", "const:4:8"]]
+ 00c3dce8 ["CALLIND", null, ["register:0:8"]]
- 00c3a3ac bytes 40013fd6
+ 00c3dce8 bytes 40013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e18deaa3ae8579a60ca2dcf80f0de653"></a>

### [`00c3a640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md) → [`00c3df7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3df7c.md) FUN_00c3df7c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a688) · [`00c3a6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a6a8) · [`00c3a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a700)
- 新版 [`00c3dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3df7c.md#insn-00c3dfc4) · [`00c3dfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3df7c.md#insn-00c3dfe4) · [`00c3e03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3d/00c3df7c.md#insn-00c3e03c)

~~~diff
- 00c3a688 ["INT_ADD", "register:40f0:8", ["const:c3a688:8", "const:4:8"]]
- 00c3a688 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3dfc4 ["INT_ADD", "register:40f0:8", ["const:c3dfc4:8", "const:4:8"]]
+ 00c3dfc4 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a688 bytes 3e890094
+ 00c3dfc4 bytes 37890094
- 00c3a6a8 ["INT_ADD", "register:40f0:8", ["const:c3a6a8:8", "const:4:8"]]
- 00c3a6a8 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3dfe4 ["INT_ADD", "register:40f0:8", ["const:c3dfe4:8", "const:4:8"]]
+ 00c3dfe4 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a6a8 bytes 36890094
+ 00c3dfe4 bytes 2f890094
- 00c3a700 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3a700 ["INT_ADD", "register:40f0:8", ["const:c3a700:8", "const:4:8"]]
- 00c3a700 ["CALLIND", null, ["register:0:8"]]
+ 00c3e03c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3e03c ["INT_ADD", "register:40f0:8", ["const:c3e03c:8", "const:4:8"]]
+ 00c3e03c ["CALLIND", null, ["register:0:8"]]
- 00c3a700 bytes 00013fd6
+ 00c3e03c bytes 00013fd6
~~~


<a id="compare-c1cbec7ef0aaee5e85012c74958d4b4c"></a>

### [`00c3a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md) → [`00c3e12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e12c.md) FUN_00c3e12c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md#insn-00c3a834) · [`00c3a850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md#insn-00c3a850)
- 新版 [`00c3e170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e12c.md#insn-00c3e170) · [`00c3e18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e12c.md#insn-00c3e18c)

~~~diff
- 00c3a834 ["INT_ADD", "register:40f0:8", ["const:c3a834:8", "const:4:8"]]
- 00c3a834 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3e170 ["INT_ADD", "register:40f0:8", ["const:c3e170:8", "const:4:8"]]
+ 00c3e170 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a834 bytes d3880094
+ 00c3e170 bytes cc880094
- 00c3a850 ["INT_ADD", "register:40f0:8", ["const:c3a850:8", "const:4:8"]]
- 00c3a850 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3e18c ["INT_ADD", "register:40f0:8", ["const:c3e18c:8", "const:4:8"]]
+ 00c3e18c ["CALL", null, ["callee:00c604a0:8"]]
- 00c3a850 bytes cc880094
+ 00c3e18c bytes c5880094
~~~


<a id="compare-e9c52a8ca47bdc9a005f8983a18a14ed"></a>

### [`00c3ab4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ab4c.md) → [`00c3e488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e488.md) FUN_00c3e488

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3ab9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ab4c.md#insn-00c3ab9c)
- 新版 [`00c3e4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e488.md#insn-00c3e4d8)

~~~diff
- 00c3ab9c ["INT_ADD", "register:40f0:8", ["const:c3ab9c:8", "const:4:8"]]
- 00c3ab9c ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3e4d8 ["INT_ADD", "register:40f0:8", ["const:c3e4d8:8", "const:4:8"]]
+ 00c3e4d8 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3ab9c bytes f9870094
+ 00c3e4d8 bytes f2870094
~~~


<a id="compare-84d05dcb085ef8157a932c6bd5c33b45"></a>

### [`00c3ac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ac90.md) → [`00c3e5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e5cc.md) FUN_00c3e5cc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3acd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ac90.md#insn-00c3acd4)
- 新版 [`00c3e610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3e5cc.md#insn-00c3e610)

~~~diff
- 00c3acd4 ["INT_ADD", "register:40f0:8", ["const:c3acd4:8", "const:4:8"]]
- 00c3acd4 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c3e610 ["INT_ADD", "register:40f0:8", ["const:c3e610:8", "const:4:8"]]
+ 00c3e610 ["CALL", null, ["callee:00c604a0:8"]]
- 00c3acd4 bytes ab870094
+ 00c3e610 bytes a4870094
~~~


<a id="compare-b98be63ffb767bcf2408e7e87d8a9c36"></a>

### [`00c3b35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md) → [`00c3ec98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ec98.md) FUN_00c3ec98

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b380) · [`00c3b3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b3bc) · [`00c3b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b3d0)
- 新版 [`00c3ecbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ec98.md#insn-00c3ecbc) · [`00c3ecf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ec98.md#insn-00c3ecf8) · [`00c3ed0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ec98.md#insn-00c3ed0c)

~~~diff
- 00c3b380 ["INT_ADD", "register:40f0:8", ["const:c3b380:8", "const:4:8"]]
- 00c3b380 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c3ecbc ["INT_ADD", "register:40f0:8", ["const:c3ecbc:8", "const:4:8"]]
+ 00c3ecbc ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3b380 bytes 84790094
+ 00c3ecbc bytes 7d790094
- 00c3b3bc ["INT_ADD", "register:40f0:8", ["const:c3b3bc:8", "const:4:8"]]
- 00c3b3bc ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c3ecf8 ["INT_ADD", "register:40f0:8", ["const:c3ecf8:8", "const:4:8"]]
+ 00c3ecf8 ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3b3bc bytes 75790094
+ 00c3ecf8 bytes 6e790094
- 00c3b3d0 ["INT_ADD", "register:40f0:8", ["const:c3b3d0:8", "const:4:8"]]
- 00c3b3d0 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c3ed0c ["INT_ADD", "register:40f0:8", ["const:c3ed0c:8", "const:4:8"]]
+ 00c3ed0c ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3b3d0 bytes 70790094
+ 00c3ed0c bytes 69790094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f4cf78546fb4f4b3a8da5f70fe0bb3c"></a>

### [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) → [`00c3ed68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ed68.md) FUN_00c3ed68

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3b45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md#insn-00c3b45c)
- 新版 [`00c3ed98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3ed68.md#insn-00c3ed98)

~~~diff
- 00c3b45c ["INT_ADD", "register:40f0:8", ["const:c3b45c:8", "const:4:8"]]
- 00c3b45c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00c3ed98 ["INT_ADD", "register:40f0:8", ["const:c3ed98:8", "const:4:8"]]
+ 00c3ed98 ["CALL", null, ["callee:00c5cca0:8"]]
- 00c3b45c bytes c9770094
+ 00c3ed98 bytes c2770094
~~~


<a id="compare-06ab0b71dd2fc3d9f339660c6924a99b"></a>

### [`00c3d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md) → [`00c40cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40cb4.md) FUN_00c40cb4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 2件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3d414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d414) · [`00c3d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d490) · [`00c3d4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d4b0)
- 新版 [`00c40d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40cb4.md#insn-00c40d50) · [`00c40dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40cb4.md#insn-00c40dcc) · [`00c40dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40cb4.md#insn-00c40dec)

~~~diff
- 00c3d414 ["INT_ADD", "register:40f0:8", ["const:c3d414:8", "const:4:8"]]
- 00c3d414 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c40d50 ["INT_ADD", "register:40f0:8", ["const:c40d50:8", "const:4:8"]]
+ 00c40d50 ["CALL", null, ["callee:00c5cb90:8"]]
- 00c3d414 bytes 976f0094
+ 00c40d50 bytes 906f0094
- 00c3d490 ["INT_ADD", "register:40f0:8", ["const:c3d490:8", "const:4:8"]]
- 00c3d490 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c40dcc ["INT_ADD", "register:40f0:8", ["const:c40dcc:8", "const:4:8"]]
+ 00c40dcc ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3d490 bytes 40710094
+ 00c40dcc bytes 39710094
- 00c3d4b0 ["INT_ADD", "register:40f0:8", ["const:c3d4b0:8", "const:4:8"]]
- 00c3d4b0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c40dec ["INT_ADD", "register:40f0:8", ["const:c40dec:8", "const:4:8"]]
+ 00c40dec ["CALL", null, ["callee:00c5cb90:8"]]
- 00c3d4b0 bytes 706f0094
+ 00c40dec bytes 696f0094
~~~


<a id="compare-7e1266e049b509b16f488e1e91577ba2"></a>

### [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md) → [`00c418b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md) FUN_00c418b8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 4件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3dfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfc4) · [`00c3dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfd8) · [`00c3dfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfe0)
- 新版 [`00c41900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md#insn-00c41900) · [`00c41914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md#insn-00c41914) · [`00c4191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c418b8.md#insn-00c4191c)

~~~diff
- 00c3dfc4 ["INT_ADD", "register:40f0:8", ["const:c3dfc4:8", "const:4:8"]]
- 00c3dfc4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c41900 ["INT_ADD", "register:40f0:8", ["const:c41900:8", "const:4:8"]]
+ 00c41900 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3dfc4 bytes 03750094
+ 00c41900 bytes fc740094
- 00c3dfd8 ["INT_ADD", "register:40f0:8", ["const:c3dfd8:8", "const:4:8"]]
- 00c3dfd8 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c41914 ["INT_ADD", "register:40f0:8", ["const:c41914:8", "const:4:8"]]
+ 00c41914 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c3dfd8 bytes 26790094
+ 00c41914 bytes 1f790094
- 00c3dfe0 ["INT_ADD", "register:40f0:8", ["const:c3dfe0:8", "const:4:8"]]
- 00c3dfe0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4191c ["INT_ADD", "register:40f0:8", ["const:c4191c:8", "const:4:8"]]
+ 00c4191c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c3dfe0 bytes dc740094
+ 00c4191c bytes d5740094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18c4512be178305c52f8c3919ab58aab"></a>

### [`00c3e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md) → [`00c41c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41c80.md) FUN_00c41c80

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 2件 [`00c3edc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3e/00c3edc8.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3e3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e3b8) · [`00c3e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e3e0) · [`00c3e474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e474)
- 新版 [`00c41cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41c80.md#insn-00c41cf4) · [`00c41d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41c80.md#insn-00c41d1c) · [`00c41db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41c80.md#insn-00c41db0)

~~~diff
- 00c3e3b8 ["INT_ADD", "register:40f0:8", ["const:c3e3b8:8", "const:4:8"]]
- 00c3e3b8 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c41cf4 ["INT_ADD", "register:40f0:8", ["const:c41cf4:8", "const:4:8"]]
+ 00c41cf4 ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3e3b8 bytes 766d0094
+ 00c41cf4 bytes 6f6d0094
- 00c3e3e0 ["INT_ADD", "register:40f0:8", ["const:c3e3e0:8", "const:4:8"]]
- 00c3e3e0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00c41d1c ["INT_ADD", "register:40f0:8", ["const:c41d1c:8", "const:4:8"]]
+ 00c41d1c ["CALL", null, ["callee:00c5cb90:8"]]
- 00c3e3e0 bytes a46b0094
+ 00c41d1c bytes 9d6b0094
- 00c3e474 ["INT_ADD", "register:40f0:8", ["const:c3e474:8", "const:4:8"]]
- 00c3e474 ["CALL", null, ["callee:00c5d2b0:8"]]
+ 00c41db0 ["INT_ADD", "register:40f0:8", ["const:c41db0:8", "const:4:8"]]
+ 00c41db0 ["CALL", null, ["callee:00c5d2b0:8"]]
- 00c3e474 bytes 476d0094
+ 00c41db0 bytes 406d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f164315ad07ba7d2bd7f536cd04573bb"></a>

### [`00c3f044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md) → [`00c42980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42980.md) FUN_00c42980

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3f094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f094) · [`00c3f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f0b0) · [`00c3f0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f0d4)
- 新版 [`00c429d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42980.md#insn-00c429d0) · [`00c429ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42980.md#insn-00c429ec) · [`00c42a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42980.md#insn-00c42a10)

~~~diff
- 00c3f094 ["INT_ADD", "register:40f0:8", ["const:c3f094:8", "const:4:8"]]
- 00c3f094 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c429d0 ["INT_ADD", "register:40f0:8", ["const:c429d0:8", "const:4:8"]]
+ 00c429d0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3f094 bytes cf700094
+ 00c429d0 bytes c8700094
- 00c3f0b0 ["INT_ADD", "register:40f0:8", ["const:c3f0b0:8", "const:4:8"]]
- 00c3f0b0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c429ec ["INT_ADD", "register:40f0:8", ["const:c429ec:8", "const:4:8"]]
+ 00c429ec ["CALL", null, ["callee:00c5cc50:8"]]
- 00c3f0b0 bytes a0680094
+ 00c429ec bytes 99680094
- 00c3f0d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f0d4 ["INT_ADD", "register:40f0:8", ["const:c3f0d4:8", "const:4:8"]]
- 00c3f0d4 ["CALLIND", null, ["register:0:8"]]
+ 00c42a10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c42a10 ["INT_ADD", "register:40f0:8", ["const:c42a10:8", "const:4:8"]]
+ 00c42a10 ["CALLIND", null, ["register:0:8"]]
- 00c3f0d4 bytes 00013fd6
+ 00c42a10 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6134026f86895f643131b457a594a11"></a>

### [`00c3f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md) → [`00c42ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42ecc.md) FUN_00c42ecc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f5e0) · [`00c3f5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f5fc) · [`00c3f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f620)
- 新版 [`00c42f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42ecc.md#insn-00c42f1c) · [`00c42f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42ecc.md#insn-00c42f38) · [`00c42f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42ecc.md#insn-00c42f5c)

~~~diff
- 00c3f5e0 ["INT_ADD", "register:40f0:8", ["const:c3f5e0:8", "const:4:8"]]
- 00c3f5e0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c42f1c ["INT_ADD", "register:40f0:8", ["const:c42f1c:8", "const:4:8"]]
+ 00c42f1c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3f5e0 bytes 7c6f0094
+ 00c42f1c bytes 756f0094
- 00c3f5fc ["INT_ADD", "register:40f0:8", ["const:c3f5fc:8", "const:4:8"]]
- 00c3f5fc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c42f38 ["INT_ADD", "register:40f0:8", ["const:c42f38:8", "const:4:8"]]
+ 00c42f38 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c3f5fc bytes 4d670094
+ 00c42f38 bytes 46670094
- 00c3f620 ["INT_ADD", "register:40f0:8", ["const:c3f620:8", "const:4:8"]]
- 00c3f620 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c42f5c ["INT_ADD", "register:40f0:8", ["const:c42f5c:8", "const:4:8"]]
+ 00c42f5c ["CALL", null, ["callee:00c5fd90:8"]]
- 00c3f620 bytes 94730094
+ 00c42f5c bytes 8d730094
~~~


<a id="compare-ad27310d548b89c7844dec0f6aaa213b"></a>

### [`00c3f63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md) → [`00c42f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42f78.md) FUN_00c42f78

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f670) · [`00c3f694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f694) · [`00c3f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f6e0)
- 新版 [`00c42fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42f78.md#insn-00c42fac) · [`00c42fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42f78.md#insn-00c42fd0) · [`00c4301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42f78.md#insn-00c4301c)

~~~diff
- 00c3f670 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f670 ["INT_ADD", "register:40f0:8", ["const:c3f670:8", "const:4:8"]]
- 00c3f670 ["CALLIND", null, ["register:0:8"]]
+ 00c42fac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c42fac ["INT_ADD", "register:40f0:8", ["const:c42fac:8", "const:4:8"]]
+ 00c42fac ["CALLIND", null, ["register:0:8"]]
- 00c3f670 bytes 00013fd6
+ 00c42fac bytes 00013fd6
- 00c3f694 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f694 ["INT_ADD", "register:40f0:8", ["const:c3f694:8", "const:4:8"]]
- 00c3f694 ["CALLIND", null, ["register:0:8"]]
+ 00c42fd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c42fd0 ["INT_ADD", "register:40f0:8", ["const:c42fd0:8", "const:4:8"]]
+ 00c42fd0 ["CALLIND", null, ["register:0:8"]]
- 00c3f694 bytes 00013fd6
+ 00c42fd0 bytes 00013fd6
- 00c3f6e0 ["INT_ADD", "register:40f0:8", ["const:c3f6e0:8", "const:4:8"]]
- 00c3f6e0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4301c ["INT_ADD", "register:40f0:8", ["const:c4301c:8", "const:4:8"]]
+ 00c4301c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c3f6e0 bytes 3c6f0094
+ 00c4301c bytes 356f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b583605d98b9ba094bfbb6e832804e42"></a>

### [`00c40c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md) → [`00c445c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c445c0.md) FUN_00c445c0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c4378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md) · 呼出先 4件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ccc) · [`00c40ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ce0) · [`00c40ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ce8)
- 新版 [`00c44608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c445c0.md#insn-00c44608) · [`00c4461c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c445c0.md#insn-00c4461c) · [`00c44624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c445c0.md#insn-00c44624)

~~~diff
- 00c40ccc ["INT_ADD", "register:40f0:8", ["const:c40ccc:8", "const:4:8"]]
- 00c40ccc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c44608 ["INT_ADD", "register:40f0:8", ["const:c44608:8", "const:4:8"]]
+ 00c44608 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c40ccc bytes c1690094
+ 00c44608 bytes ba690094
- 00c40ce0 ["INT_ADD", "register:40f0:8", ["const:c40ce0:8", "const:4:8"]]
- 00c40ce0 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c4461c ["INT_ADD", "register:40f0:8", ["const:c4461c:8", "const:4:8"]]
+ 00c4461c ["CALL", null, ["callee:00c5fd90:8"]]
- 00c40ce0 bytes e46d0094
+ 00c4461c bytes dd6d0094
- 00c40ce8 ["INT_ADD", "register:40f0:8", ["const:c40ce8:8", "const:4:8"]]
- 00c40ce8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c44624 ["INT_ADD", "register:40f0:8", ["const:c44624:8", "const:4:8"]]
+ 00c44624 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c40ce8 bytes 9a690094
+ 00c44624 bytes 93690094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f7415483a4b2122be0224095d2cdc17"></a>

### [`00c40e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e08.md) → [`00c44744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44744.md) FUN_00c44744

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e08.md#insn-00c40e54)
- 新版 [`00c44790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44744.md#insn-00c44790)

~~~diff
- 00c40e54 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40e54 ["INT_ADD", "register:40f0:8", ["const:c40e54:8", "const:4:8"]]
- 00c40e54 ["CALLIND", null, ["register:0:8"]]
+ 00c44790 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c44790 ["INT_ADD", "register:40f0:8", ["const:c44790:8", "const:4:8"]]
+ 00c44790 ["CALLIND", null, ["register:0:8"]]
- 00c40e54 bytes 20013fd6
+ 00c44790 bytes 20013fd6
~~~


<a id="compare-81b4bf46aa1c6fb53401ff54f221130c"></a>

### [`00c40e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e8c.md) → [`00c447c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c447c8.md) FUN_00c447c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e8c.md#insn-00c40ed8)
- 新版 [`00c44814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c447c8.md#insn-00c44814)

~~~diff
- 00c40ed8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40ed8 ["INT_ADD", "register:40f0:8", ["const:c40ed8:8", "const:4:8"]]
- 00c40ed8 ["CALLIND", null, ["register:0:8"]]
+ 00c44814 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c44814 ["INT_ADD", "register:40f0:8", ["const:c44814:8", "const:4:8"]]
+ 00c44814 ["CALLIND", null, ["register:0:8"]]
- 00c40ed8 bytes 20013fd6
+ 00c44814 bytes 20013fd6
~~~


<a id="compare-ceea78ac73776878dbf759d786bd0617"></a>

### [`00c40f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f10.md) → [`00c4484c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c4484c.md) FUN_00c4484c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f10.md#insn-00c40f5c)
- 新版 [`00c44898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c4484c.md#insn-00c44898)

~~~diff
- 00c40f5c ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40f5c ["INT_ADD", "register:40f0:8", ["const:c40f5c:8", "const:4:8"]]
- 00c40f5c ["CALLIND", null, ["register:0:8"]]
+ 00c44898 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c44898 ["INT_ADD", "register:40f0:8", ["const:c44898:8", "const:4:8"]]
+ 00c44898 ["CALLIND", null, ["register:0:8"]]
- 00c40f5c bytes 20013fd6
+ 00c44898 bytes 20013fd6
~~~


<a id="compare-bfa5c78d6db962863baa9732e9f048e5"></a>

### [`00c40f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f94.md) → [`00c448d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c448d0.md) FUN_00c448d0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f94.md#insn-00c40fc8)
- 新版 [`00c44904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c448d0.md#insn-00c44904)

~~~diff
- 00c40fc8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40fc8 ["INT_ADD", "register:40f0:8", ["const:c40fc8:8", "const:4:8"]]
- 00c40fc8 ["CALLIND", null, ["register:0:8"]]
+ 00c44904 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c44904 ["INT_ADD", "register:40f0:8", ["const:c44904:8", "const:4:8"]]
+ 00c44904 ["CALLIND", null, ["register:0:8"]]
- 00c40fc8 bytes 20013fd6
+ 00c44904 bytes 20013fd6
~~~


<a id="compare-e9d2e1bfb6bbc6989df24bc6a7dc22a3"></a>

### [`00c40fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40fe8.md) → [`00c44924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44924.md) FUN_00c44924

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c41018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40fe8.md#insn-00c41018)
- 新版 [`00c44954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44924.md#insn-00c44954)

~~~diff
- 00c41018 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c41018 ["INT_ADD", "register:40f0:8", ["const:c41018:8", "const:4:8"]]
- 00c41018 ["CALLIND", null, ["register:0:8"]]
+ 00c44954 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c44954 ["INT_ADD", "register:40f0:8", ["const:c44954:8", "const:4:8"]]
+ 00c44954 ["CALLIND", null, ["register:0:8"]]
- 00c41018 bytes 00013fd6
+ 00c44954 bytes 00013fd6
~~~


<a id="compare-a5fe195309aa35cab8c9bb49194f00a3"></a>

### [`00c41038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41038.md) → [`00c44974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44974.md) FUN_00c44974

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c41068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41038.md#insn-00c41068)
- 新版 [`00c449a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c44974.md#insn-00c449a4)

~~~diff
- 00c41068 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c41068 ["INT_ADD", "register:40f0:8", ["const:c41068:8", "const:4:8"]]
- 00c41068 ["CALLIND", null, ["register:0:8"]]
+ 00c449a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c449a4 ["INT_ADD", "register:40f0:8", ["const:c449a4:8", "const:4:8"]]
+ 00c449a4 ["CALLIND", null, ["register:0:8"]]
- 00c41068 bytes 00013fd6
+ 00c449a4 bytes 00013fd6
~~~


<a id="compare-c71d16c4c1a8f2b8288364d4dfa8a195"></a>

### [`00c450c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md) → [`00c489fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c489fc.md) FUN_00c489fc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45134) · [`00c45158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45158) · [`00c45194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45194)
- 新版 [`00c48a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c489fc.md#insn-00c48a70) · [`00c48a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c489fc.md#insn-00c48a94) · [`00c48ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c489fc.md#insn-00c48ad0)

~~~diff
- 00c45134 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45134 ["INT_ADD", "register:40f0:8", ["const:c45134:8", "const:4:8"]]
- 00c45134 ["CALLIND", null, ["register:0:8"]]
+ 00c48a70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c48a70 ["INT_ADD", "register:40f0:8", ["const:c48a70:8", "const:4:8"]]
+ 00c48a70 ["CALLIND", null, ["register:0:8"]]
- 00c45134 bytes 00013fd6
+ 00c48a70 bytes 00013fd6
- 00c45158 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45158 ["INT_ADD", "register:40f0:8", ["const:c45158:8", "const:4:8"]]
- 00c45158 ["CALLIND", null, ["register:0:8"]]
+ 00c48a94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c48a94 ["INT_ADD", "register:40f0:8", ["const:c48a94:8", "const:4:8"]]
+ 00c48a94 ["CALLIND", null, ["register:0:8"]]
- 00c45158 bytes 00013fd6
+ 00c48a94 bytes 00013fd6
- 00c45194 ["INT_ADD", "register:40f0:8", ["const:c45194:8", "const:4:8"]]
- 00c45194 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c48ad0 ["INT_ADD", "register:40f0:8", ["const:c48ad0:8", "const:4:8"]]
+ 00c48ad0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c45194 bytes 8f580094
+ 00c48ad0 bytes 88580094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-278f22f9a52e549375195b17e0f7e6ba"></a>

### [`00c45694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md) → [`00c48fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48fd0.md) FUN_00c48fd0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c456e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c456e4) · [`00c45700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c45700) · [`00c4573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c4573c)
- 新版 [`00c49020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48fd0.md#insn-00c49020) · [`00c4903c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48fd0.md#insn-00c4903c) · [`00c49078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48fd0.md#insn-00c49078)

~~~diff
- 00c456e4 ["INT_ADD", "register:40f0:8", ["const:c456e4:8", "const:4:8"]]
- 00c456e4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49020 ["INT_ADD", "register:40f0:8", ["const:c49020:8", "const:4:8"]]
+ 00c49020 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c456e4 bytes 3b570094
+ 00c49020 bytes 34570094
- 00c45700 ["INT_ADD", "register:40f0:8", ["const:c45700:8", "const:4:8"]]
- 00c45700 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4903c ["INT_ADD", "register:40f0:8", ["const:c4903c:8", "const:4:8"]]
+ 00c4903c ["CALL", null, ["callee:00c5cc50:8"]]
- 00c45700 bytes 0c4f0094
+ 00c4903c bytes 054f0094
- 00c4573c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4573c ["INT_ADD", "register:40f0:8", ["const:c4573c:8", "const:4:8"]]
- 00c4573c ["CALLIND", null, ["register:0:8"]]
+ 00c49078 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49078 ["INT_ADD", "register:40f0:8", ["const:c49078:8", "const:4:8"]]
+ 00c49078 ["CALLIND", null, ["register:0:8"]]
- 00c4573c bytes 00013fd6
+ 00c49078 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f39d8cdd0ee39f2fd0491d7737c0d91"></a>

### [`00c4587c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md) → [`00c491b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c491b8.md) FUN_00c491b8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c458c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c458c8) · [`00c458ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c458ec) · [`00c45930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c45930)
- 新版 [`00c49204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c491b8.md#insn-00c49204) · [`00c49228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c491b8.md#insn-00c49228) · [`00c4926c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c491b8.md#insn-00c4926c)

~~~diff
- 00c458c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c458c8 ["INT_ADD", "register:40f0:8", ["const:c458c8:8", "const:4:8"]]
- 00c458c8 ["CALLIND", null, ["register:0:8"]]
+ 00c49204 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49204 ["INT_ADD", "register:40f0:8", ["const:c49204:8", "const:4:8"]]
+ 00c49204 ["CALLIND", null, ["register:0:8"]]
- 00c458c8 bytes 00013fd6
+ 00c49204 bytes 00013fd6
- 00c458ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c458ec ["INT_ADD", "register:40f0:8", ["const:c458ec:8", "const:4:8"]]
- 00c458ec ["CALLIND", null, ["register:0:8"]]
+ 00c49228 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49228 ["INT_ADD", "register:40f0:8", ["const:c49228:8", "const:4:8"]]
+ 00c49228 ["CALLIND", null, ["register:0:8"]]
- 00c458ec bytes 00013fd6
+ 00c49228 bytes 00013fd6
- 00c45930 ["INT_ADD", "register:40f0:8", ["const:c45930:8", "const:4:8"]]
- 00c45930 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4926c ["INT_ADD", "register:40f0:8", ["const:c4926c:8", "const:4:8"]]
+ 00c4926c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c45930 bytes a8560094
+ 00c4926c bytes a1560094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18eb97af9cd94f36ec4cf11c1a044414"></a>

### [`00c45a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md) → [`00c493a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c493a0.md) FUN_00c493a0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45aac) · [`00c45ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45ad0) · [`00c45b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45b0c)
- 新版 [`00c493e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c493a0.md#insn-00c493e8) · [`00c4940c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c493a0.md#insn-00c4940c) · [`00c49448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c493a0.md#insn-00c49448)

~~~diff
- 00c45aac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45aac ["INT_ADD", "register:40f0:8", ["const:c45aac:8", "const:4:8"]]
- 00c45aac ["CALLIND", null, ["register:0:8"]]
+ 00c493e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c493e8 ["INT_ADD", "register:40f0:8", ["const:c493e8:8", "const:4:8"]]
+ 00c493e8 ["CALLIND", null, ["register:0:8"]]
- 00c45aac bytes 00013fd6
+ 00c493e8 bytes 00013fd6
- 00c45ad0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45ad0 ["INT_ADD", "register:40f0:8", ["const:c45ad0:8", "const:4:8"]]
- 00c45ad0 ["CALLIND", null, ["register:0:8"]]
+ 00c4940c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4940c ["INT_ADD", "register:40f0:8", ["const:c4940c:8", "const:4:8"]]
+ 00c4940c ["CALLIND", null, ["register:0:8"]]
- 00c45ad0 bytes 00013fd6
+ 00c4940c bytes 00013fd6
- 00c45b0c ["INT_ADD", "register:40f0:8", ["const:c45b0c:8", "const:4:8"]]
- 00c45b0c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49448 ["INT_ADD", "register:40f0:8", ["const:c49448:8", "const:4:8"]]
+ 00c49448 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c45b0c bytes 31560094
+ 00c49448 bytes 2a560094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e36768fe82716eb830918a8701bf9d43"></a>

### [`00c45dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md) → [`00c49700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49700.md) FUN_00c49700

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e10) · [`00c45e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e34) · [`00c45e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e78)
- 新版 [`00c4974c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49700.md#insn-00c4974c) · [`00c49770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49700.md#insn-00c49770) · [`00c497b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49700.md#insn-00c497b4)

~~~diff
- 00c45e10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45e10 ["INT_ADD", "register:40f0:8", ["const:c45e10:8", "const:4:8"]]
- 00c45e10 ["CALLIND", null, ["register:0:8"]]
+ 00c4974c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4974c ["INT_ADD", "register:40f0:8", ["const:c4974c:8", "const:4:8"]]
+ 00c4974c ["CALLIND", null, ["register:0:8"]]
- 00c45e10 bytes 00013fd6
+ 00c4974c bytes 00013fd6
- 00c45e34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45e34 ["INT_ADD", "register:40f0:8", ["const:c45e34:8", "const:4:8"]]
- 00c45e34 ["CALLIND", null, ["register:0:8"]]
+ 00c49770 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49770 ["INT_ADD", "register:40f0:8", ["const:c49770:8", "const:4:8"]]
+ 00c49770 ["CALLIND", null, ["register:0:8"]]
- 00c45e34 bytes 00013fd6
+ 00c49770 bytes 00013fd6
- 00c45e78 ["INT_ADD", "register:40f0:8", ["const:c45e78:8", "const:4:8"]]
- 00c45e78 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c497b4 ["INT_ADD", "register:40f0:8", ["const:c497b4:8", "const:4:8"]]
+ 00c497b4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c45e78 bytes 56550094
+ 00c497b4 bytes 4f550094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2092f0e38cb67be59ddec37e809dde69"></a>

### [`00c460f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md) → [`00c49a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49a34.md) FUN_00c49a34

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c46148) · [`00c46194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c46194) · [`00c461f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c461f4)
- 新版 [`00c49a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49a34.md#insn-00c49a84) · [`00c49ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49a34.md#insn-00c49ad0) · [`00c49b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49a34.md#insn-00c49b30)

~~~diff
- 00c46148 ["INT_ADD", "register:40f0:8", ["const:c46148:8", "const:4:8"]]
- 00c46148 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49a84 ["INT_ADD", "register:40f0:8", ["const:c49a84:8", "const:4:8"]]
+ 00c49a84 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c46148 bytes a2540094
+ 00c49a84 bytes 9b540094
- 00c46194 ["INT_ADD", "register:40f0:8", ["const:c46194:8", "const:4:8"]]
- 00c46194 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49ad0 ["INT_ADD", "register:40f0:8", ["const:c49ad0:8", "const:4:8"]]
+ 00c49ad0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c46194 bytes 8f540094
+ 00c49ad0 bytes 88540094
- 00c461f4 ["INT_ADD", "register:40f0:8", ["const:c461f4:8", "const:4:8"]]
- 00c461f4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49b30 ["INT_ADD", "register:40f0:8", ["const:c49b30:8", "const:4:8"]]
+ 00c49b30 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c461f4 bytes 77540094
+ 00c49b30 bytes 70540094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-753781a16005e6ae7b1d5e7d86a0400e"></a>

### [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) → [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) FUN_00c49d94

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`00c460f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md) [`00c46860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md) [`00c4698c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md) [`00c49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md) [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 15件 [`00c49a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49a34.md) [`00c4a19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a19c.md) [`00c4a2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a2c8.md) [`00c4d6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d6c0.md) [`00c4db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4db10.md) · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c464e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c464e8) · [`00c46538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c46538) · [`00c4655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c4655c)
- 新版 [`00c49e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md#insn-00c49e24) · [`00c49e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md#insn-00c49e74) · [`00c49e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md#insn-00c49e98)

~~~diff
- 00c464e8 ["INT_ADD", "register:40f0:8", ["const:c464e8:8", "const:4:8"]]
- 00c464e8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c49e24 ["INT_ADD", "register:40f0:8", ["const:c49e24:8", "const:4:8"]]
+ 00c49e24 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c464e8 bytes ba530094
+ 00c49e24 bytes b3530094
- 00c46538 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46538 ["INT_ADD", "register:40f0:8", ["const:c46538:8", "const:4:8"]]
- 00c46538 ["CALLIND", null, ["register:0:8"]]
+ 00c49e74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49e74 ["INT_ADD", "register:40f0:8", ["const:c49e74:8", "const:4:8"]]
+ 00c49e74 ["CALLIND", null, ["register:0:8"]]
- 00c46538 bytes 00013fd6
+ 00c49e74 bytes 00013fd6
- 00c4655c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4655c ["INT_ADD", "register:40f0:8", ["const:c4655c:8", "const:4:8"]]
- 00c4655c ["CALLIND", null, ["register:0:8"]]
+ 00c49e98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49e98 ["INT_ADD", "register:40f0:8", ["const:c49e98:8", "const:4:8"]]
+ 00c49e98 ["CALLIND", null, ["register:0:8"]]
- 00c4655c bytes 00013fd6
+ 00c49e98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-873eac5145066da31bbe454155de2791"></a>

### [`00c46688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md) → [`00c49fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49fc4.md) FUN_00c49fc4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c466d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c466d4) · [`00c46720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c46720) · [`00c46784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c46784)
- 新版 [`00c4a010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49fc4.md#insn-00c4a010) · [`00c4a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49fc4.md#insn-00c4a05c) · [`00c4a0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49fc4.md#insn-00c4a0c0)

~~~diff
- 00c466d4 ["INT_ADD", "register:40f0:8", ["const:c466d4:8", "const:4:8"]]
- 00c466d4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a010 ["INT_ADD", "register:40f0:8", ["const:c4a010:8", "const:4:8"]]
+ 00c4a010 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c466d4 bytes 3f530094
+ 00c4a010 bytes 38530094
- 00c46720 ["INT_ADD", "register:40f0:8", ["const:c46720:8", "const:4:8"]]
- 00c46720 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a05c ["INT_ADD", "register:40f0:8", ["const:c4a05c:8", "const:4:8"]]
+ 00c4a05c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c46720 bytes 2c530094
+ 00c4a05c bytes 25530094
- 00c46784 ["INT_ADD", "register:40f0:8", ["const:c46784:8", "const:4:8"]]
- 00c46784 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a0c0 ["INT_ADD", "register:40f0:8", ["const:c4a0c0:8", "const:4:8"]]
+ 00c4a0c0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c46784 bytes 13530094
+ 00c4a0c0 bytes 0c530094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c42c4c55bd6fbd16b142584c4ec95c83"></a>

### [`00c46860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md) → [`00c4a19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a19c.md) FUN_00c4a19c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c4688c) · [`00c468b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c468b0) · [`00c468e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c468e8)
- 新版 [`00c4a1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a19c.md#insn-00c4a1c8) · [`00c4a1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a19c.md#insn-00c4a1ec) · [`00c4a224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a19c.md#insn-00c4a224)

~~~diff
- 00c4688c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4688c ["INT_ADD", "register:40f0:8", ["const:c4688c:8", "const:4:8"]]
- 00c4688c ["CALLIND", null, ["register:0:8"]]
+ 00c4a1c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a1c8 ["INT_ADD", "register:40f0:8", ["const:c4a1c8:8", "const:4:8"]]
+ 00c4a1c8 ["CALLIND", null, ["register:0:8"]]
- 00c4688c bytes 00013fd6
+ 00c4a1c8 bytes 00013fd6
- 00c468b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c468b0 ["INT_ADD", "register:40f0:8", ["const:c468b0:8", "const:4:8"]]
- 00c468b0 ["CALLIND", null, ["register:0:8"]]
+ 00c4a1ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a1ec ["INT_ADD", "register:40f0:8", ["const:c4a1ec:8", "const:4:8"]]
+ 00c4a1ec ["CALLIND", null, ["register:0:8"]]
- 00c468b0 bytes 00013fd6
+ 00c4a1ec bytes 00013fd6
- 00c468e8 ["INT_ADD", "register:40f0:8", ["const:c468e8:8", "const:4:8"]]
- 00c468e8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a224 ["INT_ADD", "register:40f0:8", ["const:c4a224:8", "const:4:8"]]
+ 00c4a224 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c468e8 bytes ba520094
+ 00c4a224 bytes b3520094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba868e9d048766c3cd60db7d46f5c82c"></a>

### [`00c4698c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md) → [`00c4a2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a2c8.md) FUN_00c4a2c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c469dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c469dc) · [`00c46a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c46a10) · [`00c46a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c46a34)
- 新版 [`00c4a318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a2c8.md#insn-00c4a318) · [`00c4a34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a2c8.md#insn-00c4a34c) · [`00c4a370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a2c8.md#insn-00c4a370)

~~~diff
- 00c469dc ["INT_ADD", "register:40f0:8", ["const:c469dc:8", "const:4:8"]]
- 00c469dc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a318 ["INT_ADD", "register:40f0:8", ["const:c4a318:8", "const:4:8"]]
+ 00c4a318 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c469dc bytes 7d520094
+ 00c4a318 bytes 76520094
- 00c46a10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46a10 ["INT_ADD", "register:40f0:8", ["const:c46a10:8", "const:4:8"]]
- 00c46a10 ["CALLIND", null, ["register:0:8"]]
+ 00c4a34c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a34c ["INT_ADD", "register:40f0:8", ["const:c4a34c:8", "const:4:8"]]
+ 00c4a34c ["CALLIND", null, ["register:0:8"]]
- 00c46a10 bytes 00013fd6
+ 00c4a34c bytes 00013fd6
- 00c46a34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46a34 ["INT_ADD", "register:40f0:8", ["const:c46a34:8", "const:4:8"]]
- 00c46a34 ["CALLIND", null, ["register:0:8"]]
+ 00c4a370 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a370 ["INT_ADD", "register:40f0:8", ["const:c4a370:8", "const:4:8"]]
+ 00c4a370 ["CALLIND", null, ["register:0:8"]]
- 00c46a34 bytes 00013fd6
+ 00c4a370 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f60360578c47736cd35aa626a928d48"></a>

### [`00c46b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md) → [`00c4a4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a4a8.md) FUN_00c4a4a8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46bb4) · [`00c46bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46bd8) · [`00c46c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46c14)
- 新版 [`00c4a4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a4a8.md#insn-00c4a4f0) · [`00c4a514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a4a8.md#insn-00c4a514) · [`00c4a550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a4a8.md#insn-00c4a550)

~~~diff
- 00c46bb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46bb4 ["INT_ADD", "register:40f0:8", ["const:c46bb4:8", "const:4:8"]]
- 00c46bb4 ["CALLIND", null, ["register:0:8"]]
+ 00c4a4f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a4f0 ["INT_ADD", "register:40f0:8", ["const:c4a4f0:8", "const:4:8"]]
+ 00c4a4f0 ["CALLIND", null, ["register:0:8"]]
- 00c46bb4 bytes 00013fd6
+ 00c4a4f0 bytes 00013fd6
- 00c46bd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46bd8 ["INT_ADD", "register:40f0:8", ["const:c46bd8:8", "const:4:8"]]
- 00c46bd8 ["CALLIND", null, ["register:0:8"]]
+ 00c4a514 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a514 ["INT_ADD", "register:40f0:8", ["const:c4a514:8", "const:4:8"]]
+ 00c4a514 ["CALLIND", null, ["register:0:8"]]
- 00c46bd8 bytes 00013fd6
+ 00c4a514 bytes 00013fd6
- 00c46c14 ["INT_ADD", "register:40f0:8", ["const:c46c14:8", "const:4:8"]]
- 00c46c14 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a550 ["INT_ADD", "register:40f0:8", ["const:c4a550:8", "const:4:8"]]
+ 00c4a550 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c46c14 bytes ef510094
+ 00c4a550 bytes e8510094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38529c55ddfd49376d8707338babf635"></a>

### [`00c47018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md) → [`00c4a954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a954.md) FUN_00c4a954

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4706c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c4706c) · [`00c47088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c47088) · [`00c470c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c470c8)
- 新版 [`00c4a9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a954.md#insn-00c4a9a8) · [`00c4a9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a954.md#insn-00c4a9c4) · [`00c4aa04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4a954.md#insn-00c4aa04)

~~~diff
- 00c4706c ["INT_ADD", "register:40f0:8", ["const:c4706c:8", "const:4:8"]]
- 00c4706c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4a9a8 ["INT_ADD", "register:40f0:8", ["const:c4a9a8:8", "const:4:8"]]
+ 00c4a9a8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4706c bytes d9500094
+ 00c4a9a8 bytes d2500094
- 00c47088 ["INT_ADD", "register:40f0:8", ["const:c47088:8", "const:4:8"]]
- 00c47088 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4a9c4 ["INT_ADD", "register:40f0:8", ["const:c4a9c4:8", "const:4:8"]]
+ 00c4a9c4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c47088 bytes aa480094
+ 00c4a9c4 bytes a3480094
- 00c470c8 ["INT_ADD", "register:40f0:8", ["const:c470c8:8", "const:4:8"]]
- 00c470c8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4aa04 ["INT_ADD", "register:40f0:8", ["const:c4aa04:8", "const:4:8"]]
+ 00c4aa04 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c470c8 bytes c2500094
+ 00c4aa04 bytes bb500094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15918ba5b326901dbff7f9038032de06"></a>

### [`00c4735c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md) → [`00c4ac98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ac98.md) FUN_00c4ac98

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c473b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c473b0) · [`00c473cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c473cc) · [`00c47410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c47410)
- 新版 [`00c4acec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ac98.md#insn-00c4acec) · [`00c4ad08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ac98.md#insn-00c4ad08) · [`00c4ad4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ac98.md#insn-00c4ad4c)

~~~diff
- 00c473b0 ["INT_ADD", "register:40f0:8", ["const:c473b0:8", "const:4:8"]]
- 00c473b0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4acec ["INT_ADD", "register:40f0:8", ["const:c4acec:8", "const:4:8"]]
+ 00c4acec ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c473b0 bytes 08500094
+ 00c4acec bytes 01500094
- 00c473cc ["INT_ADD", "register:40f0:8", ["const:c473cc:8", "const:4:8"]]
- 00c473cc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4ad08 ["INT_ADD", "register:40f0:8", ["const:c4ad08:8", "const:4:8"]]
+ 00c4ad08 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c473cc bytes d9470094
+ 00c4ad08 bytes d2470094
- 00c47410 ["INT_ADD", "register:40f0:8", ["const:c47410:8", "const:4:8"]]
- 00c47410 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4ad4c ["INT_ADD", "register:40f0:8", ["const:c4ad4c:8", "const:4:8"]]
+ 00c4ad4c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c47410 bytes f04f0094
+ 00c4ad4c bytes e94f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f906e19a6c8020ce2590afd3a1694c3"></a>

### [`00c48100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md) → [`00c4ba3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4ba3c.md) FUN_00c4ba3c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c48160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c48160) · [`00c481b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c481b8) · [`00c481d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c481d4)
- 新版 [`00c4ba9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4ba3c.md#insn-00c4ba9c) · [`00c4baf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4ba3c.md#insn-00c4baf4) · [`00c4bb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4ba3c.md#insn-00c4bb10)

~~~diff
- 00c48160 ["INT_ADD", "register:40f0:8", ["const:c48160:8", "const:4:8"]]
- 00c48160 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4ba9c ["INT_ADD", "register:40f0:8", ["const:c4ba9c:8", "const:4:8"]]
+ 00c4ba9c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c48160 bytes 9c4c0094
+ 00c4ba9c bytes 954c0094
- 00c481b8 ["INT_ADD", "register:40f0:8", ["const:c481b8:8", "const:4:8"]]
- 00c481b8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4baf4 ["INT_ADD", "register:40f0:8", ["const:c4baf4:8", "const:4:8"]]
+ 00c4baf4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c481b8 bytes 864c0094
+ 00c4baf4 bytes 7f4c0094
- 00c481d4 ["INT_ADD", "register:40f0:8", ["const:c481d4:8", "const:4:8"]]
- 00c481d4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4bb10 ["INT_ADD", "register:40f0:8", ["const:c4bb10:8", "const:4:8"]]
+ 00c4bb10 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c481d4 bytes 57440094
+ 00c4bb10 bytes 50440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3993ffd996fcc67165e8f736821bcb5"></a>

### [`00c48a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md) → [`00c4c370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c370.md) FUN_00c4c370

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c48a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48a78) · [`00c48ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48ab4) · [`00c48ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48ad8)
- 新版 [`00c4c3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c370.md#insn-00c4c3b4) · [`00c4c3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c370.md#insn-00c4c3f0) · [`00c4c414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c370.md#insn-00c4c414)

~~~diff
- 00c48a78 ["INT_ADD", "register:40f0:8", ["const:c48a78:8", "const:4:8"]]
- 00c48a78 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4c3b4 ["INT_ADD", "register:40f0:8", ["const:c4c3b4:8", "const:4:8"]]
+ 00c4c3b4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c48a78 bytes 564a0094
+ 00c4c3b4 bytes 4f4a0094
- 00c48ab4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c48ab4 ["INT_ADD", "register:40f0:8", ["const:c48ab4:8", "const:4:8"]]
- 00c48ab4 ["CALLIND", null, ["register:0:8"]]
+ 00c4c3f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4c3f0 ["INT_ADD", "register:40f0:8", ["const:c4c3f0:8", "const:4:8"]]
+ 00c4c3f0 ["CALLIND", null, ["register:0:8"]]
- 00c48ab4 bytes 00013fd6
+ 00c4c3f0 bytes 00013fd6
- 00c48ad8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c48ad8 ["INT_ADD", "register:40f0:8", ["const:c48ad8:8", "const:4:8"]]
- 00c48ad8 ["CALLIND", null, ["register:0:8"]]
+ 00c4c414 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4c414 ["INT_ADD", "register:40f0:8", ["const:c4c414:8", "const:4:8"]]
+ 00c4c414 ["CALLIND", null, ["register:0:8"]]
- 00c48ad8 bytes 00013fd6
+ 00c4c414 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3cd6faf3c6f9aeaf6e64838da359fb3d"></a>

### [`00c49610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md) → [`00c4cf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cf4c.md) FUN_00c4cf4c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c49658) · [`00c496c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c496c0) · [`00c496dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c496dc)
- 新版 [`00c4cf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cf4c.md#insn-00c4cf94) · [`00c4cffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cf4c.md#insn-00c4cffc) · [`00c4d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cf4c.md#insn-00c4d018)

~~~diff
- 00c49658 ["INT_ADD", "register:40f0:8", ["const:c49658:8", "const:4:8"]]
- 00c49658 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4cf94 ["INT_ADD", "register:40f0:8", ["const:c4cf94:8", "const:4:8"]]
+ 00c4cf94 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49658 bytes 5e470094
+ 00c4cf94 bytes 57470094
- 00c496c0 ["INT_ADD", "register:40f0:8", ["const:c496c0:8", "const:4:8"]]
- 00c496c0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4cffc ["INT_ADD", "register:40f0:8", ["const:c4cffc:8", "const:4:8"]]
+ 00c4cffc ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c496c0 bytes 44470094
+ 00c4cffc bytes 3d470094
- 00c496dc ["INT_ADD", "register:40f0:8", ["const:c496dc:8", "const:4:8"]]
- 00c496dc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4d018 ["INT_ADD", "register:40f0:8", ["const:c4d018:8", "const:4:8"]]
+ 00c4d018 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c496dc bytes 153f0094
+ 00c4d018 bytes 0e3f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb036230963f74d68b5d6f22d6abb161"></a>

### [`00c49800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md) → [`00c4d13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d13c.md) FUN_00c4d13c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4986c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c4986c) · [`00c498c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c498c4) · [`00c49924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c49924)
- 新版 [`00c4d1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d13c.md#insn-00c4d1a8) · [`00c4d200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d13c.md#insn-00c4d200) · [`00c4d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d13c.md#insn-00c4d260)

~~~diff
- 00c4986c ["INT_ADD", "register:40f0:8", ["const:c4986c:8", "const:4:8"]]
- 00c4986c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d1a8 ["INT_ADD", "register:40f0:8", ["const:c4d1a8:8", "const:4:8"]]
+ 00c4d1a8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4986c bytes d9460094
+ 00c4d1a8 bytes d2460094
- 00c498c4 ["INT_ADD", "register:40f0:8", ["const:c498c4:8", "const:4:8"]]
- 00c498c4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d200 ["INT_ADD", "register:40f0:8", ["const:c4d200:8", "const:4:8"]]
+ 00c4d200 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c498c4 bytes c3460094
+ 00c4d200 bytes bc460094
- 00c49924 ["INT_ADD", "register:40f0:8", ["const:c49924:8", "const:4:8"]]
- 00c49924 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d260 ["INT_ADD", "register:40f0:8", ["const:c4d260:8", "const:4:8"]]
+ 00c4d260 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49924 bytes ab460094
+ 00c4d260 bytes a4460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9c8bd0bb9f7f814398c76b14db18cc7"></a>

### [`00c49abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49abc.md) → [`00c4d3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d3f8.md) FUN_00c4d3f8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49abc.md#insn-00c49ae0)
- 新版 [`00c4d41c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d3f8.md#insn-00c4d41c)

~~~diff
- 00c49ae0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49ae0 ["INT_ADD", "register:40f0:8", ["const:c49ae0:8", "const:4:8"]]
- 00c49ae0 ["CALLIND", null, ["register:0:8"]]
+ 00c4d41c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d41c ["INT_ADD", "register:40f0:8", ["const:c4d41c:8", "const:4:8"]]
+ 00c4d41c ["CALLIND", null, ["register:0:8"]]
- 00c49ae0 bytes 00013fd6
+ 00c4d41c bytes 00013fd6
~~~


<a id="compare-124270594d5de0355945f689c9e15a35"></a>

### [`00c49b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md) → [`00c4d468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d468.md) FUN_00c4d468

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49b50) · [`00c49b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49b74) · [`00c49ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49ba0)
- 新版 [`00c4d48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d468.md#insn-00c4d48c) · [`00c4d4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d468.md#insn-00c4d4b0) · [`00c4d4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d468.md#insn-00c4d4dc)

~~~diff
- 00c49b50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49b50 ["INT_ADD", "register:40f0:8", ["const:c49b50:8", "const:4:8"]]
- 00c49b50 ["CALLIND", null, ["register:0:8"]]
+ 00c4d48c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d48c ["INT_ADD", "register:40f0:8", ["const:c4d48c:8", "const:4:8"]]
+ 00c4d48c ["CALLIND", null, ["register:0:8"]]
- 00c49b50 bytes 00013fd6
+ 00c4d48c bytes 00013fd6
- 00c49b74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49b74 ["INT_ADD", "register:40f0:8", ["const:c49b74:8", "const:4:8"]]
- 00c49b74 ["CALLIND", null, ["register:0:8"]]
+ 00c4d4b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d4b0 ["INT_ADD", "register:40f0:8", ["const:c4d4b0:8", "const:4:8"]]
+ 00c4d4b0 ["CALLIND", null, ["register:0:8"]]
- 00c49b74 bytes 00013fd6
+ 00c4d4b0 bytes 00013fd6
- 00c49ba0 ["INT_ADD", "register:40f0:8", ["const:c49ba0:8", "const:4:8"]]
- 00c49ba0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d4dc ["INT_ADD", "register:40f0:8", ["const:c4d4dc:8", "const:4:8"]]
+ 00c4d4dc ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49ba0 bytes 0c460094
+ 00c4d4dc bytes 05460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5625d4329ea1e3edc72788a689db0ce0"></a>

### [`00c49c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md) → [`00c4d584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d584.md) FUN_00c4d584

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49c6c) · [`00c49c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49c90) · [`00c49ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49ccc)
- 新版 [`00c4d5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d584.md#insn-00c4d5a8) · [`00c4d5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d584.md#insn-00c4d5cc) · [`00c4d608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d584.md#insn-00c4d608)

~~~diff
- 00c49c6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49c6c ["INT_ADD", "register:40f0:8", ["const:c49c6c:8", "const:4:8"]]
- 00c49c6c ["CALLIND", null, ["register:0:8"]]
+ 00c4d5a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d5a8 ["INT_ADD", "register:40f0:8", ["const:c4d5a8:8", "const:4:8"]]
+ 00c4d5a8 ["CALLIND", null, ["register:0:8"]]
- 00c49c6c bytes 00013fd6
+ 00c4d5a8 bytes 00013fd6
- 00c49c90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49c90 ["INT_ADD", "register:40f0:8", ["const:c49c90:8", "const:4:8"]]
- 00c49c90 ["CALLIND", null, ["register:0:8"]]
+ 00c4d5cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d5cc ["INT_ADD", "register:40f0:8", ["const:c4d5cc:8", "const:4:8"]]
+ 00c4d5cc ["CALLIND", null, ["register:0:8"]]
- 00c49c90 bytes 00013fd6
+ 00c4d5cc bytes 00013fd6
- 00c49ccc ["INT_ADD", "register:40f0:8", ["const:c49ccc:8", "const:4:8"]]
- 00c49ccc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d608 ["INT_ADD", "register:40f0:8", ["const:c4d608:8", "const:4:8"]]
+ 00c4d608 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49ccc bytes c1450094
+ 00c4d608 bytes ba450094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72fed75fc801bb1399535877bfde2428"></a>

### [`00c49d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md) → [`00c4d640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d640.md) FUN_00c4d640

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md#insn-00c49d30) · [`00c49d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md#insn-00c49d54)
- 新版 [`00c4d66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d640.md#insn-00c4d66c) · [`00c4d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d640.md#insn-00c4d690)

~~~diff
- 00c49d30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49d30 ["INT_ADD", "register:40f0:8", ["const:c49d30:8", "const:4:8"]]
- 00c49d30 ["CALLIND", null, ["register:0:8"]]
+ 00c4d66c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d66c ["INT_ADD", "register:40f0:8", ["const:c4d66c:8", "const:4:8"]]
+ 00c4d66c ["CALLIND", null, ["register:0:8"]]
- 00c49d30 bytes 00013fd6
+ 00c4d66c bytes 00013fd6
- 00c49d54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49d54 ["INT_ADD", "register:40f0:8", ["const:c49d54:8", "const:4:8"]]
- 00c49d54 ["CALLIND", null, ["register:0:8"]]
+ 00c4d690 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d690 ["INT_ADD", "register:40f0:8", ["const:c4d690:8", "const:4:8"]]
+ 00c4d690 ["CALLIND", null, ["register:0:8"]]
- 00c49d54 bytes 00013fd6
+ 00c4d690 bytes 00013fd6
~~~


<a id="compare-8c258cf25e7e615acca283e937da1af8"></a>

### [`00c49fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md) → [`00c4d904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d904.md) FUN_00c4d904

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c49fe8) · [`00c4a014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c4a014) · [`00c4a054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c4a054)
- 新版 [`00c4d924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d904.md#insn-00c4d924) · [`00c4d950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d904.md#insn-00c4d950) · [`00c4d990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d904.md#insn-00c4d990)

~~~diff
- 00c49fe8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49fe8 ["INT_ADD", "register:40f0:8", ["const:c49fe8:8", "const:4:8"]]
- 00c49fe8 ["CALLIND", null, ["register:0:8"]]
+ 00c4d924 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d924 ["INT_ADD", "register:40f0:8", ["const:c4d924:8", "const:4:8"]]
+ 00c4d924 ["CALLIND", null, ["register:0:8"]]
- 00c49fe8 bytes 00013fd6
+ 00c4d924 bytes 00013fd6
- 00c4a014 ["INT_ADD", "register:40f0:8", ["const:c4a014:8", "const:4:8"]]
- 00c4a014 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d950 ["INT_ADD", "register:40f0:8", ["const:c4d950:8", "const:4:8"]]
+ 00c4d950 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a014 bytes ef440094
+ 00c4d950 bytes e8440094
- 00c4a054 ["INT_ADD", "register:40f0:8", ["const:c4a054:8", "const:4:8"]]
- 00c4a054 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c4d990 ["INT_ADD", "register:40f0:8", ["const:c4d990:8", "const:4:8"]]
+ 00c4d990 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4a054 bytes 07490094
+ 00c4d990 bytes 00490094
~~~


<a id="compare-5c765c4be6a5f654734d2fed689d3f32"></a>

### [`00c4a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md) → [`00c4d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d9b0.md) FUN_00c4d9b0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c4db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4db10.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a0bc) · [`00c4a12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a12c) · [`00c4a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a148)
- 新版 [`00c4d9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d9b0.md#insn-00c4d9f8) · [`00c4da68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d9b0.md#insn-00c4da68) · [`00c4da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d9b0.md#insn-00c4da84)

~~~diff
- 00c4a0bc ["INT_ADD", "register:40f0:8", ["const:c4a0bc:8", "const:4:8"]]
- 00c4a0bc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d9f8 ["INT_ADD", "register:40f0:8", ["const:c4d9f8:8", "const:4:8"]]
+ 00c4d9f8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a0bc bytes c5440094
+ 00c4d9f8 bytes be440094
- 00c4a12c ["INT_ADD", "register:40f0:8", ["const:c4a12c:8", "const:4:8"]]
- 00c4a12c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4da68 ["INT_ADD", "register:40f0:8", ["const:c4da68:8", "const:4:8"]]
+ 00c4da68 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a12c bytes a9440094
+ 00c4da68 bytes a2440094
- 00c4a148 ["INT_ADD", "register:40f0:8", ["const:c4a148:8", "const:4:8"]]
- 00c4a148 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4da84 ["INT_ADD", "register:40f0:8", ["const:c4da84:8", "const:4:8"]]
+ 00c4da84 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c4a148 bytes 7a3c0094
+ 00c4da84 bytes 733c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8490170186acd92287f951034a17e39"></a>

### [`00c4a534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md) → [`00c4de70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4de70.md) FUN_00c4de70

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c4db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4db10.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a578) · [`00c4a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a5b4) · [`00c4a5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a5e4)
- 新版 [`00c4deb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4de70.md#insn-00c4deb4) · [`00c4def0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4de70.md#insn-00c4def0) · [`00c4df20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4de70.md#insn-00c4df20)

~~~diff
- 00c4a578 ["INT_ADD", "register:40f0:8", ["const:c4a578:8", "const:4:8"]]
- 00c4a578 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4deb4 ["INT_ADD", "register:40f0:8", ["const:c4deb4:8", "const:4:8"]]
+ 00c4deb4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a578 bytes 96430094
+ 00c4deb4 bytes 8f430094
- 00c4a5b4 ["INT_ADD", "register:40f0:8", ["const:c4a5b4:8", "const:4:8"]]
- 00c4a5b4 ["CALL", null, ["callee:00c4db10:8"]]
+ 00c4def0 ["INT_ADD", "register:40f0:8", ["const:c4def0:8", "const:4:8"]]
+ 00c4def0 ["CALL", null, ["callee:00c4db10:8"]]
- 00c4a5b4 bytes 08ffff97
+ 00c4def0 bytes 08ffff97
- 00c4a5e4 ["INT_ADD", "register:40f0:8", ["const:c4a5e4:8", "const:4:8"]]
- 00c4a5e4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4df20 ["INT_ADD", "register:40f0:8", ["const:c4df20:8", "const:4:8"]]
+ 00c4df20 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a5e4 bytes 7b430094
+ 00c4df20 bytes 74430094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85c47546b186ddcfe56005c6c56dc535"></a>

### [`00c4a638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md) → [`00c4df74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4df74.md) FUN_00c4df74

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a688) · [`00c4a6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a6bc) · [`00c4a6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a6e0)
- 新版 [`00c4dfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4df74.md#insn-00c4dfc4) · [`00c4dff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4df74.md#insn-00c4dff8) · [`00c4e01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4df74.md#insn-00c4e01c)

~~~diff
- 00c4a688 ["INT_ADD", "register:40f0:8", ["const:c4a688:8", "const:4:8"]]
- 00c4a688 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4dfc4 ["INT_ADD", "register:40f0:8", ["const:c4dfc4:8", "const:4:8"]]
+ 00c4dfc4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a688 bytes 52430094
+ 00c4dfc4 bytes 4b430094
- 00c4a6bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4a6bc ["INT_ADD", "register:40f0:8", ["const:c4a6bc:8", "const:4:8"]]
- 00c4a6bc ["CALLIND", null, ["register:0:8"]]
+ 00c4dff8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4dff8 ["INT_ADD", "register:40f0:8", ["const:c4dff8:8", "const:4:8"]]
+ 00c4dff8 ["CALLIND", null, ["register:0:8"]]
- 00c4a6bc bytes 00013fd6
+ 00c4dff8 bytes 00013fd6
- 00c4a6e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4a6e0 ["INT_ADD", "register:40f0:8", ["const:c4a6e0:8", "const:4:8"]]
- 00c4a6e0 ["CALLIND", null, ["register:0:8"]]
+ 00c4e01c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e01c ["INT_ADD", "register:40f0:8", ["const:c4e01c:8", "const:4:8"]]
+ 00c4e01c ["CALLIND", null, ["register:0:8"]]
- 00c4a6e0 bytes 00013fd6
+ 00c4e01c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b240dd396a06f8b64d5b6b20d2f4a6e3"></a>

### [`00c4a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md) → [`00c4e24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e24c.md) FUN_00c4e24c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a958) · [`00c4a9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a9b4) · [`00c4a9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a9d0)
- 新版 [`00c4e294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e24c.md#insn-00c4e294) · [`00c4e2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e24c.md#insn-00c4e2f0) · [`00c4e30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e24c.md#insn-00c4e30c)

~~~diff
- 00c4a958 ["INT_ADD", "register:40f0:8", ["const:c4a958:8", "const:4:8"]]
- 00c4a958 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4e294 ["INT_ADD", "register:40f0:8", ["const:c4e294:8", "const:4:8"]]
+ 00c4e294 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a958 bytes 9e420094
+ 00c4e294 bytes 97420094
- 00c4a9b4 ["INT_ADD", "register:40f0:8", ["const:c4a9b4:8", "const:4:8"]]
- 00c4a9b4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4e2f0 ["INT_ADD", "register:40f0:8", ["const:c4e2f0:8", "const:4:8"]]
+ 00c4e2f0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4a9b4 bytes 87420094
+ 00c4e2f0 bytes 80420094
- 00c4a9d0 ["INT_ADD", "register:40f0:8", ["const:c4a9d0:8", "const:4:8"]]
- 00c4a9d0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c4e30c ["INT_ADD", "register:40f0:8", ["const:c4e30c:8", "const:4:8"]]
+ 00c4e30c ["CALL", null, ["callee:00c5cc50:8"]]
- 00c4a9d0 bytes 583a0094
+ 00c4e30c bytes 513a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cda93421c6164d88cb26dd0ecaa8952"></a>

### [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) → [`00c4eac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md) FUN_00c4eac4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c4aa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md) [`00c4c6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md) · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 2件 [`00c4e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e340.md) [`00c50004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50004.md) · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b1cc) · [`00c4b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b1f0) · [`00c4b24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b24c)
- 新版 [`00c4eb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md#insn-00c4eb08) · [`00c4eb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md#insn-00c4eb2c) · [`00c4eb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md#insn-00c4eb88)

~~~diff
- 00c4b1cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b1cc ["INT_ADD", "register:40f0:8", ["const:c4b1cc:8", "const:4:8"]]
- 00c4b1cc ["CALLIND", null, ["register:0:8"]]
+ 00c4eb08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4eb08 ["INT_ADD", "register:40f0:8", ["const:c4eb08:8", "const:4:8"]]
+ 00c4eb08 ["CALLIND", null, ["register:0:8"]]
- 00c4b1cc bytes 00013fd6
+ 00c4eb08 bytes 00013fd6
- 00c4b1f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b1f0 ["INT_ADD", "register:40f0:8", ["const:c4b1f0:8", "const:4:8"]]
- 00c4b1f0 ["CALLIND", null, ["register:0:8"]]
+ 00c4eb2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4eb2c ["INT_ADD", "register:40f0:8", ["const:c4eb2c:8", "const:4:8"]]
+ 00c4eb2c ["CALLIND", null, ["register:0:8"]]
- 00c4b1f0 bytes 00013fd6
+ 00c4eb2c bytes 00013fd6
- 00c4b24c ["INT_ADD", "register:40f0:8", ["const:c4b24c:8", "const:4:8"]]
- 00c4b24c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4eb88 ["INT_ADD", "register:40f0:8", ["const:c4eb88:8", "const:4:8"]]
+ 00c4eb88 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4b24c bytes 61400094
+ 00c4eb88 bytes 5a400094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1809608925eeeba216dc5dd5ef21b8dd"></a>

### [`00c4b348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md) → [`00c4ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4ec84.md) FUN_00c4ec84

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b394) · [`00c4b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b3c8) · [`00c4b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b3ec)
- 新版 [`00c4ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4ec84.md#insn-00c4ecd0) · [`00c4ed04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4ec84.md#insn-00c4ed04) · [`00c4ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4ec84.md#insn-00c4ed28)

~~~diff
- 00c4b394 ["INT_ADD", "register:40f0:8", ["const:c4b394:8", "const:4:8"]]
- 00c4b394 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4ecd0 ["INT_ADD", "register:40f0:8", ["const:c4ecd0:8", "const:4:8"]]
+ 00c4ecd0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4b394 bytes 0f400094
+ 00c4ecd0 bytes 08400094
- 00c4b3c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b3c8 ["INT_ADD", "register:40f0:8", ["const:c4b3c8:8", "const:4:8"]]
- 00c4b3c8 ["CALLIND", null, ["register:0:8"]]
+ 00c4ed04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ed04 ["INT_ADD", "register:40f0:8", ["const:c4ed04:8", "const:4:8"]]
+ 00c4ed04 ["CALLIND", null, ["register:0:8"]]
- 00c4b3c8 bytes 00013fd6
+ 00c4ed04 bytes 00013fd6
- 00c4b3ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b3ec ["INT_ADD", "register:40f0:8", ["const:c4b3ec:8", "const:4:8"]]
- 00c4b3ec ["CALLIND", null, ["register:0:8"]]
+ 00c4ed28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ed28 ["INT_ADD", "register:40f0:8", ["const:c4ed28:8", "const:4:8"]]
+ 00c4ed28 ["CALLIND", null, ["register:0:8"]]
- 00c4b3ec bytes 00013fd6
+ 00c4ed28 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fac5c7a524549c3259a1f108d4cd70c4"></a>

### [`00c4b594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md) → [`00c4eed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eed0.md) FUN_00c4eed0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b5dc) · [`00c4b614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b614) · [`00c4b638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b638)
- 新版 [`00c4ef18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eed0.md#insn-00c4ef18) · [`00c4ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eed0.md#insn-00c4ef50) · [`00c4ef74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eed0.md#insn-00c4ef74)

~~~diff
- 00c4b5dc ["INT_ADD", "register:40f0:8", ["const:c4b5dc:8", "const:4:8"]]
- 00c4b5dc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4ef18 ["INT_ADD", "register:40f0:8", ["const:c4ef18:8", "const:4:8"]]
+ 00c4ef18 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4b5dc bytes 7d3f0094
+ 00c4ef18 bytes 763f0094
- 00c4b614 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b614 ["INT_ADD", "register:40f0:8", ["const:c4b614:8", "const:4:8"]]
- 00c4b614 ["CALLIND", null, ["register:0:8"]]
+ 00c4ef50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ef50 ["INT_ADD", "register:40f0:8", ["const:c4ef50:8", "const:4:8"]]
+ 00c4ef50 ["CALLIND", null, ["register:0:8"]]
- 00c4b614 bytes 00013fd6
+ 00c4ef50 bytes 00013fd6
- 00c4b638 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b638 ["INT_ADD", "register:40f0:8", ["const:c4b638:8", "const:4:8"]]
- 00c4b638 ["CALLIND", null, ["register:0:8"]]
+ 00c4ef74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ef74 ["INT_ADD", "register:40f0:8", ["const:c4ef74:8", "const:4:8"]]
+ 00c4ef74 ["CALLIND", null, ["register:0:8"]]
- 00c4b638 bytes 00013fd6
+ 00c4ef74 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e39c7f0eda2534d6ba232bd9276e7db3"></a>

### [`00c4b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md) → [`00c4f13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f13c.md) FUN_00c4f13c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b834) · [`00c4b858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b858) · [`00c4b884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b884)
- 新版 [`00c4f170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f13c.md#insn-00c4f170) · [`00c4f194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f13c.md#insn-00c4f194) · [`00c4f1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f13c.md#insn-00c4f1c0)

~~~diff
- 00c4b834 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b834 ["INT_ADD", "register:40f0:8", ["const:c4b834:8", "const:4:8"]]
- 00c4b834 ["CALLIND", null, ["register:0:8"]]
+ 00c4f170 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f170 ["INT_ADD", "register:40f0:8", ["const:c4f170:8", "const:4:8"]]
+ 00c4f170 ["CALLIND", null, ["register:0:8"]]
- 00c4b834 bytes 00013fd6
+ 00c4f170 bytes 00013fd6
- 00c4b858 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b858 ["INT_ADD", "register:40f0:8", ["const:c4b858:8", "const:4:8"]]
- 00c4b858 ["CALLIND", null, ["register:0:8"]]
+ 00c4f194 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f194 ["INT_ADD", "register:40f0:8", ["const:c4f194:8", "const:4:8"]]
+ 00c4f194 ["CALLIND", null, ["register:0:8"]]
- 00c4b858 bytes 00013fd6
+ 00c4f194 bytes 00013fd6
- 00c4b884 ["INT_ADD", "register:40f0:8", ["const:c4b884:8", "const:4:8"]]
- 00c4b884 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f1c0 ["INT_ADD", "register:40f0:8", ["const:c4f1c0:8", "const:4:8"]]
+ 00c4f1c0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4b884 bytes d33e0094
+ 00c4f1c0 bytes cc3e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a75efb17132b42291d6941753ff502d"></a>

### [`00c4b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md) → [`00c4f258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f258.md) FUN_00c4f258

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b96c) · [`00c4b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b9a0) · [`00c4b9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b9c4)
- 新版 [`00c4f2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f258.md#insn-00c4f2a8) · [`00c4f2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f258.md#insn-00c4f2dc) · [`00c4f300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f258.md#insn-00c4f300)

~~~diff
- 00c4b96c ["INT_ADD", "register:40f0:8", ["const:c4b96c:8", "const:4:8"]]
- 00c4b96c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f2a8 ["INT_ADD", "register:40f0:8", ["const:c4f2a8:8", "const:4:8"]]
+ 00c4f2a8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4b96c bytes 993e0094
+ 00c4f2a8 bytes 923e0094
- 00c4b9a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b9a0 ["INT_ADD", "register:40f0:8", ["const:c4b9a0:8", "const:4:8"]]
- 00c4b9a0 ["CALLIND", null, ["register:0:8"]]
+ 00c4f2dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f2dc ["INT_ADD", "register:40f0:8", ["const:c4f2dc:8", "const:4:8"]]
+ 00c4f2dc ["CALLIND", null, ["register:0:8"]]
- 00c4b9a0 bytes 00013fd6
+ 00c4f2dc bytes 00013fd6
- 00c4b9c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b9c4 ["INT_ADD", "register:40f0:8", ["const:c4b9c4:8", "const:4:8"]]
- 00c4b9c4 ["CALLIND", null, ["register:0:8"]]
+ 00c4f300 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f300 ["INT_ADD", "register:40f0:8", ["const:c4f300:8", "const:4:8"]]
+ 00c4f300 ["CALLIND", null, ["register:0:8"]]
- 00c4b9c4 bytes 00013fd6
+ 00c4f300 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fd8c194f822e66166bcf6ec680e08f7"></a>

### [`00c4c060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md) → [`00c4f99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f99c.md) FUN_00c4f99c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4c0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c0a8) · [`00c4c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c10c) · [`00c4c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c160)
- 新版 [`00c4f9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f99c.md#insn-00c4f9e4) · [`00c4fa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f99c.md#insn-00c4fa48) · [`00c4fa9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f99c.md#insn-00c4fa9c)

~~~diff
- 00c4c0a8 ["INT_ADD", "register:40f0:8", ["const:c4c0a8:8", "const:4:8"]]
- 00c4c0a8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f9e4 ["INT_ADD", "register:40f0:8", ["const:c4f9e4:8", "const:4:8"]]
+ 00c4f9e4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c0a8 bytes ca3c0094
+ 00c4f9e4 bytes c33c0094
- 00c4c10c ["INT_ADD", "register:40f0:8", ["const:c4c10c:8", "const:4:8"]]
- 00c4c10c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4fa48 ["INT_ADD", "register:40f0:8", ["const:c4fa48:8", "const:4:8"]]
+ 00c4fa48 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c10c bytes b13c0094
+ 00c4fa48 bytes aa3c0094
- 00c4c160 ["INT_ADD", "register:40f0:8", ["const:c4c160:8", "const:4:8"]]
- 00c4c160 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4fa9c ["INT_ADD", "register:40f0:8", ["const:c4fa9c:8", "const:4:8"]]
+ 00c4fa9c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c160 bytes 9c3c0094
+ 00c4fa9c bytes 953c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fe9cfd3c6c95427b5cbc876956879e8"></a>

### [`00c4c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md) → [`00c50198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50198.md) FUN_00c50198

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c8a0) · [`00c4c8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c8ec) · [`00c4c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c930)
- 新版 [`00c501dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50198.md#insn-00c501dc) · [`00c50228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50198.md#insn-00c50228) · [`00c5026c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50198.md#insn-00c5026c)

~~~diff
- 00c4c8a0 ["INT_ADD", "register:40f0:8", ["const:c4c8a0:8", "const:4:8"]]
- 00c4c8a0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c501dc ["INT_ADD", "register:40f0:8", ["const:c501dc:8", "const:4:8"]]
+ 00c501dc ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c8a0 bytes cc3a0094
+ 00c501dc bytes c53a0094
- 00c4c8ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c8ec ["INT_ADD", "register:40f0:8", ["const:c4c8ec:8", "const:4:8"]]
- 00c4c8ec ["CALLIND", null, ["register:0:8"]]
+ 00c50228 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c50228 ["INT_ADD", "register:40f0:8", ["const:c50228:8", "const:4:8"]]
+ 00c50228 ["CALLIND", null, ["register:0:8"]]
- 00c4c8ec bytes 00013fd6
+ 00c50228 bytes 00013fd6
- 00c4c930 ["INT_ADD", "register:40f0:8", ["const:c4c930:8", "const:4:8"]]
- 00c4c930 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c5026c ["INT_ADD", "register:40f0:8", ["const:c5026c:8", "const:4:8"]]
+ 00c5026c ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4c930 bytes d03e0094
+ 00c5026c bytes c93e0094
~~~


<a id="compare-b04be437a49a992032fc4005493a5455"></a>

### [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) → [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) FUN_00c50278

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) · 呼出先 8件 [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) [`00c503fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md) · 呼出先 8件 [`00c4378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c4378c.md) [`00c43b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43b50.md) [`00c43c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43c84.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c978) · [`00c4c9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c9ac) · [`00c4c9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c9bc)
- 新版 [`00c502b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md#insn-00c502b4) · [`00c502e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md#insn-00c502e8) · [`00c502f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md#insn-00c502f8)

~~~diff
- 00c4c978 ["INT_ADD", "register:40f0:8", ["const:c4c978:8", "const:4:8"]]
- 00c4c978 ["CALL", null, ["callee:00c4378c:8"]]
+ 00c502b4 ["INT_ADD", "register:40f0:8", ["const:c502b4:8", "const:4:8"]]
+ 00c502b4 ["CALL", null, ["callee:00c4378c:8"]]
- 00c4c978 bytes 36cdff97
+ 00c502b4 bytes 36cdff97
- 00c4c9ac ["INT_ADD", "register:40f0:8", ["const:c4c9ac:8", "const:4:8"]]
- 00c4c9ac ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c502e8 ["INT_ADD", "register:40f0:8", ["const:c502e8:8", "const:4:8"]]
+ 00c502e8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c9ac bytes 893a0094
+ 00c502e8 bytes 823a0094
- 00c4c9bc ["INT_ADD", "register:40f0:8", ["const:c4c9bc:8", "const:4:8"]]
- 00c4c9bc ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c502f8 ["INT_ADD", "register:40f0:8", ["const:c502f8:8", "const:4:8"]]
+ 00c502f8 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4c9bc bytes ad3e0094
+ 00c502f8 bytes a63e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f5003fe4cf13e4c53c8a0c4bf0ac72a"></a>

### [`00c4cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md) → [`00c5068c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c5068c.md) FUN_00c5068c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4cd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cd7c) · [`00c4cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cda0) · [`00c4cdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cdcc)
- 新版 [`00c506b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c5068c.md#insn-00c506b8) · [`00c506dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c5068c.md#insn-00c506dc) · [`00c50708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c5068c.md#insn-00c50708)

~~~diff
- 00c4cd7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4cd7c ["INT_ADD", "register:40f0:8", ["const:c4cd7c:8", "const:4:8"]]
- 00c4cd7c ["CALLIND", null, ["register:0:8"]]
+ 00c506b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c506b8 ["INT_ADD", "register:40f0:8", ["const:c506b8:8", "const:4:8"]]
+ 00c506b8 ["CALLIND", null, ["register:0:8"]]
- 00c4cd7c bytes 00013fd6
+ 00c506b8 bytes 00013fd6
- 00c4cda0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4cda0 ["INT_ADD", "register:40f0:8", ["const:c4cda0:8", "const:4:8"]]
- 00c4cda0 ["CALLIND", null, ["register:0:8"]]
+ 00c506dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c506dc ["INT_ADD", "register:40f0:8", ["const:c506dc:8", "const:4:8"]]
+ 00c506dc ["CALLIND", null, ["register:0:8"]]
- 00c4cda0 bytes 00013fd6
+ 00c506dc bytes 00013fd6
- 00c4cdcc ["INT_ADD", "register:40f0:8", ["const:c4cdcc:8", "const:4:8"]]
- 00c4cdcc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50708 ["INT_ADD", "register:40f0:8", ["const:c50708:8", "const:4:8"]]
+ 00c50708 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4cdcc bytes 81390094
+ 00c50708 bytes 7a390094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d66f844bd8f519318b1daf2729bd3913"></a>

### [`00c4d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md) → [`00c50b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50b2c.md) FUN_00c50b2c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4d238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md#insn-00c4d238) · [`00c4d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md#insn-00c4d280)
- 新版 [`00c50b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50b2c.md#insn-00c50b74) · [`00c50bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50b2c.md#insn-00c50bbc)

~~~diff
- 00c4d238 ["INT_ADD", "register:40f0:8", ["const:c4d238:8", "const:4:8"]]
- 00c4d238 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50b74 ["INT_ADD", "register:40f0:8", ["const:c50b74:8", "const:4:8"]]
+ 00c50b74 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d238 bytes 66380094
+ 00c50b74 bytes 5f380094
- 00c4d280 ["INT_ADD", "register:40f0:8", ["const:c4d280:8", "const:4:8"]]
- 00c4d280 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c50bbc ["INT_ADD", "register:40f0:8", ["const:c50bbc:8", "const:4:8"]]
+ 00c50bbc ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4d280 bytes 7c3c0094
+ 00c50bbc bytes 753c0094
~~~


<a id="compare-bb4397ee88f90ab81ba17d12b38bf72a"></a>

### [`00c4d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md) → [`00c50d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50d94.md) FUN_00c50d94

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d49c) · [`00c4d4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d4d8) · [`00c4d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d51c)
- 新版 [`00c50dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50d94.md#insn-00c50dd8) · [`00c50e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50d94.md#insn-00c50e14) · [`00c50e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50d94.md#insn-00c50e58)

~~~diff
- 00c4d49c ["INT_ADD", "register:40f0:8", ["const:c4d49c:8", "const:4:8"]]
- 00c4d49c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50dd8 ["INT_ADD", "register:40f0:8", ["const:c50dd8:8", "const:4:8"]]
+ 00c50dd8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d49c bytes cd370094
+ 00c50dd8 bytes c6370094
- 00c4d4d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d4d8 ["INT_ADD", "register:40f0:8", ["const:c4d4d8:8", "const:4:8"]]
- 00c4d4d8 ["CALLIND", null, ["register:0:8"]]
+ 00c50e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c50e14 ["INT_ADD", "register:40f0:8", ["const:c50e14:8", "const:4:8"]]
+ 00c50e14 ["CALLIND", null, ["register:0:8"]]
- 00c4d4d8 bytes 00013fd6
+ 00c50e14 bytes 00013fd6
- 00c4d51c ["INT_ADD", "register:40f0:8", ["const:c4d51c:8", "const:4:8"]]
- 00c4d51c ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c50e58 ["INT_ADD", "register:40f0:8", ["const:c50e58:8", "const:4:8"]]
+ 00c50e58 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4d51c bytes d53b0094
+ 00c50e58 bytes ce3b0094
~~~


<a id="compare-609c31c95ccb92f75b6ec34d46077684"></a>

### [`00c4db54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db54.md) → [`00c51490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51490.md) FUN_00c51490

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c4d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d53c.md) · 呼出先 1件 [`00c3f470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f470.md)
- 新版 呼出元 1件 [`00c50e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50e78.md) · 呼出先 1件 [`00c42dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42dac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db54.md#insn-00c4db70)
- 新版 [`00c514ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51490.md#insn-00c514ac)

~~~diff
- 00c4db70 ["INT_ADD", "register:40f0:8", ["const:c4db70:8", "const:4:8"]]
- 00c4db70 ["CALL", null, ["callee:00c42dac:8"]]
+ 00c514ac ["INT_ADD", "register:40f0:8", ["const:c514ac:8", "const:4:8"]]
+ 00c514ac ["CALL", null, ["callee:00c42dac:8"]]
- 00c4db70 bytes 40c6ff97
+ 00c514ac bytes 40c6ff97
~~~


<a id="compare-8f4458240a906a06b55f0883aaa49a9d"></a>

### [`00c4dbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md) → [`00c514f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c514f8.md) FUN_00c514f8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4dbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dbe4) · [`00c4dc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dc10) · [`00c4dc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dc78)
- 新版 [`00c51520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c514f8.md#insn-00c51520) · [`00c5154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c514f8.md#insn-00c5154c) · [`00c515b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c514f8.md#insn-00c515b4)

~~~diff
- 00c4dbe4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4dbe4 ["INT_ADD", "register:40f0:8", ["const:c4dbe4:8", "const:4:8"]]
- 00c4dbe4 ["CALLIND", null, ["register:0:8"]]
+ 00c51520 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51520 ["INT_ADD", "register:40f0:8", ["const:c51520:8", "const:4:8"]]
+ 00c51520 ["CALLIND", null, ["register:0:8"]]
- 00c4dbe4 bytes 00013fd6
+ 00c51520 bytes 00013fd6
- 00c4dc10 ["INT_ADD", "register:40f0:8", ["const:c4dc10:8", "const:4:8"]]
- 00c4dc10 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5154c ["INT_ADD", "register:40f0:8", ["const:c5154c:8", "const:4:8"]]
+ 00c5154c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4dc10 bytes f0350094
+ 00c5154c bytes e9350094
- 00c4dc78 ["INT_ADD", "register:40f0:8", ["const:c4dc78:8", "const:4:8"]]
- 00c4dc78 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c515b4 ["INT_ADD", "register:40f0:8", ["const:c515b4:8", "const:4:8"]]
+ 00c515b4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4dc78 bytes d6350094
+ 00c515b4 bytes cf350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc601bc5c978d40dd3061693cb90bbf4"></a>

### [`00c4dd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md) → [`00c51668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51668.md) FUN_00c51668

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4dd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4dd78) · [`00c4dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4dda0) · [`00c4ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4ddd8)
- 新版 [`00c516b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51668.md#insn-00c516b4) · [`00c516dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51668.md#insn-00c516dc) · [`00c51714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51668.md#insn-00c51714)

~~~diff
- 00c4dd78 ["INT_ADD", "register:40f0:8", ["const:c4dd78:8", "const:4:8"]]
- 00c4dd78 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c516b4 ["INT_ADD", "register:40f0:8", ["const:c516b4:8", "const:4:8"]]
+ 00c516b4 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4dd78 bytes 96350094
+ 00c516b4 bytes 8f350094
- 00c4dda0 ["INT_ADD", "register:40f0:8", ["const:c4dda0:8", "const:4:8"]]
- 00c4dda0 ["CALL", null, ["callee:00c49d94:8"]]
+ 00c516dc ["INT_ADD", "register:40f0:8", ["const:c516dc:8", "const:4:8"]]
+ 00c516dc ["CALL", null, ["callee:00c49d94:8"]]
- 00c4dda0 bytes aee1ff97
+ 00c516dc bytes aee1ff97
- 00c4ddd8 ["INT_ADD", "register:40f0:8", ["const:c4ddd8:8", "const:4:8"]]
- 00c4ddd8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c51714 ["INT_ADD", "register:40f0:8", ["const:c51714:8", "const:4:8"]]
+ 00c51714 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4ddd8 bytes 7e350094
+ 00c51714 bytes 77350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df0be27a7ca27d7517a7604f51f6a7da"></a>

### [`00c4ded8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md) → [`00c51814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51814.md) FUN_00c51814

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df28) · [`00c4df5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df5c) · [`00c4df94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df94)
- 新版 [`00c51864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51814.md#insn-00c51864) · [`00c51898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51814.md#insn-00c51898) · [`00c518d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51814.md#insn-00c518d0)

~~~diff
- 00c4df28 ["INT_ADD", "register:40f0:8", ["const:c4df28:8", "const:4:8"]]
- 00c4df28 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c51864 ["INT_ADD", "register:40f0:8", ["const:c51864:8", "const:4:8"]]
+ 00c51864 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4df28 bytes 2a350094
+ 00c51864 bytes 23350094
- 00c4df5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4df5c ["INT_ADD", "register:40f0:8", ["const:c4df5c:8", "const:4:8"]]
- 00c4df5c ["CALLIND", null, ["register:0:8"]]
+ 00c51898 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51898 ["INT_ADD", "register:40f0:8", ["const:c51898:8", "const:4:8"]]
+ 00c51898 ["CALLIND", null, ["register:0:8"]]
- 00c4df5c bytes 00013fd6
+ 00c51898 bytes 00013fd6
- 00c4df94 ["INT_ADD", "register:40f0:8", ["const:c4df94:8", "const:4:8"]]
- 00c4df94 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c518d0 ["INT_ADD", "register:40f0:8", ["const:c518d0:8", "const:4:8"]]
+ 00c518d0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4df94 bytes 0f350094
+ 00c518d0 bytes 08350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5648b05aeea798150db5b50a88111db0"></a>

### [`00c4dfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md) → [`00c51920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51920.md) FUN_00c51920

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e010) · [`00c4e034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e034) · [`00c4e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e060)
- 新版 [`00c5194c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51920.md#insn-00c5194c) · [`00c51970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51920.md#insn-00c51970) · [`00c5199c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51920.md#insn-00c5199c)

~~~diff
- 00c4e010 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e010 ["INT_ADD", "register:40f0:8", ["const:c4e010:8", "const:4:8"]]
- 00c4e010 ["CALLIND", null, ["register:0:8"]]
+ 00c5194c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5194c ["INT_ADD", "register:40f0:8", ["const:c5194c:8", "const:4:8"]]
+ 00c5194c ["CALLIND", null, ["register:0:8"]]
- 00c4e010 bytes 00013fd6
+ 00c5194c bytes 00013fd6
- 00c4e034 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e034 ["INT_ADD", "register:40f0:8", ["const:c4e034:8", "const:4:8"]]
- 00c4e034 ["CALLIND", null, ["register:0:8"]]
+ 00c51970 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51970 ["INT_ADD", "register:40f0:8", ["const:c51970:8", "const:4:8"]]
+ 00c51970 ["CALLIND", null, ["register:0:8"]]
- 00c4e034 bytes 00013fd6
+ 00c51970 bytes 00013fd6
- 00c4e060 ["INT_ADD", "register:40f0:8", ["const:c4e060:8", "const:4:8"]]
- 00c4e060 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5199c ["INT_ADD", "register:40f0:8", ["const:c5199c:8", "const:4:8"]]
+ 00c5199c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e060 bytes dc340094
+ 00c5199c bytes d5340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c5319a9a22fa7a42324fa8d083db14c"></a>

### [`00c4e234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md) → [`00c51b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51b70.md) FUN_00c51b70

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e260) · [`00c4e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e284) · [`00c4e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e2b0)
- 新版 [`00c51b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51b70.md#insn-00c51b9c) · [`00c51bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51b70.md#insn-00c51bc0) · [`00c51bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51b70.md#insn-00c51bec)

~~~diff
- 00c4e260 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e260 ["INT_ADD", "register:40f0:8", ["const:c4e260:8", "const:4:8"]]
- 00c4e260 ["CALLIND", null, ["register:0:8"]]
+ 00c51b9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51b9c ["INT_ADD", "register:40f0:8", ["const:c51b9c:8", "const:4:8"]]
+ 00c51b9c ["CALLIND", null, ["register:0:8"]]
- 00c4e260 bytes 00013fd6
+ 00c51b9c bytes 00013fd6
- 00c4e284 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e284 ["INT_ADD", "register:40f0:8", ["const:c4e284:8", "const:4:8"]]
- 00c4e284 ["CALLIND", null, ["register:0:8"]]
+ 00c51bc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51bc0 ["INT_ADD", "register:40f0:8", ["const:c51bc0:8", "const:4:8"]]
+ 00c51bc0 ["CALLIND", null, ["register:0:8"]]
- 00c4e284 bytes 00013fd6
+ 00c51bc0 bytes 00013fd6
- 00c4e2b0 ["INT_ADD", "register:40f0:8", ["const:c4e2b0:8", "const:4:8"]]
- 00c4e2b0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c51bec ["INT_ADD", "register:40f0:8", ["const:c51bec:8", "const:4:8"]]
+ 00c51bec ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e2b0 bytes 48340094
+ 00c51bec bytes 41340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-541744a275dfcf420c08069a4723f2ef"></a>

### [`00c4e558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md) → [`00c51e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51e94.md) FUN_00c51e94

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e584) · [`00c4e5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e5a8) · [`00c4e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e5d4)
- 新版 [`00c51ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51e94.md#insn-00c51ec0) · [`00c51ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51e94.md#insn-00c51ee4) · [`00c51f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51e94.md#insn-00c51f10)

~~~diff
- 00c4e584 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e584 ["INT_ADD", "register:40f0:8", ["const:c4e584:8", "const:4:8"]]
- 00c4e584 ["CALLIND", null, ["register:0:8"]]
+ 00c51ec0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51ec0 ["INT_ADD", "register:40f0:8", ["const:c51ec0:8", "const:4:8"]]
+ 00c51ec0 ["CALLIND", null, ["register:0:8"]]
- 00c4e584 bytes 00013fd6
+ 00c51ec0 bytes 00013fd6
- 00c4e5a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e5a8 ["INT_ADD", "register:40f0:8", ["const:c4e5a8:8", "const:4:8"]]
- 00c4e5a8 ["CALLIND", null, ["register:0:8"]]
+ 00c51ee4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51ee4 ["INT_ADD", "register:40f0:8", ["const:c51ee4:8", "const:4:8"]]
+ 00c51ee4 ["CALLIND", null, ["register:0:8"]]
- 00c4e5a8 bytes 00013fd6
+ 00c51ee4 bytes 00013fd6
- 00c4e5d4 ["INT_ADD", "register:40f0:8", ["const:c4e5d4:8", "const:4:8"]]
- 00c4e5d4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c51f10 ["INT_ADD", "register:40f0:8", ["const:c51f10:8", "const:4:8"]]
+ 00c51f10 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e5d4 bytes 7f330094
+ 00c51f10 bytes 78330094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b73a3b71f30517be3c6983363960bcc"></a>

### [`00c4e894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md) → [`00c521d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c521d0.md) FUN_00c521d0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e8e0) · [`00c4e90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e90c) · [`00c4e938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e938)
- 新版 [`00c5221c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c521d0.md#insn-00c5221c) · [`00c52248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c521d0.md#insn-00c52248) · [`00c52274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c521d0.md#insn-00c52274)

~~~diff
- 00c4e8e0 ["INT_ADD", "register:40f0:8", ["const:c4e8e0:8", "const:4:8"]]
- 00c4e8e0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5221c ["INT_ADD", "register:40f0:8", ["const:c5221c:8", "const:4:8"]]
+ 00c5221c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e8e0 bytes bc320094
+ 00c5221c bytes b5320094
- 00c4e90c ["INT_ADD", "register:40f0:8", ["const:c4e90c:8", "const:4:8"]]
- 00c4e90c ["CALL", null, ["callee:00c49d94:8"]]
+ 00c52248 ["INT_ADD", "register:40f0:8", ["const:c52248:8", "const:4:8"]]
+ 00c52248 ["CALL", null, ["callee:00c49d94:8"]]
- 00c4e90c bytes d3deff97
+ 00c52248 bytes d3deff97
- 00c4e938 ["INT_ADD", "register:40f0:8", ["const:c4e938:8", "const:4:8"]]
- 00c4e938 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52274 ["INT_ADD", "register:40f0:8", ["const:c52274:8", "const:4:8"]]
+ 00c52274 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e938 bytes a6320094
+ 00c52274 bytes 9f320094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c0b17a183cabe685edbaa6e5de19473"></a>

### [`00c4e98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md) → [`00c522c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c522c8.md) FUN_00c522c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9b8) · [`00c4e9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9dc) · [`00c4e9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9f4)
- 新版 [`00c522f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c522c8.md#insn-00c522f4) · [`00c52318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c522c8.md#insn-00c52318) · [`00c52330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c522c8.md#insn-00c52330)

~~~diff
- 00c4e9b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e9b8 ["INT_ADD", "register:40f0:8", ["const:c4e9b8:8", "const:4:8"]]
- 00c4e9b8 ["CALLIND", null, ["register:0:8"]]
+ 00c522f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c522f4 ["INT_ADD", "register:40f0:8", ["const:c522f4:8", "const:4:8"]]
+ 00c522f4 ["CALLIND", null, ["register:0:8"]]
- 00c4e9b8 bytes 00013fd6
+ 00c522f4 bytes 00013fd6
- 00c4e9dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e9dc ["INT_ADD", "register:40f0:8", ["const:c4e9dc:8", "const:4:8"]]
- 00c4e9dc ["CALLIND", null, ["register:0:8"]]
+ 00c52318 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52318 ["INT_ADD", "register:40f0:8", ["const:c52318:8", "const:4:8"]]
+ 00c52318 ["CALLIND", null, ["register:0:8"]]
- 00c4e9dc bytes 00013fd6
+ 00c52318 bytes 00013fd6
- 00c4e9f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e9f4 ["INT_ADD", "register:40f0:8", ["const:c4e9f4:8", "const:4:8"]]
- 00c4e9f4 ["CALLIND", null, ["register:0:8"]]
+ 00c52330 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52330 ["INT_ADD", "register:40f0:8", ["const:c52330:8", "const:4:8"]]
+ 00c52330 ["CALLIND", null, ["register:0:8"]]
- 00c4e9f4 bytes 00013fd6
+ 00c52330 bytes 00013fd6
~~~


<a id="compare-be2d03e0c81613c927a7fa7dfaca984c"></a>

### [`00c4ebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md) → [`00c52514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52514.md) FUN_00c52514

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4ec1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ec1c) · [`00c4ec68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ec68) · [`00c4ecac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ecac)
- 新版 [`00c52558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52514.md#insn-00c52558) · [`00c525a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52514.md#insn-00c525a4) · [`00c525e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52514.md#insn-00c525e8)

~~~diff
- 00c4ec1c ["INT_ADD", "register:40f0:8", ["const:c4ec1c:8", "const:4:8"]]
- 00c4ec1c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52558 ["INT_ADD", "register:40f0:8", ["const:c52558:8", "const:4:8"]]
+ 00c52558 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4ec1c bytes ed310094
+ 00c52558 bytes e6310094
- 00c4ec68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ec68 ["INT_ADD", "register:40f0:8", ["const:c4ec68:8", "const:4:8"]]
- 00c4ec68 ["CALLIND", null, ["register:0:8"]]
+ 00c525a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c525a4 ["INT_ADD", "register:40f0:8", ["const:c525a4:8", "const:4:8"]]
+ 00c525a4 ["CALLIND", null, ["register:0:8"]]
- 00c4ec68 bytes 00013fd6
+ 00c525a4 bytes 00013fd6
- 00c4ecac ["INT_ADD", "register:40f0:8", ["const:c4ecac:8", "const:4:8"]]
- 00c4ecac ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c525e8 ["INT_ADD", "register:40f0:8", ["const:c525e8:8", "const:4:8"]]
+ 00c525e8 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c4ecac bytes f1350094
+ 00c525e8 bytes ea350094
~~~


<a id="compare-366c00bd358f03cc38590d2a742a17a8"></a>

### [`00c4ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md) → [`00c5260c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5260c.md) FUN_00c5260c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ecfc) · [`00c4ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ed20) · [`00c4ed5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ed5c)
- 新版 [`00c52638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5260c.md#insn-00c52638) · [`00c5265c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5260c.md#insn-00c5265c) · [`00c52698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5260c.md#insn-00c52698)

~~~diff
- 00c4ecfc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ecfc ["INT_ADD", "register:40f0:8", ["const:c4ecfc:8", "const:4:8"]]
- 00c4ecfc ["CALLIND", null, ["register:0:8"]]
+ 00c52638 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52638 ["INT_ADD", "register:40f0:8", ["const:c52638:8", "const:4:8"]]
+ 00c52638 ["CALLIND", null, ["register:0:8"]]
- 00c4ecfc bytes 00013fd6
+ 00c52638 bytes 00013fd6
- 00c4ed20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ed20 ["INT_ADD", "register:40f0:8", ["const:c4ed20:8", "const:4:8"]]
- 00c4ed20 ["CALLIND", null, ["register:0:8"]]
+ 00c5265c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5265c ["INT_ADD", "register:40f0:8", ["const:c5265c:8", "const:4:8"]]
+ 00c5265c ["CALLIND", null, ["register:0:8"]]
- 00c4ed20 bytes 00013fd6
+ 00c5265c bytes 00013fd6
- 00c4ed5c ["INT_ADD", "register:40f0:8", ["const:c4ed5c:8", "const:4:8"]]
- 00c4ed5c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52698 ["INT_ADD", "register:40f0:8", ["const:c52698:8", "const:4:8"]]
+ 00c52698 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4ed5c bytes 9d310094
+ 00c52698 bytes 96310094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c6454bf2e801e3304e23b3842ab931c"></a>

### [`00c4f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md) → [`00c52b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52b1c.md) FUN_00c52b1c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4f20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f20c) · [`00c4f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f230) · [`00c4f25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f25c)
- 新版 [`00c52b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52b1c.md#insn-00c52b48) · [`00c52b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52b1c.md#insn-00c52b6c) · [`00c52b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52b1c.md#insn-00c52b98)

~~~diff
- 00c4f20c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4f20c ["INT_ADD", "register:40f0:8", ["const:c4f20c:8", "const:4:8"]]
- 00c4f20c ["CALLIND", null, ["register:0:8"]]
+ 00c52b48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52b48 ["INT_ADD", "register:40f0:8", ["const:c52b48:8", "const:4:8"]]
+ 00c52b48 ["CALLIND", null, ["register:0:8"]]
- 00c4f20c bytes 00013fd6
+ 00c52b48 bytes 00013fd6
- 00c4f230 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4f230 ["INT_ADD", "register:40f0:8", ["const:c4f230:8", "const:4:8"]]
- 00c4f230 ["CALLIND", null, ["register:0:8"]]
+ 00c52b6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52b6c ["INT_ADD", "register:40f0:8", ["const:c52b6c:8", "const:4:8"]]
+ 00c52b6c ["CALLIND", null, ["register:0:8"]]
- 00c4f230 bytes 00013fd6
+ 00c52b6c bytes 00013fd6
- 00c4f25c ["INT_ADD", "register:40f0:8", ["const:c4f25c:8", "const:4:8"]]
- 00c4f25c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52b98 ["INT_ADD", "register:40f0:8", ["const:c52b98:8", "const:4:8"]]
+ 00c52b98 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4f25c bytes 5d300094
+ 00c52b98 bytes 56300094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e29865166035441e086a57b2d233777f"></a>

### [`00c50850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md) → [`00c5418c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5418c.md) FUN_00c5418c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c50894) · [`00c508f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c508f8) · [`00c5093c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c5093c)
- 新版 [`00c541d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5418c.md#insn-00c541d0) · [`00c54234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5418c.md#insn-00c54234) · [`00c54278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5418c.md#insn-00c54278)

~~~diff
- 00c50894 ["INT_ADD", "register:40f0:8", ["const:c50894:8", "const:4:8"]]
- 00c50894 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c541d0 ["INT_ADD", "register:40f0:8", ["const:c541d0:8", "const:4:8"]]
+ 00c541d0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50894 bytes cf2a0094
+ 00c541d0 bytes c82a0094
- 00c508f8 ["INT_ADD", "register:40f0:8", ["const:c508f8:8", "const:4:8"]]
- 00c508f8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54234 ["INT_ADD", "register:40f0:8", ["const:c54234:8", "const:4:8"]]
+ 00c54234 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c508f8 bytes b62a0094
+ 00c54234 bytes af2a0094
- 00c5093c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5093c ["INT_ADD", "register:40f0:8", ["const:c5093c:8", "const:4:8"]]
- 00c5093c ["CALLIND", null, ["register:0:8"]]
+ 00c54278 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c54278 ["INT_ADD", "register:40f0:8", ["const:c54278:8", "const:4:8"]]
+ 00c54278 ["CALLIND", null, ["register:0:8"]]
- 00c5093c bytes 00013fd6
+ 00c54278 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8662a543b6471ef09619de0b1364593"></a>

### [`00c50ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md) → [`00c54404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54404.md) FUN_00c54404

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b0c) · [`00c50b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b74) · [`00c50b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b9c)
- 新版 [`00c54448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54404.md#insn-00c54448) · [`00c544b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54404.md#insn-00c544b0) · [`00c544d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54404.md#insn-00c544d8)

~~~diff
- 00c50b0c ["INT_ADD", "register:40f0:8", ["const:c50b0c:8", "const:4:8"]]
- 00c50b0c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54448 ["INT_ADD", "register:40f0:8", ["const:c54448:8", "const:4:8"]]
+ 00c54448 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50b0c bytes 312a0094
+ 00c54448 bytes 2a2a0094
- 00c50b74 ["INT_ADD", "register:40f0:8", ["const:c50b74:8", "const:4:8"]]
- 00c50b74 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c544b0 ["INT_ADD", "register:40f0:8", ["const:c544b0:8", "const:4:8"]]
+ 00c544b0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50b74 bytes 172a0094
+ 00c544b0 bytes 102a0094
- 00c50b9c ["INT_ADD", "register:40f0:8", ["const:c50b9c:8", "const:4:8"]]
- 00c50b9c ["CALL", null, ["callee:00c49d94:8"]]
+ 00c544d8 ["INT_ADD", "register:40f0:8", ["const:c544d8:8", "const:4:8"]]
+ 00c544d8 ["CALL", null, ["callee:00c49d94:8"]]
- 00c50b9c bytes 2fd6ff97
+ 00c544d8 bytes 2fd6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f01374659837fcd242ae3a44a8e86a5"></a>

### [`00c50c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md) → [`00c5456c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5456c.md) FUN_00c5456c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50c50) · [`00c50c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50c7c) · [`00c50cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50cb0)
- 新版 [`00c5458c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5456c.md#insn-00c5458c) · [`00c545b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5456c.md#insn-00c545b8) · [`00c545ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5456c.md#insn-00c545ec)

~~~diff
- 00c50c50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c50c50 ["INT_ADD", "register:40f0:8", ["const:c50c50:8", "const:4:8"]]
- 00c50c50 ["CALLIND", null, ["register:0:8"]]
+ 00c5458c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5458c ["INT_ADD", "register:40f0:8", ["const:c5458c:8", "const:4:8"]]
+ 00c5458c ["CALLIND", null, ["register:0:8"]]
- 00c50c50 bytes 00013fd6
+ 00c5458c bytes 00013fd6
- 00c50c7c ["INT_ADD", "register:40f0:8", ["const:c50c7c:8", "const:4:8"]]
- 00c50c7c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c545b8 ["INT_ADD", "register:40f0:8", ["const:c545b8:8", "const:4:8"]]
+ 00c545b8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50c7c bytes d5290094
+ 00c545b8 bytes ce290094
- 00c50cb0 ["INT_ADD", "register:40f0:8", ["const:c50cb0:8", "const:4:8"]]
- 00c50cb0 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c545ec ["INT_ADD", "register:40f0:8", ["const:c545ec:8", "const:4:8"]]
+ 00c545ec ["CALL", null, ["callee:00c5fd90:8"]]
- 00c50cb0 bytes f02d0094
+ 00c545ec bytes e92d0094
~~~


<a id="compare-7dab7b66a014e95590eed26f22bbade6"></a>

### [`00c51050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md) → [`00c5498c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5498c.md) FUN_00c5498c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c5107c) · [`00c510a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c510a0) · [`00c510cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c510cc)
- 新版 [`00c549b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5498c.md#insn-00c549b8) · [`00c549dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5498c.md#insn-00c549dc) · [`00c54a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5498c.md#insn-00c54a08)

~~~diff
- 00c5107c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5107c ["INT_ADD", "register:40f0:8", ["const:c5107c:8", "const:4:8"]]
- 00c5107c ["CALLIND", null, ["register:0:8"]]
+ 00c549b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c549b8 ["INT_ADD", "register:40f0:8", ["const:c549b8:8", "const:4:8"]]
+ 00c549b8 ["CALLIND", null, ["register:0:8"]]
- 00c5107c bytes 00013fd6
+ 00c549b8 bytes 00013fd6
- 00c510a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c510a0 ["INT_ADD", "register:40f0:8", ["const:c510a0:8", "const:4:8"]]
- 00c510a0 ["CALLIND", null, ["register:0:8"]]
+ 00c549dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c549dc ["INT_ADD", "register:40f0:8", ["const:c549dc:8", "const:4:8"]]
+ 00c549dc ["CALLIND", null, ["register:0:8"]]
- 00c510a0 bytes 00013fd6
+ 00c549dc bytes 00013fd6
- 00c510cc ["INT_ADD", "register:40f0:8", ["const:c510cc:8", "const:4:8"]]
- 00c510cc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54a08 ["INT_ADD", "register:40f0:8", ["const:c54a08:8", "const:4:8"]]
+ 00c54a08 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c510cc bytes c1280094
+ 00c54a08 bytes ba280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a5b2d7b61955762f387309920871163"></a>

### [`00c511c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md) → [`00c54b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54b00.md) FUN_00c54b00

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c511f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c511f0) · [`00c51214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c51214) · [`00c51240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c51240)
- 新版 [`00c54b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54b00.md#insn-00c54b2c) · [`00c54b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54b00.md#insn-00c54b50) · [`00c54b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54b00.md#insn-00c54b7c)

~~~diff
- 00c511f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c511f0 ["INT_ADD", "register:40f0:8", ["const:c511f0:8", "const:4:8"]]
- 00c511f0 ["CALLIND", null, ["register:0:8"]]
+ 00c54b2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c54b2c ["INT_ADD", "register:40f0:8", ["const:c54b2c:8", "const:4:8"]]
+ 00c54b2c ["CALLIND", null, ["register:0:8"]]
- 00c511f0 bytes 00013fd6
+ 00c54b2c bytes 00013fd6
- 00c51214 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51214 ["INT_ADD", "register:40f0:8", ["const:c51214:8", "const:4:8"]]
- 00c51214 ["CALLIND", null, ["register:0:8"]]
+ 00c54b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c54b50 ["INT_ADD", "register:40f0:8", ["const:c54b50:8", "const:4:8"]]
+ 00c54b50 ["CALLIND", null, ["register:0:8"]]
- 00c51214 bytes 00013fd6
+ 00c54b50 bytes 00013fd6
- 00c51240 ["INT_ADD", "register:40f0:8", ["const:c51240:8", "const:4:8"]]
- 00c51240 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54b7c ["INT_ADD", "register:40f0:8", ["const:c54b7c:8", "const:4:8"]]
+ 00c54b7c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51240 bytes 64280094
+ 00c54b7c bytes 5d280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab32a92fdd5ce8f4bf69ccaf6cdc1480"></a>

### [`00c5155c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md) → [`00c54e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54e98.md) FUN_00c54e98

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c515b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c515b0) · [`00c515cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c515cc) · [`00c51604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c51604)
- 新版 [`00c54eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54e98.md#insn-00c54eec) · [`00c54f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54e98.md#insn-00c54f08) · [`00c54f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54e98.md#insn-00c54f40)

~~~diff
- 00c515b0 ["INT_ADD", "register:40f0:8", ["const:c515b0:8", "const:4:8"]]
- 00c515b0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54eec ["INT_ADD", "register:40f0:8", ["const:c54eec:8", "const:4:8"]]
+ 00c54eec ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c515b0 bytes 88270094
+ 00c54eec bytes 81270094
- 00c515cc ["INT_ADD", "register:40f0:8", ["const:c515cc:8", "const:4:8"]]
- 00c515cc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c54f08 ["INT_ADD", "register:40f0:8", ["const:c54f08:8", "const:4:8"]]
+ 00c54f08 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c515cc bytes 591f0094
+ 00c54f08 bytes 521f0094
- 00c51604 ["INT_ADD", "register:40f0:8", ["const:c51604:8", "const:4:8"]]
- 00c51604 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54f40 ["INT_ADD", "register:40f0:8", ["const:c54f40:8", "const:4:8"]]
+ 00c54f40 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51604 bytes 73270094
+ 00c54f40 bytes 6c270094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99356066baf263601d3f08e9c69accfb"></a>

### [`00c516d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md) → [`00c5500c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5500c.md) FUN_00c5500c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c51714) · [`00c51760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c51760) · [`00c517a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c517a4)
- 新版 [`00c55050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5500c.md#insn-00c55050) · [`00c5509c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5500c.md#insn-00c5509c) · [`00c550e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5500c.md#insn-00c550e0)

~~~diff
- 00c51714 ["INT_ADD", "register:40f0:8", ["const:c51714:8", "const:4:8"]]
- 00c51714 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55050 ["INT_ADD", "register:40f0:8", ["const:c55050:8", "const:4:8"]]
+ 00c55050 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51714 bytes 2f270094
+ 00c55050 bytes 28270094
- 00c51760 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51760 ["INT_ADD", "register:40f0:8", ["const:c51760:8", "const:4:8"]]
- 00c51760 ["CALLIND", null, ["register:0:8"]]
+ 00c5509c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5509c ["INT_ADD", "register:40f0:8", ["const:c5509c:8", "const:4:8"]]
+ 00c5509c ["CALLIND", null, ["register:0:8"]]
- 00c51760 bytes 00013fd6
+ 00c5509c bytes 00013fd6
- 00c517a4 ["INT_ADD", "register:40f0:8", ["const:c517a4:8", "const:4:8"]]
- 00c517a4 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c550e0 ["INT_ADD", "register:40f0:8", ["const:c550e0:8", "const:4:8"]]
+ 00c550e0 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c517a4 bytes 332b0094
+ 00c550e0 bytes 2c2b0094
~~~


<a id="compare-17aa55b7f563aa1b5777e2ca69e9a498"></a>

### [`00c51a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md) → [`00c553d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c553d4.md) FUN_00c553d4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51ac0) · [`00c51af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51af8) · [`00c51b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51b14)
- 新版 [`00c553fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c553d4.md#insn-00c553fc) · [`00c55434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c553d4.md#insn-00c55434) · [`00c55450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c553d4.md#insn-00c55450)

~~~diff
- 00c51ac0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51ac0 ["INT_ADD", "register:40f0:8", ["const:c51ac0:8", "const:4:8"]]
- 00c51ac0 ["CALLIND", null, ["register:0:8"]]
+ 00c553fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c553fc ["INT_ADD", "register:40f0:8", ["const:c553fc:8", "const:4:8"]]
+ 00c553fc ["CALLIND", null, ["register:0:8"]]
- 00c51ac0 bytes 00013fd6
+ 00c553fc bytes 00013fd6
- 00c51af8 ["INT_ADD", "register:40f0:8", ["const:c51af8:8", "const:4:8"]]
- 00c51af8 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55434 ["INT_ADD", "register:40f0:8", ["const:c55434:8", "const:4:8"]]
+ 00c55434 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51af8 bytes 36260094
+ 00c55434 bytes 2f260094
- 00c51b14 ["INT_ADD", "register:40f0:8", ["const:c51b14:8", "const:4:8"]]
- 00c51b14 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00c55450 ["INT_ADD", "register:40f0:8", ["const:c55450:8", "const:4:8"]]
+ 00c55450 ["CALL", null, ["callee:00c5cc50:8"]]
- 00c51b14 bytes 071e0094
+ 00c55450 bytes 001e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5364773eca03d75d970b33627bc296a"></a>

### [`00c51db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md) → [`00c556f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c556f0.md) FUN_00c556f0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51de0) · [`00c51e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51e04) · [`00c51e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51e30)
- 新版 [`00c5571c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c556f0.md#insn-00c5571c) · [`00c55740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c556f0.md#insn-00c55740) · [`00c5576c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c556f0.md#insn-00c5576c)

~~~diff
- 00c51de0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51de0 ["INT_ADD", "register:40f0:8", ["const:c51de0:8", "const:4:8"]]
- 00c51de0 ["CALLIND", null, ["register:0:8"]]
+ 00c5571c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5571c ["INT_ADD", "register:40f0:8", ["const:c5571c:8", "const:4:8"]]
+ 00c5571c ["CALLIND", null, ["register:0:8"]]
- 00c51de0 bytes 00013fd6
+ 00c5571c bytes 00013fd6
- 00c51e04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51e04 ["INT_ADD", "register:40f0:8", ["const:c51e04:8", "const:4:8"]]
- 00c51e04 ["CALLIND", null, ["register:0:8"]]
+ 00c55740 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55740 ["INT_ADD", "register:40f0:8", ["const:c55740:8", "const:4:8"]]
+ 00c55740 ["CALLIND", null, ["register:0:8"]]
- 00c51e04 bytes 00013fd6
+ 00c55740 bytes 00013fd6
- 00c51e30 ["INT_ADD", "register:40f0:8", ["const:c51e30:8", "const:4:8"]]
- 00c51e30 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5576c ["INT_ADD", "register:40f0:8", ["const:c5576c:8", "const:4:8"]]
+ 00c5576c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51e30 bytes 68250094
+ 00c5576c bytes 61250094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5693d49507359dfc77fba90c9f086128"></a>

### [`00c52270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md) → [`00c55bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55bac.md) FUN_00c55bac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c52294) · [`00c522bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c522bc) · [`00c522ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c522ec)
- 新版 [`00c55bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55bac.md#insn-00c55bd0) · [`00c55bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55bac.md#insn-00c55bf8) · [`00c55c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55bac.md#insn-00c55c28)

~~~diff
- 00c52294 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52294 ["INT_ADD", "register:40f0:8", ["const:c52294:8", "const:4:8"]]
- 00c52294 ["CALLIND", null, ["register:0:8"]]
+ 00c55bd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55bd0 ["INT_ADD", "register:40f0:8", ["const:c55bd0:8", "const:4:8"]]
+ 00c55bd0 ["CALLIND", null, ["register:0:8"]]
- 00c52294 bytes 00013fd6
+ 00c55bd0 bytes 00013fd6
- 00c522bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c522bc ["INT_ADD", "register:40f0:8", ["const:c522bc:8", "const:4:8"]]
- 00c522bc ["CALLIND", null, ["register:0:8"]]
+ 00c55bf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55bf8 ["INT_ADD", "register:40f0:8", ["const:c55bf8:8", "const:4:8"]]
+ 00c55bf8 ["CALLIND", null, ["register:0:8"]]
- 00c522bc bytes 00013fd6
+ 00c55bf8 bytes 00013fd6
- 00c522ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c522ec ["INT_ADD", "register:40f0:8", ["const:c522ec:8", "const:4:8"]]
- 00c522ec ["CALLIND", null, ["register:0:8"]]
+ 00c55c28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c55c28 ["INT_ADD", "register:40f0:8", ["const:c55c28:8", "const:4:8"]]
+ 00c55c28 ["CALLIND", null, ["register:0:8"]]
- 00c522ec bytes 00013fd6
+ 00c55c28 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


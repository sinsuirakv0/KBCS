# v16.0.4 → v16.1.0 · 要調査の変更候補 (17)

[一覧の目次](README.md)

<a id="compare-14539bb19ef0ea0567e5370001ef2a7c"></a>

### [`00689fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00689/00689fd0.md) → [`0068c008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068c/0068c008.md) FUN_0068c008

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005f5b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f5b90.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005f7df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f7/005f7df4.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0068a068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00689/00689fd0.md#insn-0068a068) · [`0068a0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00689/00689fd0.md#insn-0068a0a4)
- 新版 [`0068c0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068c/0068c008.md#insn-0068c0a0) · [`0068c0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068c/0068c008.md#insn-0068c0dc)

~~~diff
- 0068a068 ["INT_ADD", "register:40f0:8", ["const:68a068:8", "const:4:8"]]
- 0068a068 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0068c0a0 ["INT_ADD", "register:40f0:8", ["const:68c0a0:8", "const:4:8"]]
+ 0068c0a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0068a068 bytes 563c1794
+ 0068c0a0 bytes 90421794
- 0068a0a4 ["INT_ADD", "register:40f0:8", ["const:68a0a4:8", "const:4:8"]]
- 0068a0a4 ["CALL", null, ["callee:0043e144:8"]]
+ 0068c0dc ["INT_ADD", "register:40f0:8", ["const:68c0dc:8", "const:4:8"]]
+ 0068c0dc ["CALL", null, ["callee:0043e144:8"]]
- 0068a0a4 bytes 9cc7f697
+ 0068c0dc bytes 1ac8f697
~~~


<a id="compare-120eef2db5d417ee04a127c78c0ab2e0"></a>

### [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md) → [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md) FUN_00693c50

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`00688414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688414.md) [`0073b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b948.md) [`008abf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ab/008abf94.md) [`008ad064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad064.md) [`008fe548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe548.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00691d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691d3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 18件 [`0068a44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068a/0068a44c.md) [`0073da60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073da60.md) [`008ae774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ae/008ae774.md) [`008af844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af844.md) [`00900d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900d10.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00693d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693d74.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00691c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md#insn-00691c74) · [`00691c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md#insn-00691c94) · [`00691cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md#insn-00691cd0)
- 新版 [`00693cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md#insn-00693cac) · [`00693ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md#insn-00693ccc) · [`00693d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md#insn-00693d08)

~~~diff
- 00691c74 ["INT_ADD", "register:40f0:8", ["const:691c74:8", "const:4:8"]]
- 00691c74 ["CALL", null, ["callee:00693d74:8"]]
+ 00693cac ["INT_ADD", "register:40f0:8", ["const:693cac:8", "const:4:8"]]
+ 00693cac ["CALL", null, ["callee:00693d74:8"]]
- 00691c74 bytes 32000094
+ 00693cac bytes 32000094
- 00691c94 ["INT_ADD", "register:40f0:8", ["const:691c94:8", "const:4:8"]]
- 00691c94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00693ccc ["INT_ADD", "register:40f0:8", ["const:693ccc:8", "const:4:8"]]
+ 00693ccc ["CALL", null, ["callee:00c5cae0:8"]]
- 00691c94 bytes 4b1d1794
+ 00693ccc bytes 85231794
- 00691cd0 ["INT_ADD", "register:40f0:8", ["const:691cd0:8", "const:4:8"]]
- 00691cd0 ["CALL", null, ["callee:0043e144:8"]]
+ 00693d08 ["INT_ADD", "register:40f0:8", ["const:693d08:8", "const:4:8"]]
+ 00693d08 ["CALL", null, ["callee:0043e144:8"]]
- 00691cd0 bytes 91a8f697
+ 00693d08 bytes 0fa9f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c735f8d972b5757b49452ca2eef9edf0"></a>

### [`00691ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691ee4.md) → [`00693f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693f1c.md) FUN_00693f1c

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0068496c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00684/0068496c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00692030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692030.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006869a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00686/006869a4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00694068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694068.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00691f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691ee4.md#insn-00691f4c) · [`00691fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691ee4.md#insn-00691fec) · [`00692008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691ee4.md#insn-00692008)
- 新版 [`00693f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693f1c.md#insn-00693f84) · [`00694024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693f1c.md#insn-00694024) · [`00694040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693f1c.md#insn-00694040)

~~~diff
- 00691f4c ["INT_ADD", "register:40f0:8", ["const:691f4c:8", "const:4:8"]]
- 00691f4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00693f84 ["INT_ADD", "register:40f0:8", ["const:693f84:8", "const:4:8"]]
+ 00693f84 ["CALL", null, ["callee:00c5cae0:8"]]
- 00691f4c bytes 9d1c1794
+ 00693f84 bytes d7221794
- 00691fec ["INT_ADD", "register:40f0:8", ["const:691fec:8", "const:4:8"]]
- 00691fec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00694024 ["INT_ADD", "register:40f0:8", ["const:694024:8", "const:4:8"]]
+ 00694024 ["CALL", null, ["callee:00c5cb00:8"]]
- 00691fec bytes 7d1c1794
+ 00694024 bytes b7221794
- 00692008 ["INT_ADD", "register:40f0:8", ["const:692008:8", "const:4:8"]]
- 00692008 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00694040 ["INT_ADD", "register:40f0:8", ["const:694040:8", "const:4:8"]]
+ 00694040 ["CALL", null, ["callee:00c5cb00:8"]]
- 00692008 bytes 761c1794
+ 00694040 bytes b0221794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4980016ea2798f14c5459741f354f994"></a>

### [`006921ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/006921ec.md) → [`00694224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694224.md) FUN_00694224

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00685988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/00685988.md) [`006921ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/006921ec.md) [`0070ee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ee70.md) [`00711e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00711/00711e04.md) · 呼出先 2件 [`006921ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/006921ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`006879c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00687/006879c0.md) [`00694224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694224.md) [`00710fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710fe8.md) [`00713fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00713/00713fec.md) · 呼出先 2件 [`00694224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694224.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0069220c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/006921ec.md#insn-0069220c) · [`00692218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/006921ec.md#insn-00692218)
- 新版 [`00694244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694224.md#insn-00694244) · [`00694250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694224.md#insn-00694250)

~~~diff
- 0069220c ["INT_ADD", "register:40f0:8", ["const:69220c:8", "const:4:8"]]
- 0069220c ["CALL", null, ["local:b0:8"]]
+ 00694244 ["INT_ADD", "register:40f0:8", ["const:694244:8", "const:4:8"]]
+ 00694244 ["CALL", null, ["local:b0:8"]]
- 0069220c bytes f8ffff97
+ 00694244 bytes f8ffff97
- 00692218 ["INT_ADD", "register:40f0:8", ["const:692218:8", "const:4:8"]]
- 00692218 ["CALL", null, ["local:b0:8"]]
+ 00694250 ["INT_ADD", "register:40f0:8", ["const:694250:8", "const:4:8"]]
+ 00694250 ["CALL", null, ["local:b0:8"]]
- 00692218 bytes f5ffff97
+ 00694250 bytes f5ffff97
~~~


<a id="compare-ea41f6e459338879672a06e092d205a2"></a>

### [`00692280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692280.md) → [`006942b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006942b8.md) FUN_006942b8

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00686b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00686/00686b68.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00692420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692420.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00688ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00688/00688ba0.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00694458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694458.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00692308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692280.md#insn-00692308) · [`006923cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692280.md#insn-006923cc) · [`006923dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692280.md#insn-006923dc)
- 新版 [`00694340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006942b8.md#insn-00694340) · [`00694404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006942b8.md#insn-00694404) · [`00694414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006942b8.md#insn-00694414)

~~~diff
- 00692308 ["INT_ADD", "register:40f0:8", ["const:692308:8", "const:4:8"]]
- 00692308 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00694340 ["INT_ADD", "register:40f0:8", ["const:694340:8", "const:4:8"]]
+ 00694340 ["CALL", null, ["callee:00c5cae0:8"]]
- 00692308 bytes ae1b1794
+ 00694340 bytes e8211794
- 006923cc ["INT_ADD", "register:40f0:8", ["const:6923cc:8", "const:4:8"]]
- 006923cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00694404 ["INT_ADD", "register:40f0:8", ["const:694404:8", "const:4:8"]]
+ 00694404 ["CALL", null, ["callee:00c5cb00:8"]]
- 006923cc bytes 851b1794
+ 00694404 bytes bf211794
- 006923dc ["INT_ADD", "register:40f0:8", ["const:6923dc:8", "const:4:8"]]
- 006923dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00694414 ["INT_ADD", "register:40f0:8", ["const:694414:8", "const:4:8"]]
+ 00694414 ["CALL", null, ["callee:00c5cb00:8"]]
- 006923dc bytes 811b1794
+ 00694414 bytes bb211794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-932695efd894ce880be458548b3b64a0"></a>

### [`00692848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md) → [`00694880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md) FUN_00694880

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006871e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00687/006871e4.md) [`00692848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md) [`0084a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a0f0.md) · 呼出先 2件 [`00692848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0068921c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00689/0068921c.md) [`00694880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md) [`0084c838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c838.md) · 呼出先 2件 [`00694880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00692864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md#insn-00692864) · [`00692870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md#insn-00692870) · [`00692880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692848.md#insn-00692880)
- 新版 [`0069489c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md#insn-0069489c) · [`006948a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md#insn-006948a8) · [`006948b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/00694880.md#insn-006948b8)

~~~diff
- 00692864 ["INT_ADD", "register:40f0:8", ["const:692864:8", "const:4:8"]]
- 00692864 ["CALL", null, ["local:b0:8"]]
+ 0069489c ["INT_ADD", "register:40f0:8", ["const:69489c:8", "const:4:8"]]
+ 0069489c ["CALL", null, ["local:b0:8"]]
- 00692864 bytes f9ffff97
+ 0069489c bytes f9ffff97
- 00692870 ["INT_ADD", "register:40f0:8", ["const:692870:8", "const:4:8"]]
- 00692870 ["CALL", null, ["local:b0:8"]]
+ 006948a8 ["INT_ADD", "register:40f0:8", ["const:6948a8:8", "const:4:8"]]
+ 006948a8 ["CALL", null, ["local:b0:8"]]
- 00692870 bytes f6ffff97
+ 006948a8 bytes f6ffff97
- 00692880 ["INT_ADD", "register:40f0:8", ["const:692880:8", "const:4:8"]]
- 00692880 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006948b8 ["INT_ADD", "register:40f0:8", ["const:6948b8:8", "const:4:8"]]
+ 006948b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00692880 bytes 581a1794
+ 006948b8 bytes 92201794
~~~


<a id="compare-f48aa0045beee5d824e92c74858b8751"></a>

### [`00692898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692898.md) → [`006948d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006948d0.md) FUN_006948d0

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00687678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00687/00687678.md) [`00692898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692898.md) [`0084a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a0f0.md) · 呼出先 2件 [`00692898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692898.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`006896b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00689/006896b0.md) [`006948d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006948d0.md) [`0084c838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c838.md) · 呼出先 2件 [`006948d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006948d0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006928b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692898.md#insn-006928b8) · [`006928c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692898.md#insn-006928c4)
- 新版 [`006948f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006948d0.md#insn-006948f0) · [`006948fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006948d0.md#insn-006948fc)

~~~diff
- 006928b8 ["INT_ADD", "register:40f0:8", ["const:6928b8:8", "const:4:8"]]
- 006928b8 ["CALL", null, ["local:b0:8"]]
+ 006948f0 ["INT_ADD", "register:40f0:8", ["const:6948f0:8", "const:4:8"]]
+ 006948f0 ["CALL", null, ["local:b0:8"]]
- 006928b8 bytes f8ffff97
+ 006948f0 bytes f8ffff97
- 006928c4 ["INT_ADD", "register:40f0:8", ["const:6928c4:8", "const:4:8"]]
- 006928c4 ["CALL", null, ["local:b0:8"]]
+ 006948fc ["INT_ADD", "register:40f0:8", ["const:6948fc:8", "const:4:8"]]
+ 006948fc ["CALL", null, ["local:b0:8"]]
- 006928c4 bytes f5ffff97
+ 006948fc bytes f5ffff97
~~~


<a id="compare-8e319c3506a5f54172dd7eb8beeb29a5"></a>

### [`006958f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00695/006958f0.md) → [`00697928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00697/00697928.md) FUN_00697928

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0068eb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068e/0068eb6c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00690ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00690/00690ba4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00695910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00695/006958f0.md#insn-00695910)
- 新版 [`00697948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00697/00697928.md#insn-00697948)

~~~diff
- 00695910 ["INT_ADD", "register:40f0:8", ["const:695910:8", "const:4:8"]]
- 00695910 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00697948 ["INT_ADD", "register:40f0:8", ["const:697948:8", "const:4:8"]]
+ 00697948 ["CALL", null, ["callee:00c5cb00:8"]]
- 00695910 bytes 340e1794
+ 00697948 bytes 6e141794
~~~


<a id="compare-f94b7ae3f9b0099e6468f393ee68d09d"></a>

### [`0069eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eca4.md) → [`006a0cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0cdc.md) FUN_006a0cdc

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md)
- 新版 呼出元 1件 [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 1件 [`006a4c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0069eccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eca4.md#insn-0069eccc)
- 新版 [`006a0d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0cdc.md#insn-006a0d04)

~~~diff
- 0069eccc ["INT_ADD", "register:40f0:8", ["const:69eccc:8", "const:4:8"]]
- 0069eccc ["CALL", null, ["callee:006a4c1c:8"]]
+ 006a0d04 ["INT_ADD", "register:40f0:8", ["const:6a0d04:8", "const:4:8"]]
+ 006a0d04 ["CALL", null, ["callee:006a4c1c:8"]]
- 0069eccc bytes c60f0094
+ 006a0d04 bytes c60f0094
~~~


<a id="compare-0ff79989229967aecb534a1e013cf17f"></a>

### [`006a2be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md) → [`006a4c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md) FUN_006a4c1c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0069eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069e/0069eca4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006a2d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2d00.md) [`006a2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2ea8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`006a0cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a0/006a0cdc.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`006a4d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4d38.md) [`006a4ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4ee0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a2c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c40) · [`006a2c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c68) · [`006a2c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2be4.md#insn-006a2c94)
- 新版 [`006a4c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md#insn-006a4c78) · [`006a4ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md#insn-006a4ca0) · [`006a4ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4c1c.md#insn-006a4ccc)

~~~diff
- 006a2c40 ["INT_ADD", "register:40f0:8", ["const:6a2c40:8", "const:4:8"]]
- 006a2c40 ["CALL", null, ["callee:006a4d38:8"]]
+ 006a4c78 ["INT_ADD", "register:40f0:8", ["const:6a4c78:8", "const:4:8"]]
+ 006a4c78 ["CALL", null, ["callee:006a4d38:8"]]
- 006a2c40 bytes 30000094
+ 006a4c78 bytes 30000094
- 006a2c68 ["INT_ADD", "register:40f0:8", ["const:6a2c68:8", "const:4:8"]]
- 006a2c68 ["CALL", null, ["callee:006a4ee0:8"]]
+ 006a4ca0 ["INT_ADD", "register:40f0:8", ["const:6a4ca0:8", "const:4:8"]]
+ 006a4ca0 ["CALL", null, ["callee:006a4ee0:8"]]
- 006a2c68 bytes 90000094
+ 006a4ca0 bytes 90000094
- 006a2c94 ["INT_ADD", "register:40f0:8", ["const:6a2c94:8", "const:4:8"]]
- 006a2c94 ["CALL", null, ["callee:0043e144:8"]]
+ 006a4ccc ["INT_ADD", "register:40f0:8", ["const:6a4ccc:8", "const:4:8"]]
+ 006a4ccc ["CALL", null, ["callee:0043e144:8"]]
- 006a2c94 bytes a064f697
+ 006a4ccc bytes 1e65f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41b963f60d6e6cfe2be8803d4d11aa70"></a>

### [`006a3d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md) → [`006a5d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5d80.md) FUN_006a5d80

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a3d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md#insn-006a3d70) · [`006a3d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3d48.md#insn-006a3d78)
- 新版 [`006a5da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5d80.md#insn-006a5da8) · [`006a5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5d80.md#insn-006a5db0)

~~~diff
- 006a3d70 ["INT_ADD", "register:40f0:8", ["const:6a3d70:8", "const:4:8"]]
- 006a3d70 ["CALL", null, ["callee:00c5cda0:8"]]
+ 006a5da8 ["INT_ADD", "register:40f0:8", ["const:6a5da8:8", "const:4:8"]]
+ 006a5da8 ["CALL", null, ["callee:00c5cda0:8"]]
- 006a3d70 bytes c4d51694
+ 006a5da8 bytes fedb1694
- 006a3d78 ["INT_ADD", "register:40f0:8", ["const:6a3d78:8", "const:4:8"]]
- 006a3d78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006a5db0 ["INT_ADD", "register:40f0:8", ["const:6a5db0:8", "const:4:8"]]
+ 006a5db0 ["CALL", null, ["callee:00c5cb00:8"]]
- 006a3d78 bytes 1ad51694
+ 006a5db0 bytes 54db1694
~~~


<a id="compare-7d1de8033d39c639557236b991a4d19e"></a>

### [`006a41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md) → [`006a61e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a61e4.md) FUN_006a61e4

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a41c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a41ac.md#insn-006a41c4)
- 新版 [`006a61fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a61e4.md#insn-006a61fc)

~~~diff
- 006a41c4 ["INT_ADD", "register:40f0:8", ["const:6a41c4:8", "const:4:8"]]
- 006a41c4 ["CALL", null, ["callee:006a8528:8"]]
+ 006a61fc ["INT_ADD", "register:40f0:8", ["const:6a61fc:8", "const:4:8"]]
+ 006a61fc ["CALL", null, ["callee:006a8528:8"]]
- 006a41c4 bytes cb080094
+ 006a61fc bytes cb080094
~~~


<a id="compare-b2b92d967ca49324ac60e45f32327111"></a>

### [`006a56c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md) → [`006a7700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7700.md) FUN_006a7700

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`00910784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00910/00910784.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a5760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md#insn-006a5760) · [`006a57a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a56c8.md#insn-006a57a0)
- 新版 [`006a7798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7700.md#insn-006a7798) · [`006a77d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a7/006a7700.md#insn-006a77d8)

~~~diff
- 006a5760 ["INT_ADD", "register:40f0:8", ["const:6a5760:8", "const:4:8"]]
- 006a5760 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006a7798 ["INT_ADD", "register:40f0:8", ["const:6a7798:8", "const:4:8"]]
+ 006a7798 ["CALL", null, ["callee:00c5cae0:8"]]
- 006a5760 bytes 98ce1694
+ 006a7798 bytes d2d41694
- 006a57a0 ["INT_ADD", "register:40f0:8", ["const:6a57a0:8", "const:4:8"]]
- 006a57a0 ["CALL", null, ["callee:0043e144:8"]]
+ 006a77d8 ["INT_ADD", "register:40f0:8", ["const:6a77d8:8", "const:4:8"]]
+ 006a77d8 ["CALL", null, ["callee:0043e144:8"]]
- 006a57a0 bytes dd59f697
+ 006a77d8 bytes 5b5af697
~~~


<a id="compare-3c496d6f440f3b278b1aadd75da35141"></a>

### [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) → [`006a862c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md) FUN_006a862c

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006a65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65a4.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`006a65f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`006a85dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a85dc.md) [`006a862c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md) · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`006a862c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006a6614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a6614) · [`006a6620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a6620) · [`006a662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a65f4.md#insn-006a662c)
- 新版 [`006a864c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md#insn-006a864c) · [`006a8658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md#insn-006a8658) · [`006a8664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a862c.md#insn-006a8664)

~~~diff
- 006a6614 ["INT_ADD", "register:40f0:8", ["const:6a6614:8", "const:4:8"]]
- 006a6614 ["CALL", null, ["local:b0:8"]]
+ 006a864c ["INT_ADD", "register:40f0:8", ["const:6a864c:8", "const:4:8"]]
+ 006a864c ["CALL", null, ["local:b0:8"]]
- 006a6614 bytes f8ffff97
+ 006a864c bytes f8ffff97
- 006a6620 ["INT_ADD", "register:40f0:8", ["const:6a6620:8", "const:4:8"]]
- 006a6620 ["CALL", null, ["local:b0:8"]]
+ 006a8658 ["INT_ADD", "register:40f0:8", ["const:6a8658:8", "const:4:8"]]
+ 006a8658 ["CALL", null, ["local:b0:8"]]
- 006a6620 bytes f5ffff97
+ 006a8658 bytes f5ffff97
- 006a662c ["INT_ADD", "register:40f0:8", ["const:6a662c:8", "const:4:8"]]
- 006a662c ["CALL", null, ["callee:005c3dc8:8"]]
+ 006a8664 ["INT_ADD", "register:40f0:8", ["const:6a8664:8", "const:4:8"]]
+ 006a8664 ["CALL", null, ["callee:005c3dc8:8"]]
- 006a662c bytes 5c6dfc97
+ 006a8664 bytes d96dfc97
~~~


<a id="compare-f4fdb5dc183dda7516334a889da44b8d"></a>

### [`006b2aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2aac.md) → [`006b4ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4ae4.md) FUN_006b4ae4

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00711e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00711/00711e04.md) · 呼出先 1件 [`00641f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641f60.md)
- 新版 呼出元 1件 [`00713fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00713/00713fec.md) · 呼出先 1件 [`00643fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643fb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006b2ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2aac.md#insn-006b2ac0)
- 新版 [`006b4af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4ae4.md#insn-006b4af8)

~~~diff
- 006b2ac0 ["INT_ADD", "register:40f0:8", ["const:6b2ac0:8", "const:4:8"]]
- 006b2ac0 ["CALL", null, ["callee:00643fb4:8"]]
+ 006b4af8 ["INT_ADD", "register:40f0:8", ["const:6b4af8:8", "const:4:8"]]
+ 006b4af8 ["CALL", null, ["callee:00643fb4:8"]]
- 006b2ac0 bytes 283dfe97
+ 006b4af8 bytes 2f3dfe97
~~~


<a id="compare-a3c7796b00cca151da75cae161cec975"></a>

### [`006ba8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md) → [`006bc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc924.md) FUN_006bc924

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006b9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9378.md) [`006b9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b9dfc.md) [`006ba958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba958.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`006bb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb3b0.md) [`006bbe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bbe34.md) [`006bc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc990.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ba93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ba/006ba8ec.md#insn-006ba93c)
- 新版 [`006bc974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bc/006bc924.md#insn-006bc974)

~~~diff
- 006ba93c ["INT_ADD", "register:40f0:8", ["const:6ba93c:8", "const:4:8"]]
- 006ba93c ["CALL", null, ["callee:00c5cb00:8"]]
+ 006bc974 ["INT_ADD", "register:40f0:8", ["const:6bc974:8", "const:4:8"]]
+ 006bc974 ["CALL", null, ["callee:00c5cb00:8"]]
- 006ba93c bytes 297a1694
+ 006bc974 bytes 63801694
~~~


<a id="compare-27abc12d842f523e5991bc35cc302fb4"></a>

### [`006bfc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc00.md) → [`006c1c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c1/006c1c20.md) FUN_006c1c20

採用 · 移動量 `+0x2020` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006bfc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc00.md#insn-006bfc2c)
- 新版 [`006c1c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c1/006c1c20.md#insn-006c1c4c)

~~~diff
- 006bfc2c ["INT_ADD", "register:40f0:8", ["const:6bfc2c:8", "const:4:8"]]
- 006bfc2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 006c1c4c ["INT_ADD", "register:40f0:8", ["const:6c1c4c:8", "const:4:8"]]
+ 006c1c4c ["CALL", null, ["callee:00c5cb00:8"]]
- 006bfc2c bytes 6d651694
+ 006c1c4c bytes ad6b1694
~~~


<a id="compare-0b60f06214ef15faa9aa46c210d961b2"></a>

### [`006c12b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md) → [`006c32d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c32d0.md) FUN_006c32d0

採用 · 移動量 `+0x2020` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00470450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470450.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`00472680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472680.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c12e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md#insn-006c12e0) · [`006c12f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c12b0.md#insn-006c12f4)
- 新版 [`006c3300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c32d0.md#insn-006c3300) · [`006c3314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c32d0.md#insn-006c3314)

~~~diff
- 006c12e0 ["INT_ADD", "register:40f0:8", ["const:6c12e0:8", "const:4:8"]]
- 006c12e0 ["CALL", null, ["callee:00472680:8"]]
+ 006c3300 ["INT_ADD", "register:40f0:8", ["const:6c3300:8", "const:4:8"]]
+ 006c3300 ["CALL", null, ["callee:00472680:8"]]
- 006c12e0 bytes 5cbcf697
+ 006c3300 bytes e0bcf697
- 006c12f4 ["INT_ADD", "register:40f0:8", ["const:6c12f4:8", "const:4:8"]]
- 006c12f4 ["CALL", null, ["callee:00472680:8"]]
+ 006c3314 ["INT_ADD", "register:40f0:8", ["const:6c3314:8", "const:4:8"]]
+ 006c3314 ["CALL", null, ["callee:00472680:8"]]
- 006c12f4 bytes 57bcf697
+ 006c3314 bytes dbbcf697
~~~


<a id="compare-27c25786a5a7461808f24487d119ccee"></a>

### [`006c2228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md) → [`006c4248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c4/006c4248.md) FUN_006c4248

採用 · 移動量 `+0x2020` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006c242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c242c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`006c444c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c4/006c444c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c22d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md#insn-006c22d0) · [`006c2308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2228.md#insn-006c2308)
- 新版 [`006c42f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c4/006c4248.md#insn-006c42f0) · [`006c4328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c4/006c4248.md#insn-006c4328)

~~~diff
- 006c22d0 ["INT_ADD", "register:40f0:8", ["const:6c22d0:8", "const:4:8"]]
- 006c22d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006c42f0 ["INT_ADD", "register:40f0:8", ["const:6c42f0:8", "const:4:8"]]
+ 006c42f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 006c22d0 bytes bc5b1694
+ 006c42f0 bytes fc611694
- 006c2308 ["INT_ADD", "register:40f0:8", ["const:6c2308:8", "const:4:8"]]
- 006c2308 ["CALL", null, ["callee:0043e144:8"]]
+ 006c4328 ["INT_ADD", "register:40f0:8", ["const:6c4328:8", "const:4:8"]]
+ 006c4328 ["CALL", null, ["callee:0043e144:8"]]
- 006c2308 bytes 03e7f597
+ 006c4328 bytes 87e7f597
~~~


<a id="compare-3b05be482dd1d2f0397b01f4f2336ff7"></a>

### [`006c34d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c34d0.md) → [`006c54f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c54f0.md) FUN_006c54f0

採用 · 移動量 `+0x2020` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c34f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c34d0.md#insn-006c34f4)
- 新版 [`006c5514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c54f0.md#insn-006c5514)

~~~diff
- 006c34f4 ["INT_ADD", "register:40f0:8", ["const:6c34f4:8", "const:4:8"]]
- 006c34f4 ["CALL", null, ["callee:006c56ac:8"]]
+ 006c5514 ["INT_ADD", "register:40f0:8", ["const:6c5514:8", "const:4:8"]]
+ 006c5514 ["CALL", null, ["callee:006c56ac:8"]]
- 006c34f4 bytes 66000094
+ 006c5514 bytes 66000094
~~~


<a id="compare-2e470b23e1efb67e640c529d63cf47bb"></a>

### [`006c3504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3504.md) → [`006c5524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5524.md) FUN_006c5524

採用 · 移動量 `+0x2020` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`006e97b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e9/006e97b8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 2件 [`0064d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064d/0064d600.md) [`006eb89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb89c.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c351c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3504.md#insn-006c351c)
- 新版 [`006c553c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5524.md#insn-006c553c)

~~~diff
- 006c351c ["INT_ADD", "register:40f0:8", ["const:6c351c:8", "const:4:8"]]
- 006c351c ["CALL", null, ["callee:006c56ac:8"]]
+ 006c553c ["INT_ADD", "register:40f0:8", ["const:6c553c:8", "const:4:8"]]
+ 006c553c ["CALL", null, ["callee:006c56ac:8"]]
- 006c351c bytes 5c000094
+ 006c553c bytes 5c000094
~~~


<a id="compare-0b6b1ad9bccd7db34872cc4158b7a924"></a>

### [`006c35c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c35c8.md) → [`006c55e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c55e8.md) FUN_006c55e8

採用 · 移動量 `+0x2020` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c35f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c35c8.md#insn-006c35f8)
- 新版 [`006c5618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c55e8.md#insn-006c5618)

~~~diff
- 006c35f8 ["INT_ADD", "register:40f0:8", ["const:6c35f8:8", "const:4:8"]]
- 006c35f8 ["CALL", null, ["callee:006c56ac:8"]]
+ 006c5618 ["INT_ADD", "register:40f0:8", ["const:6c5618:8", "const:4:8"]]
+ 006c5618 ["CALL", null, ["callee:006c56ac:8"]]
- 006c35f8 bytes 25000094
+ 006c5618 bytes 25000094
~~~


<a id="compare-03b5c44a740fd416a8b90e659059b007"></a>

### [`006c3614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3614.md) → [`006c5634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5634.md) FUN_006c5634

採用 · 移動量 `+0x2020` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`008f4d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f4/008f4d10.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 3件 [`006e8268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e8/006e8268.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`008f74e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f7/008f74e8.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3614.md#insn-006c3630)
- 新版 [`006c5650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5634.md#insn-006c5650)

~~~diff
- 006c3630 ["INT_ADD", "register:40f0:8", ["const:6c3630:8", "const:4:8"]]
- 006c3630 ["CALL", null, ["callee:006c56ac:8"]]
+ 006c5650 ["INT_ADD", "register:40f0:8", ["const:6c5650:8", "const:4:8"]]
+ 006c5650 ["CALL", null, ["callee:006c56ac:8"]]
- 006c3630 bytes 17000094
+ 006c5650 bytes 17000094
~~~


<a id="compare-6980a1889d45674619aa0ed0ffb3bbbe"></a>

### [`006c3640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3640.md) → [`006c5660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5660.md) FUN_006c5660

採用 · 移動量 `+0x2020` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 1件 [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c3658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3640.md#insn-006c3658)
- 新版 [`006c5678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5660.md#insn-006c5678)

~~~diff
- 006c3658 ["INT_ADD", "register:40f0:8", ["const:6c3658:8", "const:4:8"]]
- 006c3658 ["CALL", null, ["callee:006c56ac:8"]]
+ 006c5678 ["INT_ADD", "register:40f0:8", ["const:6c5678:8", "const:4:8"]]
+ 006c5678 ["CALL", null, ["callee:006c56ac:8"]]
- 006c3658 bytes 0d000094
+ 006c5678 bytes 0d000094
~~~


<a id="compare-e184c2823b0442c7dbaa92b183a6cd14"></a>

### [`006c3668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3668.md) → [`006c5688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5688.md) FUN_006c5688

採用 · 移動量 `+0x2020` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`006e97b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e9/006e97b8.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`006c368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c368c.md)
- 新版 呼出元 6件 [`0064d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0064d/0064d600.md) [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) [`006eb89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb89c.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 1件 [`006c56ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c56ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c3/006c3668.md#insn-006c367c)
- 新版 [`006c569c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c5/006c5688.md#insn-006c569c)

~~~diff
- 006c367c ["INT_ADD", "register:40f0:8", ["const:6c367c:8", "const:4:8"]]
- 006c367c ["CALL", null, ["callee:006c56ac:8"]]
+ 006c569c ["INT_ADD", "register:40f0:8", ["const:6c569c:8", "const:4:8"]]
+ 006c569c ["CALL", null, ["callee:006c56ac:8"]]
- 006c367c bytes 04000094
+ 006c569c bytes 04000094
~~~


<a id="compare-25a4f3dbb5b69656b915a1a84e18c257"></a>

### [`006c4098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md) → [`006c60b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c60b8.md) FUN_006c60b8

採用 · 移動量 `+0x2020` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 2件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 2件 [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006c40d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c40d4) · [`006c4100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c4100) · [`006c4110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md#insn-006c4110)
- 新版 [`006c60f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c60b8.md#insn-006c60f4) · [`006c6120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c60b8.md#insn-006c6120) · [`006c6130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c60b8.md#insn-006c6130)

~~~diff
- 006c40d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 006c40d4 ["INT_ADD", "register:40f0:8", ["const:6c40d4:8", "const:4:8"]]
- 006c40d4 ["CALLIND", null, ["register:0:8"]]
+ 006c60f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 006c60f4 ["INT_ADD", "register:40f0:8", ["const:6c60f4:8", "const:4:8"]]
+ 006c60f4 ["CALLIND", null, ["register:0:8"]]
- 006c40d4 bytes 20013fd6
+ 006c60f4 bytes 20013fd6
- 006c4100 ["COPY", "register:0:8", ["register:4040:8"]]
- 006c4100 ["INT_ADD", "register:40f0:8", ["const:6c4100:8", "const:4:8"]]
- 006c4100 ["CALLIND", null, ["register:0:8"]]
+ 006c6120 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006c6120 ["INT_ADD", "register:40f0:8", ["const:6c6120:8", "const:4:8"]]
+ 006c6120 ["CALLIND", null, ["register:0:8"]]
- 006c4100 bytes 00013fd6
+ 006c6120 bytes 00013fd6
- 006c4110 ["INT_ADD", "register:40f0:8", ["const:6c4110:8", "const:4:8"]]
- 006c4110 ["CALL", null, ["callee:0057e448:8"]]
+ 006c6130 ["INT_ADD", "register:40f0:8", ["const:6c6130:8", "const:4:8"]]
+ 006c6130 ["CALL", null, ["callee:0057e448:8"]]
- 006c4110 bytes 42e0fa97
+ 006c6130 bytes c6e0fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d9d77d1bc0a882e81cbacbae122d635"></a>

### [`006d0660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md) → [`006d2744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d2/006d2744.md) FUN_006d2744

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d0680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md#insn-006d0680) · [`006d0690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0660.md#insn-006d0690)
- 新版 [`006d2764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d2/006d2744.md#insn-006d2764) · [`006d2774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d2/006d2744.md#insn-006d2774)

~~~diff
- 006d0680 ["COPY", "register:0:8", ["register:4040:8"]]
- 006d0680 ["INT_ADD", "register:40f0:8", ["const:6d0680:8", "const:4:8"]]
- 006d0680 ["CALLIND", null, ["register:0:8"]]
+ 006d2764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006d2764 ["INT_ADD", "register:40f0:8", ["const:6d2764:8", "const:4:8"]]
+ 006d2764 ["CALLIND", null, ["register:0:8"]]
- 006d0680 bytes 00013fd6
+ 006d2764 bytes 00013fd6
- 006d0690 ["INT_ADD", "register:40f0:8", ["const:6d0690:8", "const:4:8"]]
- 006d0690 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006d2774 ["INT_ADD", "register:40f0:8", ["const:6d2774:8", "const:4:8"]]
+ 006d2774 ["CALL", null, ["callee:00c5cb00:8"]]
- 006d0690 bytes d4221694
+ 006d2774 bytes e3281694
~~~


<a id="compare-e895ebc6802f381b040154d37a3a969f"></a>

### [`006d166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md) → [`006d3750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3750.md) FUN_006d3750

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006d4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d4/006d4250.md) [`006d87fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d87fc.md) · 呼出先 3件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`006d62b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`006d6334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d6/006d6334.md) [`006da8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006da/006da8e0.md) · 呼出先 3件 [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`006d839c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d16ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d16ac) · [`006d16d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d16d8) · [`006d1704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md#insn-006d1704)
- 新版 [`006d3790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3750.md#insn-006d3790) · [`006d37bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3750.md#insn-006d37bc) · [`006d37e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3750.md#insn-006d37e8)

~~~diff
- 006d16ac ["INT_ADD", "register:40f0:8", ["const:6d16ac:8", "const:4:8"]]
- 006d16ac ["CALL", null, ["callee:006d839c:8"]]
+ 006d3790 ["INT_ADD", "register:40f0:8", ["const:6d3790:8", "const:4:8"]]
+ 006d3790 ["CALL", null, ["callee:006d839c:8"]]
- 006d16ac bytes 03130094
+ 006d3790 bytes 03130094
- 006d16d8 ["INT_ADD", "register:40f0:8", ["const:6d16d8:8", "const:4:8"]]
- 006d16d8 ["CALL", null, ["callee:006d839c:8"]]
+ 006d37bc ["INT_ADD", "register:40f0:8", ["const:6d37bc:8", "const:4:8"]]
+ 006d37bc ["CALL", null, ["callee:006d839c:8"]]
- 006d16d8 bytes f8120094
+ 006d37bc bytes f8120094
- 006d1704 ["INT_ADD", "register:40f0:8", ["const:6d1704:8", "const:4:8"]]
- 006d1704 ["CALL", null, ["callee:006d839c:8"]]
+ 006d37e8 ["INT_ADD", "register:40f0:8", ["const:6d37e8:8", "const:4:8"]]
+ 006d37e8 ["CALL", null, ["callee:006d839c:8"]]
- 006d1704 bytes ed120094
+ 006d37e8 bytes ed120094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-494798a06d2456832bf815a2eb3adfe0"></a>

### [`006d2380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md) → [`006d4464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d4464.md) FUN_006d4464

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0098995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00989/0098995c.md) · 呼出先 3件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d23a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23a4) · [`006d23bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23bc) · [`006d23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d2380.md#insn-006d23e0)
- 新版 [`006d4488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d4464.md#insn-006d4488) · [`006d44a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d4464.md#insn-006d44a0) · [`006d44c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d4464.md#insn-006d44c4)

~~~diff
- 006d23a4 ["INT_ADD", "register:40f0:8", ["const:6d23a4:8", "const:4:8"]]
- 006d23a4 ["CALL", null, ["callee:00c58920:8"]]
+ 006d4488 ["INT_ADD", "register:40f0:8", ["const:6d4488:8", "const:4:8"]]
+ 006d4488 ["CALL", null, ["callee:00c58920:8"]]
- 006d23a4 bytes 130b1694
+ 006d4488 bytes 26111694
- 006d23bc ["INT_ADD", "register:40f0:8", ["const:6d23bc:8", "const:4:8"]]
- 006d23bc ["CALL", null, ["callee:00c58950:8"]]
+ 006d44a0 ["INT_ADD", "register:40f0:8", ["const:6d44a0:8", "const:4:8"]]
+ 006d44a0 ["CALL", null, ["callee:00c58950:8"]]
- 006d23bc bytes 190b1694
+ 006d44a0 bytes 2c111694
- 006d23e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 006d23e0 ["INT_ADD", "register:40f0:8", ["const:6d23e0:8", "const:4:8"]]
- 006d23e0 ["CALLIND", null, ["register:0:8"]]
+ 006d44c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 006d44c4 ["INT_ADD", "register:40f0:8", ["const:6d44c4:8", "const:4:8"]]
+ 006d44c4 ["CALLIND", null, ["register:0:8"]]
- 006d23e0 bytes 00013fd6
+ 006d44c4 bytes 00013fd6
~~~


<a id="compare-238f76eae498bf29277cbd4bc9c255a4"></a>

### [`006d62b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md) → [`006d839c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md) FUN_006d839c

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 17件 [`006c570c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c5/006c570c.md) [`006c6898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c6898.md) [`006c7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c7/006c7224.md) [`006d166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d166c.md) [`006d8b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d8/006d8b7c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006d63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d63dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 17件 [`006c772c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c7/006c772c.md) [`006c88b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c8/006c88b8.md) [`006c9244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c9/006c9244.md) [`006d3750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3750.md) [`006dac60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006da/006dac60.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`006d84c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d84c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d6314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6314) · [`006d6334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6334) · [`006d6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d62b8.md#insn-006d6370)
- 新版 [`006d83f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md#insn-006d83f8) · [`006d8418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md#insn-006d8418) · [`006d8454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d839c.md#insn-006d8454)

~~~diff
- 006d6314 ["INT_ADD", "register:40f0:8", ["const:6d6314:8", "const:4:8"]]
- 006d6314 ["CALL", null, ["callee:006d84c0:8"]]
+ 006d83f8 ["INT_ADD", "register:40f0:8", ["const:6d83f8:8", "const:4:8"]]
+ 006d83f8 ["CALL", null, ["callee:006d84c0:8"]]
- 006d6314 bytes 32000094
+ 006d83f8 bytes 32000094
- 006d6334 ["INT_ADD", "register:40f0:8", ["const:6d6334:8", "const:4:8"]]
- 006d6334 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006d8418 ["INT_ADD", "register:40f0:8", ["const:6d8418:8", "const:4:8"]]
+ 006d8418 ["CALL", null, ["callee:00c5cae0:8"]]
- 006d6334 bytes a30b1694
+ 006d8418 bytes b2111694
- 006d6370 ["INT_ADD", "register:40f0:8", ["const:6d6370:8", "const:4:8"]]
- 006d6370 ["CALL", null, ["callee:0043e144:8"]]
+ 006d8454 ["INT_ADD", "register:40f0:8", ["const:6d8454:8", "const:4:8"]]
+ 006d8454 ["CALL", null, ["callee:0043e144:8"]]
- 006d6370 bytes e996f597
+ 006d8454 bytes 3c97f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37a1c1b133312904411afb88110313ee"></a>

### [`006d672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md) → [`006d8810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d8810.md) FUN_006d8810

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006c570c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c5/006c570c.md) [`006c67a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c6/006c67a8.md) [`006c7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c7/006c7224.md) [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) · 呼出先 2件 [`006d672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`006c772c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c7/006c772c.md) [`006c87c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c8/006c87c8.md) [`006c9244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c9/006c9244.md) [`006cdf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cd/006cdf6c.md) [`006cf070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cf/006cf070.md) · 呼出先 2件 [`006d8810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d8810.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md#insn-006d674c) · [`006d6758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d6/006d672c.md#insn-006d6758)
- 新版 [`006d8830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d8810.md#insn-006d8830) · [`006d883c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d8/006d8810.md#insn-006d883c)

~~~diff
- 006d674c ["INT_ADD", "register:40f0:8", ["const:6d674c:8", "const:4:8"]]
- 006d674c ["CALL", null, ["local:b0:8"]]
+ 006d8830 ["INT_ADD", "register:40f0:8", ["const:6d8830:8", "const:4:8"]]
+ 006d8830 ["CALL", null, ["local:b0:8"]]
- 006d674c bytes f8ffff97
+ 006d8830 bytes f8ffff97
- 006d6758 ["INT_ADD", "register:40f0:8", ["const:6d6758:8", "const:4:8"]]
- 006d6758 ["CALL", null, ["local:b0:8"]]
+ 006d883c ["INT_ADD", "register:40f0:8", ["const:6d883c:8", "const:4:8"]]
+ 006d883c ["CALL", null, ["local:b0:8"]]
- 006d6758 bytes f5ffff97
+ 006d883c bytes f5ffff97
~~~


<a id="compare-ee376ee0646d43a37b6071313768bbef"></a>

### [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) → [`006d9518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9518.md) FUN_006d9518

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006cbca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbca0.md) [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) · 呼出先 2件 [`006d7434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`006cdd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cd/006cdd84.md) [`006d9518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9518.md) · 呼出先 2件 [`006d9518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9518.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d7454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md#insn-006d7454) · [`006d7460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7434.md#insn-006d7460)
- 新版 [`006d9538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9518.md#insn-006d9538) · [`006d9544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9518.md#insn-006d9544)

~~~diff
- 006d7454 ["INT_ADD", "register:40f0:8", ["const:6d7454:8", "const:4:8"]]
- 006d7454 ["CALL", null, ["local:b0:8"]]
+ 006d9538 ["INT_ADD", "register:40f0:8", ["const:6d9538:8", "const:4:8"]]
+ 006d9538 ["CALL", null, ["local:b0:8"]]
- 006d7454 bytes f8ffff97
+ 006d9538 bytes f8ffff97
- 006d7460 ["INT_ADD", "register:40f0:8", ["const:6d7460:8", "const:4:8"]]
- 006d7460 ["CALL", null, ["local:b0:8"]]
+ 006d9544 ["INT_ADD", "register:40f0:8", ["const:6d9544:8", "const:4:8"]]
+ 006d9544 ["CALL", null, ["local:b0:8"]]
- 006d7460 bytes f5ffff97
+ 006d9544 bytes f5ffff97
~~~


<a id="compare-9ac08f99ec504b97c835ddd665645858"></a>

### [`006d7478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7478.md) → [`006d955c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d955c.md) FUN_006d955c

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006d0300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d0300.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md)
- 新版 呼出元 1件 [`006d23e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d2/006d23e4.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006d7488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7478.md#insn-006d7488)
- 新版 [`006d956c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d955c.md#insn-006d956c)

~~~diff
- 006d7488 ["INT_ADD", "register:40f0:8", ["const:6d7488:8", "const:4:8"]]
- 006d7488 ["CALL", null, ["callee:00c5f4d0:8"]]
+ 006d956c ["INT_ADD", "register:40f0:8", ["const:6d956c:8", "const:4:8"]]
+ 006d956c ["CALL", null, ["callee:00c5f4d0:8"]]
- 006d7488 bytes ca111694
+ 006d956c bytes d9171694
~~~


<a id="compare-68e345e99731c8df13c1727e1fec4d13"></a>

### [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) → [`006dd564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md) FUN_006dd564

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 4件 [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 4件 [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006db498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db498) · [`006db4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db4a8) · [`006db4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md#insn-006db4b4)
- 新版 [`006dd57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md#insn-006dd57c) · [`006dd58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md#insn-006dd58c) · [`006dd598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md#insn-006dd598)

~~~diff
- 006db498 ["INT_ADD", "register:40f0:8", ["const:6db498:8", "const:4:8"]]
- 006db498 ["CALL", null, ["callee:00482718:8"]]
+ 006dd57c ["INT_ADD", "register:40f0:8", ["const:6dd57c:8", "const:4:8"]]
+ 006dd57c ["CALL", null, ["callee:00482718:8"]]
- 006db498 bytes 1494f697
+ 006dd57c bytes 6794f697
- 006db4a8 ["INT_ADD", "register:40f0:8", ["const:6db4a8:8", "const:4:8"]]
- 006db4a8 ["CALL", null, ["callee:00482ce4:8"]]
+ 006dd58c ["INT_ADD", "register:40f0:8", ["const:6dd58c:8", "const:4:8"]]
+ 006dd58c ["CALL", null, ["callee:00482ce4:8"]]
- 006db4a8 bytes 8395f697
+ 006dd58c bytes d695f697
- 006db4b4 ["INT_ADD", "register:40f0:8", ["const:6db4b4:8", "const:4:8"]]
- 006db4b4 ["CALL", null, ["callee:004826b8:8"]]
+ 006dd598 ["INT_ADD", "register:40f0:8", ["const:6dd598:8", "const:4:8"]]
+ 006dd598 ["CALL", null, ["callee:004826b8:8"]]
- 006db4b4 bytes f593f697
+ 006dd598 bytes 4894f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6500837000a61bcd1074ff51b8d8c006"></a>

### [`006dca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dca90.md) → [`006deb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006de/006deb74.md) FUN_006deb74

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006dcaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dca90.md#insn-006dcaa8)
- 新版 [`006deb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006de/006deb74.md#insn-006deb8c)

~~~diff
- 006dcaa8 ["INT_ADD", "register:40f0:8", ["const:6dcaa8:8", "const:4:8"]]
- 006dcaa8 ["CALL", null, ["callee:005c3dc8:8"]]
+ 006deb8c ["INT_ADD", "register:40f0:8", ["const:6deb8c:8", "const:4:8"]]
+ 006deb8c ["CALL", null, ["callee:005c3dc8:8"]]
- 006dcaa8 bytes 3d94fb97
+ 006deb8c bytes 8f94fb97
~~~


<a id="compare-985eeb0437871be0fd335ce8cbbc11b4"></a>

### [`006dff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md) → [`006e2034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2034.md) FUN_006e2034

採用 · 移動量 `+0x20e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 6件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) [`008c98f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c9/008c98f0.md) [`0094c294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094c/0094c294.md) [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006dffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006dffd0) · [`006e0000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006e0000) · [`006e0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006dff50.md#insn-006e0014)
- 新版 [`006e20b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2034.md#insn-006e20b4) · [`006e20e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2034.md#insn-006e20e4) · [`006e20f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2034.md#insn-006e20f8)

~~~diff
- 006dffd0 ["INT_ADD", "register:40f0:8", ["const:6dffd0:8", "const:4:8"]]
- 006dffd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006e20b4 ["INT_ADD", "register:40f0:8", ["const:6e20b4:8", "const:4:8"]]
+ 006e20b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 006dffd0 bytes 7ce41594
+ 006e20b4 bytes 8bea1594
- 006e0000 ["INT_ADD", "register:40f0:8", ["const:6e0000:8", "const:4:8"]]
- 006e0000 ["CALL", null, ["callee:00c5cc50:8"]]
+ 006e20e4 ["INT_ADD", "register:40f0:8", ["const:6e20e4:8", "const:4:8"]]
+ 006e20e4 ["CALL", null, ["callee:00c5cc50:8"]]
- 006e0000 bytes cce41594
+ 006e20e4 bytes dbea1594
- 006e0014 ["INT_ADD", "register:40f0:8", ["const:6e0014:8", "const:4:8"]]
- 006e0014 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e20f8 ["INT_ADD", "register:40f0:8", ["const:6e20f8:8", "const:4:8"]]
+ 006e20f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0014 bytes 73e41594
+ 006e20f8 bytes 82ea1594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77b533531712566b7728ea60230c39ae"></a>

### [`006e07c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md) → [`006e28ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e28ac.md) FUN_006e28ac

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e0808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0808) · [`006e0818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0818) · [`006e0828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e07c8.md#insn-006e0828)
- 新版 [`006e28ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e28ac.md#insn-006e28ec) · [`006e28fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e28ac.md#insn-006e28fc) · [`006e290c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e28ac.md#insn-006e290c)

~~~diff
- 006e0808 ["INT_ADD", "register:40f0:8", ["const:6e0808:8", "const:4:8"]]
- 006e0808 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e28ec ["INT_ADD", "register:40f0:8", ["const:6e28ec:8", "const:4:8"]]
+ 006e28ec ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0808 bytes 76e21594
+ 006e28ec bytes 85e81594
- 006e0818 ["INT_ADD", "register:40f0:8", ["const:6e0818:8", "const:4:8"]]
- 006e0818 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e28fc ["INT_ADD", "register:40f0:8", ["const:6e28fc:8", "const:4:8"]]
+ 006e28fc ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0818 bytes 72e21594
+ 006e28fc bytes 81e81594
- 006e0828 ["INT_ADD", "register:40f0:8", ["const:6e0828:8", "const:4:8"]]
- 006e0828 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e290c ["INT_ADD", "register:40f0:8", ["const:6e290c:8", "const:4:8"]]
+ 006e290c ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0828 bytes 6ee21594
+ 006e290c bytes 7de81594
~~~


<a id="compare-3236fbc87a76c617b36b80dae7b851d0"></a>

### [`006e0844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md) → [`006e2928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2928.md) FUN_006e2928

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e0884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e0884) · [`006e0894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e0894) · [`006e08a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e0844.md#insn-006e08a4)
- 新版 [`006e2968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2928.md#insn-006e2968) · [`006e2978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2928.md#insn-006e2978) · [`006e2988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2928.md#insn-006e2988)

~~~diff
- 006e0884 ["INT_ADD", "register:40f0:8", ["const:6e0884:8", "const:4:8"]]
- 006e0884 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e2968 ["INT_ADD", "register:40f0:8", ["const:6e2968:8", "const:4:8"]]
+ 006e2968 ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0884 bytes 57e21594
+ 006e2968 bytes 66e81594
- 006e0894 ["INT_ADD", "register:40f0:8", ["const:6e0894:8", "const:4:8"]]
- 006e0894 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e2978 ["INT_ADD", "register:40f0:8", ["const:6e2978:8", "const:4:8"]]
+ 006e2978 ["CALL", null, ["callee:00c5cb00:8"]]
- 006e0894 bytes 53e21594
+ 006e2978 bytes 62e81594
- 006e08a4 ["INT_ADD", "register:40f0:8", ["const:6e08a4:8", "const:4:8"]]
- 006e08a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 006e2988 ["INT_ADD", "register:40f0:8", ["const:6e2988:8", "const:4:8"]]
+ 006e2988 ["CALL", null, ["callee:00c5cb00:8"]]
- 006e08a4 bytes 4fe21594
+ 006e2988 bytes 5ee81594
~~~


<a id="compare-4a1335974858211357af5b0ca6c998ba"></a>

### [`006e099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md) → [`006e2a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2a80.md) FUN_006e2a80

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e09cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e09cc) · [`006e09e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e09e4) · [`006e0a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e0/006e099c.md#insn-006e0a00)
- 新版 [`006e2ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2a80.md#insn-006e2ab0) · [`006e2ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2a80.md#insn-006e2ac8) · [`006e2ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e2/006e2a80.md#insn-006e2ae4)

~~~diff
- 006e09cc ["INT_ADD", "register:40f0:8", ["const:6e09cc:8", "const:4:8"]]
- 006e09cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 006e2ab0 ["INT_ADD", "register:40f0:8", ["const:6e2ab0:8", "const:4:8"]]
+ 006e2ab0 ["CALL", null, ["callee:00c5cae0:8"]]
- 006e09cc bytes fde11594
+ 006e2ab0 bytes 0ce81594
- 006e09e4 ["INT_ADD", "register:40f0:8", ["const:6e09e4:8", "const:4:8"]]
- 006e09e4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 006e2ac8 ["INT_ADD", "register:40f0:8", ["const:6e2ac8:8", "const:4:8"]]
+ 006e2ac8 ["CALL", null, ["callee:00c5cc50:8"]]
- 006e09e4 bytes 53e21594
+ 006e2ac8 bytes 62e81594
- 006e0a00 ["INT_ADD", "register:40f0:8", ["const:6e0a00:8", "const:4:8"]]
- 006e0a00 ["CALL", null, ["callee:00472de0:8"]]
+ 006e2ae4 ["INT_ADD", "register:40f0:8", ["const:6e2ae4:8", "const:4:8"]]
+ 006e2ae4 ["CALL", null, ["callee:00472de0:8"]]
- 006e0a00 bytes 6c40f697
+ 006e2ae4 bytes bf40f697
~~~


<a id="compare-933725ec4ffdd042d431c34a0655cb62"></a>

### [`006e8f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md) → [`006eb04c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb04c.md) FUN_006eb04c

採用 · 移動量 `+0x20e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 3件 [`006c45d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 3件 [`006c65f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c65f4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006e8f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f7c) · [`006e8f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f84) · [`006e8f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e8/006e8f68.md#insn-006e8f8c)
- 新版 [`006eb060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb04c.md#insn-006eb060) · [`006eb068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb04c.md#insn-006eb068) · [`006eb070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006eb/006eb04c.md#insn-006eb070)

~~~diff
- 006e8f7c ["INT_ADD", "register:40f0:8", ["const:6e8f7c:8", "const:4:8"]]
- 006e8f7c ["CALL", null, ["callee:006c65f4:8"]]
+ 006eb060 ["INT_ADD", "register:40f0:8", ["const:6eb060:8", "const:4:8"]]
+ 006eb060 ["CALL", null, ["callee:006c65f4:8"]]
- 006e8f7c bytes 966dff97
+ 006eb060 bytes 656dff97
- 006e8f84 ["INT_ADD", "register:40f0:8", ["const:6e8f84:8", "const:4:8"]]
- 006e8f84 ["CALL", null, ["callee:006c65f4:8"]]
+ 006eb068 ["INT_ADD", "register:40f0:8", ["const:6eb068:8", "const:4:8"]]
+ 006eb068 ["CALL", null, ["callee:006c65f4:8"]]
- 006e8f84 bytes 946dff97
+ 006eb068 bytes 636dff97
- 006e8f8c ["INT_ADD", "register:40f0:8", ["const:6e8f8c:8", "const:4:8"]]
- 006e8f8c ["CALL", null, ["callee:006c65f4:8"]]
+ 006eb070 ["INT_ADD", "register:40f0:8", ["const:6eb070:8", "const:4:8"]]
+ 006eb070 ["CALL", null, ["callee:006c65f4:8"]]
- 006e8f8c bytes 926dff97
+ 006eb070 bytes 616dff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31d1ffbc1662895b3a1760a339aa14b6"></a>

### [`006ecae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md) → [`006eebb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ee/006eebb0.md) FUN_006eebb0

採用 · 移動量 `+0x20d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006ecb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb08) · [`006ecb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb1c) · [`006ecb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ec/006ecae0.md#insn-006ecb24)
- 新版 [`006eebd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ee/006eebb0.md#insn-006eebd8) · [`006eebec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ee/006eebb0.md#insn-006eebec) · [`006eebf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ee/006eebb0.md#insn-006eebf4)

~~~diff
- 006ecb08 ["INT_ADD", "register:40f0:8", ["const:6ecb08:8", "const:4:8"]]
- 006ecb08 ["CALL", null, ["callee:00c58950:8"]]
+ 006eebd8 ["INT_ADD", "register:40f0:8", ["const:6eebd8:8", "const:4:8"]]
+ 006eebd8 ["CALL", null, ["callee:00c58950:8"]]
- 006ecb08 bytes 46a11594
+ 006eebd8 bytes 5ea71594
- 006ecb1c ["COPY", "register:0:8", ["register:4040:8"]]
- 006ecb1c ["INT_ADD", "register:40f0:8", ["const:6ecb1c:8", "const:4:8"]]
- 006ecb1c ["CALLIND", null, ["register:0:8"]]
+ 006eebec ["COPY", "register:0:8", ["register:4040:8"]]
+ 006eebec ["INT_ADD", "register:40f0:8", ["const:6eebec:8", "const:4:8"]]
+ 006eebec ["CALLIND", null, ["register:0:8"]]
- 006ecb1c bytes 00013fd6
+ 006eebec bytes 00013fd6
- 006ecb24 ["INT_ADD", "register:40f0:8", ["const:6ecb24:8", "const:4:8"]]
- 006ecb24 ["CALL", null, ["callee:00c5cad0:8"]]
+ 006eebf4 ["INT_ADD", "register:40f0:8", ["const:6eebf4:8", "const:4:8"]]
+ 006eebf4 ["CALL", null, ["callee:00c5cad0:8"]]
- 006ecb24 bytes a3b11594
+ 006eebf4 bytes b7b71594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b253c5c5621b8252ae7841ff6981254"></a>

### [`006f0820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md) → [`006f28f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f2/006f28f0.md) FUN_006f28f0

採用 · 移動量 `+0x20d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`006efb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ef/006efb58.md) [`006fde40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fde40.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`00ab5fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab5/00ab5fe8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 4件 [`006f1c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f1/006f1c28.md) [`006fff08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006fff08.md) [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) [`00ab9324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab9/00ab9324.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f0844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f0844) · [`006f088c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f088c) · [`006f08ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f0/006f0820.md#insn-006f08ac)
- 新版 [`006f2914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f2/006f28f0.md#insn-006f2914) · [`006f295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f2/006f28f0.md#insn-006f295c) · [`006f297c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f2/006f28f0.md#insn-006f297c)

~~~diff
- 006f0844 ["INT_ADD", "register:40f0:8", ["const:6f0844:8", "const:4:8"]]
- 006f0844 ["CALL", null, ["callee:00c5cc30:8"]]
+ 006f2914 ["INT_ADD", "register:40f0:8", ["const:6f2914:8", "const:4:8"]]
+ 006f2914 ["CALL", null, ["callee:00c5cc30:8"]]
- 006f0844 bytes b3a21594
+ 006f2914 bytes c7a81594
- 006f088c ["INT_ADD", "register:40f0:8", ["const:6f088c:8", "const:4:8"]]
- 006f088c ["CALL", null, ["callee:00c5cae0:8"]]
+ 006f295c ["INT_ADD", "register:40f0:8", ["const:6f295c:8", "const:4:8"]]
+ 006f295c ["CALL", null, ["callee:00c5cae0:8"]]
- 006f088c bytes 4da21594
+ 006f295c bytes 61a81594
- 006f08ac ["INT_ADD", "register:40f0:8", ["const:6f08ac:8", "const:4:8"]]
- 006f08ac ["CALL", null, ["callee:00c5cb90:8"]]
+ 006f297c ["INT_ADD", "register:40f0:8", ["const:6f297c:8", "const:4:8"]]
+ 006f297c ["CALL", null, ["callee:00c5cb90:8"]]
- 006f08ac bytes 71a21594
+ 006f297c bytes 85a81594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82688a7fb5906833d40a41d59fbd89e6"></a>

### [`006f19d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md) → [`006f3aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f3/006f3aa4.md) FUN_006f3aa4

採用 · 移動量 `+0x20d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 9件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f1a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md#insn-006f1a3c) · [`006f1a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f1/006f19d4.md#insn-006f1a74)
- 新版 [`006f3b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f3/006f3aa4.md#insn-006f3b0c) · [`006f3b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f3/006f3aa4.md#insn-006f3b44)

~~~diff
- 006f1a3c ["INT_ADD", "register:40f0:8", ["const:6f1a3c:8", "const:4:8"]]
- 006f1a3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 006f3b0c ["INT_ADD", "register:40f0:8", ["const:6f3b0c:8", "const:4:8"]]
+ 006f3b0c ["CALL", null, ["callee:00c5cae0:8"]]
- 006f1a3c bytes e19d1594
+ 006f3b0c bytes f5a31594
- 006f1a74 ["INT_ADD", "register:40f0:8", ["const:6f1a74:8", "const:4:8"]]
- 006f1a74 ["CALL", null, ["callee:0043e144:8"]]
+ 006f3b44 ["INT_ADD", "register:40f0:8", ["const:6f3b44:8", "const:4:8"]]
+ 006f3b44 ["CALL", null, ["callee:0043e144:8"]]
- 006f1a74 bytes 2829f597
+ 006f3b44 bytes 8029f597
~~~


<a id="compare-5af522ff7fd75617fb31e01735b10504"></a>

### [`006f8a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md) → [`006fab30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fa/006fab30.md) FUN_006fab30

採用 · 移動量 `+0x20c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006f8aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md#insn-006f8aa4) · [`006f8ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f8/006f8a68.md#insn-006f8ab8)
- 新版 [`006fab6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fa/006fab30.md#insn-006fab6c) · [`006fab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fa/006fab30.md#insn-006fab80)

~~~diff
- 006f8aa4 ["INT_ADD", "register:40f0:8", ["const:6f8aa4:8", "const:4:8"]]
- 006f8aa4 ["CALL", null, ["callee:0054331c:8"]]
+ 006fab6c ["INT_ADD", "register:40f0:8", ["const:6fab6c:8", "const:4:8"]]
+ 006fab6c ["CALL", null, ["callee:0054331c:8"]]
- 006f8aa4 bytes 9221f997
+ 006fab6c bytes ec21f997
- 006f8ab8 ["INT_ADD", "register:40f0:8", ["const:6f8ab8:8", "const:4:8"]]
- 006f8ab8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 006fab80 ["INT_ADD", "register:40f0:8", ["const:6fab80:8", "const:4:8"]]
+ 006fab80 ["CALL", null, ["callee:0043e0c0:8"]]
- 006f8ab8 bytes f60cf597
+ 006fab80 bytes 500df597
~~~


<a id="compare-1d41a24ca4afcd1168a9977344e17ad0"></a>

### [`006fb488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md) → [`006fd550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md) FUN_006fd550

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`006e48f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e48f4.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) [`006fb488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md) [`006fbd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbd24.md) [`006fc0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc0c0.md) · 呼出先 4件 [`006fb488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 10件 [`006e69d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e69d8.md) [`006e8268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e8/006e8268.md) [`006fd550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md) [`006fddec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fddec.md) [`006fe188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe188.md) · 呼出先 4件 [`006fd550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006fb4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md#insn-006fb4a4) · [`006fb4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md#insn-006fb4b0) · [`006fb4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb488.md#insn-006fb4c4)
- 新版 [`006fd56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md#insn-006fd56c) · [`006fd578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md#insn-006fd578) · [`006fd58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd550.md#insn-006fd58c)

~~~diff
- 006fb4a4 ["INT_ADD", "register:40f0:8", ["const:6fb4a4:8", "const:4:8"]]
- 006fb4a4 ["CALL", null, ["local:b0:8"]]
+ 006fd56c ["INT_ADD", "register:40f0:8", ["const:6fd56c:8", "const:4:8"]]
+ 006fd56c ["CALL", null, ["local:b0:8"]]
- 006fb4a4 bytes f9ffff97
+ 006fd56c bytes f9ffff97
- 006fb4b0 ["INT_ADD", "register:40f0:8", ["const:6fb4b0:8", "const:4:8"]]
- 006fb4b0 ["CALL", null, ["local:b0:8"]]
+ 006fd578 ["INT_ADD", "register:40f0:8", ["const:6fd578:8", "const:4:8"]]
+ 006fd578 ["CALL", null, ["local:b0:8"]]
- 006fb4b0 bytes f6ffff97
+ 006fd578 bytes f6ffff97
- 006fb4c4 ["INT_ADD", "register:40f0:8", ["const:6fb4c4:8", "const:4:8"]]
- 006fb4c4 ["CALL", null, ["callee:00c58950:8"]]
+ 006fd58c ["INT_ADD", "register:40f0:8", ["const:6fd58c:8", "const:4:8"]]
+ 006fd58c ["CALL", null, ["callee:00c58950:8"]]
- 006fb4c4 bytes d7661594
+ 006fd58c bytes f16c1594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-176ab65463d90b3115431687a340c601"></a>

### [`00700924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700924.md) → [`007029ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007029ec.md) FUN_007029ec

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00700944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700924.md#insn-00700944)
- 新版 [`00702a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007029ec.md#insn-00702a0c)

~~~diff
- 00700944 ["INT_ADD", "register:40f0:8", ["const:700944:8", "const:4:8"]]
- 00700944 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00702a0c ["INT_ADD", "register:40f0:8", ["const:702a0c:8", "const:4:8"]]
+ 00702a0c ["CALL", null, ["callee:00c5cb00:8"]]
- 00700944 bytes 27621594
+ 00702a0c bytes 3d681594
~~~


<a id="compare-647336bdee0ec983dfabf1c14610540d"></a>

### [`0070e55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e55c.md) → [`007106d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007106d4.md) FUN_007106d4

採用 · 移動量 `+0x2178` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0070e580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e55c.md#insn-0070e580)
- 新版 [`007106f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007106d4.md#insn-007106f8)

~~~diff
- 0070e580 ["INT_ADD", "register:40f0:8", ["const:70e580:8", "const:4:8"]]
- 0070e580 ["CALL", null, ["callee:0047157c:8"]]
+ 007106f8 ["INT_ADD", "register:40f0:8", ["const:7106f8:8", "const:4:8"]]
+ 007106f8 ["CALL", null, ["callee:0047157c:8"]]
- 0070e580 bytes 7383f597
+ 007106f8 bytes a183f597
~~~


<a id="compare-1b8ba3941fc32dd0115c1c6bbd273c95"></a>

### [`00714538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714538.md) → [`007166f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007166f8.md) FUN_007166f8

採用 · 移動量 `+0x21c0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005fe65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe65c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`006008b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008b4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007145b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714538.md#insn-007145b8) · [`007145f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714538.md#insn-007145f4) · [`00714608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714538.md#insn-00714608)
- 新版 [`00716778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007166f8.md#insn-00716778) · [`007167b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007166f8.md#insn-007167b4) · [`007167c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007166f8.md#insn-007167c8)

~~~diff
- 007145b8 ["INT_ADD", "register:40f0:8", ["const:7145b8:8", "const:4:8"]]
- 007145b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00716778 ["INT_ADD", "register:40f0:8", ["const:716778:8", "const:4:8"]]
+ 00716778 ["CALL", null, ["callee:00c5cae0:8"]]
- 007145b8 bytes 02131594
+ 00716778 bytes da181594
- 007145f4 ["INT_ADD", "register:40f0:8", ["const:7145f4:8", "const:4:8"]]
- 007145f4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 007167b4 ["INT_ADD", "register:40f0:8", ["const:7167b4:8", "const:4:8"]]
+ 007167b4 ["CALL", null, ["callee:00c5cc50:8"]]
- 007145f4 bytes 4f131594
+ 007167b4 bytes 27191594
- 00714608 ["INT_ADD", "register:40f0:8", ["const:714608:8", "const:4:8"]]
- 00714608 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007167c8 ["INT_ADD", "register:40f0:8", ["const:7167c8:8", "const:4:8"]]
+ 007167c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00714608 bytes f6121594
+ 007167c8 bytes ce181594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a13a38ee31ef82f96e801a49e65d6d2"></a>

### [`00714630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714630.md) → [`007167f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007167f0.md) FUN_007167f0

採用 · 移動量 `+0x21c0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006008f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00714650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714630.md#insn-00714650)
- 新版 [`00716810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007167f0.md#insn-00716810)

~~~diff
- 00714650 ["INT_ADD", "register:40f0:8", ["const:714650:8", "const:4:8"]]
- 00714650 ["CALL", null, ["callee:006008f0:8"]]
+ 00716810 ["INT_ADD", "register:40f0:8", ["const:716810:8", "const:4:8"]]
+ 00716810 ["CALL", null, ["callee:006008f0:8"]]
- 00714650 bytes 12a8fb97
+ 00716810 bytes 38a8fb97
~~~


<a id="compare-d9d9e505916050c2b7b125a1f0f3d3f0"></a>

### [`0072735c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/0072735c.md) → [`00729480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729480.md) FUN_00729480

採用 · 移動量 `+0x2124` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`0093177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/0093177c.md) [`009360c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360c0.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 1件 [`00550d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d34.md)
- 新版 呼出元 4件 [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) [`009345c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/009345c4.md) [`00939d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d80.md) [`00a4c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4c/00a4c458.md) · 呼出先 1件 [`00552f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f64.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/0072735c.md#insn-0072736c)
- 新版 [`00729490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729480.md#insn-00729490)

~~~diff
- 0072736c ["INT_ADD", "register:40f0:8", ["const:72736c:8", "const:4:8"]]
- 0072736c ["CALL", null, ["callee:00552f64:8"]]
+ 00729490 ["INT_ADD", "register:40f0:8", ["const:729490:8", "const:4:8"]]
+ 00729490 ["CALL", null, ["callee:00552f64:8"]]
- 0072736c bytes 72a6f897
+ 00729490 bytes b5a6f897
~~~


<a id="compare-759d3ff0eb19e78dad774516b1778f4f"></a>

### [`00727384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727384.md) → [`007294a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/007294a8.md) FUN_007294a8

採用 · 移動量 `+0x2124` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`009317e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md) · 呼出先 1件 [`00550d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d38.md)
- 新版 呼出元 4件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`0093462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/0093462c.md) · 呼出先 1件 [`00552f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f68.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00727394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727384.md#insn-00727394)
- 新版 [`007294b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/007294a8.md#insn-007294b8)

~~~diff
- 00727394 ["INT_ADD", "register:40f0:8", ["const:727394:8", "const:4:8"]]
- 00727394 ["CALL", null, ["callee:00552f68:8"]]
+ 007294b8 ["INT_ADD", "register:40f0:8", ["const:7294b8:8", "const:4:8"]]
+ 007294b8 ["CALL", null, ["callee:00552f68:8"]]
- 00727394 bytes 69a6f897
+ 007294b8 bytes aca6f897
~~~


<a id="compare-7aaa30c7ff37f14265e595a84f650de7"></a>

### [`00729d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md) → [`0072beb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072beb4.md) FUN_0072beb4

採用 · 移動量 `+0x212c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0072951c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/0072951c.md) [`007533b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00753/007533b8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`009b1210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0072c794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`0072b648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072b648.md) [`007554c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00755/007554c0.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) [`009b4358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b4/009b4358.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0072e8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e8b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00729de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md#insn-00729de4) · [`00729df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md#insn-00729df4) · [`00729e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md#insn-00729e24)
- 新版 [`0072bf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072beb4.md#insn-0072bf10) · [`0072bf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072beb4.md#insn-0072bf20) · [`0072bf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072beb4.md#insn-0072bf50)

~~~diff
- 00729de4 ["INT_ADD", "register:40f0:8", ["const:729de4:8", "const:4:8"]]
- 00729de4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0072bf10 ["INT_ADD", "register:40f0:8", ["const:72bf10:8", "const:4:8"]]
+ 0072bf10 ["CALL", null, ["callee:0043e0c0:8"]]
- 00729de4 bytes 2b48f497
+ 0072bf10 bytes 6c48f497
- 00729df4 ["INT_ADD", "register:40f0:8", ["const:729df4:8", "const:4:8"]]
- 00729df4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0072bf20 ["INT_ADD", "register:40f0:8", ["const:72bf20:8", "const:4:8"]]
+ 0072bf20 ["CALL", null, ["callee:0043e0c0:8"]]
- 00729df4 bytes 2748f497
+ 0072bf20 bytes 6848f497
- 00729e24 ["INT_ADD", "register:40f0:8", ["const:729e24:8", "const:4:8"]]
- 00729e24 ["CALL", null, ["callee:0072e8b0:8"]]
+ 0072bf50 ["INT_ADD", "register:40f0:8", ["const:72bf50:8", "const:4:8"]]
+ 0072bf50 ["CALL", null, ["callee:0072e8b0:8"]]
- 00729e24 bytes 5c0a0094
+ 0072bf50 bytes 580a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3558e9af3a2544d46ae4e544b8c0ddf"></a>

### [`0072b134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b134.md) → [`0072d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d260.md) FUN_0072d260

採用 · 移動量 `+0x212c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00764530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764530.md) · 呼出先 4件 [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`0072a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072a/0072a28c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007665e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/007665e0.md) · 呼出先 4件 [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`0072c3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072c/0072c3b8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072b154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b134.md#insn-0072b154) · [`0072b170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b134.md#insn-0072b170) · [`0072b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b134.md#insn-0072b194)
- 新版 [`0072d280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d260.md#insn-0072d280) · [`0072d29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d260.md#insn-0072d29c) · [`0072d2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072d/0072d260.md#insn-0072d2c0)

~~~diff
- 0072b154 ["INT_ADD", "register:40f0:8", ["const:72b154:8", "const:4:8"]]
- 0072b154 ["CALL", null, ["callee:0072c3b8:8"]]
+ 0072d280 ["INT_ADD", "register:40f0:8", ["const:72d280:8", "const:4:8"]]
+ 0072d280 ["CALL", null, ["callee:0072c3b8:8"]]
- 0072b154 bytes 4efcff97
+ 0072d280 bytes 4efcff97
- 0072b170 ["INT_ADD", "register:40f0:8", ["const:72b170:8", "const:4:8"]]
- 0072b170 ["CALL", null, ["callee:0046fd50:8"]]
+ 0072d29c ["INT_ADD", "register:40f0:8", ["const:72d29c:8", "const:4:8"]]
+ 0072d29c ["CALL", null, ["callee:0046fd50:8"]]
- 0072b170 bytes 6c0af597
+ 0072d29c bytes ad0af597
- 0072b194 ["INT_ADD", "register:40f0:8", ["const:72b194:8", "const:4:8"]]
- 0072b194 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0072d2c0 ["INT_ADD", "register:40f0:8", ["const:72d2c0:8", "const:4:8"]]
+ 0072d2c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0072b194 bytes 13b81494
+ 0072d2c0 bytes 10be1494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b359994821b40983ff74917c0f43f16"></a>

### [`0072c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c6f0.md) → [`0072e80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e80c.md) FUN_0072e80c

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0074fff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074f/0074fff4.md) [`0075115c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00751/0075115c.md) [`0077b74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b74c.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`009a2968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a2/009a2968.md) · 呼出先 4件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046a67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046a67c.md)
- 新版 呼出元 5件 [`00752104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00752/00752104.md) [`0075326c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00753/0075326c.md) [`0077d9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077d/0077d9a0.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`009a5aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009a5/009a5aac.md) · 呼出先 4件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046c8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c8ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072c704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c6f0.md#insn-0072c704) · [`0072c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c6f0.md#insn-0072c728) · [`0072c76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c6f0.md#insn-0072c76c)
- 新版 [`0072e820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e80c.md#insn-0072e820) · [`0072e844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e80c.md#insn-0072e844) · [`0072e888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e80c.md#insn-0072e888)

~~~diff
- 0072c704 ["INT_ADD", "register:40f0:8", ["const:72c704:8", "const:4:8"]]
- 0072c704 ["CALL", null, ["callee:00469e00:8"]]
+ 0072e820 ["INT_ADD", "register:40f0:8", ["const:72e820:8", "const:4:8"]]
+ 0072e820 ["CALL", null, ["callee:00469e00:8"]]
- 0072c704 bytes 33edf497
+ 0072e820 bytes 78edf497
- 0072c728 ["INT_ADD", "register:40f0:8", ["const:72c728:8", "const:4:8"]]
- 0072c728 ["CALL", null, ["callee:0046c8ac:8"]]
+ 0072e844 ["INT_ADD", "register:40f0:8", ["const:72e844:8", "const:4:8"]]
+ 0072e844 ["CALL", null, ["callee:0046c8ac:8"]]
- 0072c728 bytes d5f7f497
+ 0072e844 bytes 1af8f497
- 0072c76c ["INT_ADD", "register:40f0:8", ["const:72c76c:8", "const:4:8"]]
- 0072c76c ["CALL", null, ["callee:0046c1a4:8"]]
+ 0072e888 ["INT_ADD", "register:40f0:8", ["const:72e888:8", "const:4:8"]]
+ 0072e888 ["CALL", null, ["callee:0046c1a4:8"]]
- 0072c76c bytes 02f6f497
+ 0072e888 bytes 47f6f497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ef26a529dfbc39caa3dc9e43265c8be"></a>

### [`0072c794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md) → [`0072e8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e8b0.md) FUN_0072e8b0

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00729d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061b2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0072beb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072b/0072beb4.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0061d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061d/0061d344.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072c7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md#insn-0072c7f0) · [`0072c800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md#insn-0072c800) · [`0072c834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md#insn-0072c834)
- 新版 [`0072e90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e8b0.md#insn-0072e90c) · [`0072e91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e8b0.md#insn-0072e91c) · [`0072e950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072e8b0.md#insn-0072e950)

~~~diff
- 0072c7f0 ["INT_ADD", "register:40f0:8", ["const:72c7f0:8", "const:4:8"]]
- 0072c7f0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0072e90c ["INT_ADD", "register:40f0:8", ["const:72e90c:8", "const:4:8"]]
+ 0072e90c ["CALL", null, ["callee:0043e0c0:8"]]
- 0072c7f0 bytes a83df497
+ 0072e90c bytes ed3df497
- 0072c800 ["INT_ADD", "register:40f0:8", ["const:72c800:8", "const:4:8"]]
- 0072c800 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0072e91c ["INT_ADD", "register:40f0:8", ["const:72e91c:8", "const:4:8"]]
+ 0072e91c ["CALL", null, ["callee:0043e0c0:8"]]
- 0072c800 bytes a43df497
+ 0072e91c bytes e93df497
- 0072c834 ["INT_ADD", "register:40f0:8", ["const:72c834:8", "const:4:8"]]
- 0072c834 ["CALL", null, ["callee:0061d344:8"]]
+ 0072e950 ["INT_ADD", "register:40f0:8", ["const:72e950:8", "const:4:8"]]
+ 0072e950 ["CALL", null, ["callee:0061d344:8"]]
- 0072c834 bytes b1bafb97
+ 0072e950 bytes 7dbafb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8a5e2d776b45d6a0020b29ab5338ea9"></a>

### [`0072ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072ccc0.md) → [`0072eddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072eddc.md) FUN_0072eddc

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`00731f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731f0c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 2件 [`00734028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734028.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072ccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072ccc0.md#insn-0072ccd8) · [`0072cd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072ccc0.md#insn-0072cd24)
- 新版 [`0072edf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072eddc.md#insn-0072edf4) · [`0072ee40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072eddc.md#insn-0072ee40)

~~~diff
- 0072ccd8 ["INT_ADD", "register:40f0:8", ["const:72ccd8:8", "const:4:8"]]
- 0072ccd8 ["CALL", null, ["callee:00854db4:8"]]
+ 0072edf4 ["INT_ADD", "register:40f0:8", ["const:72edf4:8", "const:4:8"]]
+ 0072edf4 ["CALL", null, ["callee:00854db4:8"]]
- 0072ccd8 bytes 5f960494
+ 0072edf4 bytes f0970494
- 0072cd24 ["INT_ADD", "register:40f0:8", ["const:72cd24:8", "const:4:8"]]
- 0072cd24 ["CALL", null, ["callee:00734028:8"]]
+ 0072ee40 ["INT_ADD", "register:40f0:8", ["const:72ee40:8", "const:4:8"]]
+ 0072ee40 ["CALL", null, ["callee:00734028:8"]]
- 0072cd24 bytes 7a140094
+ 0072ee40 bytes 7a140094
~~~


<a id="compare-852e82c87843703c4a10b22f9fe04d65"></a>

### [`0072cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072cd50.md) → [`0072ee6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072ee6c.md) FUN_0072ee6c

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00806e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00806/00806e30.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`008094b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00809/008094b8.md) · 呼出先 3件 [`004a1990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1990.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0072cd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072cd50.md#insn-0072cd68) · [`0072cd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072cd50.md#insn-0072cd7c) · [`0072cdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072cd50.md#insn-0072cdc4)
- 新版 [`0072ee84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072ee6c.md#insn-0072ee84) · [`0072ee98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072ee6c.md#insn-0072ee98) · [`0072eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072e/0072ee6c.md#insn-0072eee0)

~~~diff
- 0072cd68 ["INT_ADD", "register:40f0:8", ["const:72cd68:8", "const:4:8"]]
- 0072cd68 ["CALL", null, ["callee:00854db4:8"]]
+ 0072ee84 ["INT_ADD", "register:40f0:8", ["const:72ee84:8", "const:4:8"]]
+ 0072ee84 ["CALL", null, ["callee:00854db4:8"]]
- 0072cd68 bytes 3b960494
+ 0072ee84 bytes cc970494
- 0072cd7c ["INT_ADD", "register:40f0:8", ["const:72cd7c:8", "const:4:8"]]
- 0072cd7c ["CALL", null, ["callee:00803968:8"]]
+ 0072ee98 ["INT_ADD", "register:40f0:8", ["const:72ee98:8", "const:4:8"]]
+ 0072ee98 ["CALL", null, ["callee:00803968:8"]]
- 0072cd7c bytes 5b510394
+ 0072ee98 bytes b4520394
- 0072cdc4 ["INT_ADD", "register:40f0:8", ["const:72cdc4:8", "const:4:8"]]
- 0072cdc4 ["CALL", null, ["callee:004a1990:8"]]
+ 0072eee0 ["INT_ADD", "register:40f0:8", ["const:72eee0:8", "const:4:8"]]
+ 0072eee0 ["CALL", null, ["callee:004a1990:8"]]
- 0072cdc4 bytes 67caf597
+ 0072eee0 bytes accaf597
~~~


<a id="compare-8098a70eff07b884f834ada7a691190d"></a>

### [`00731110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731110.md) → [`0073322c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/0073322c.md) FUN_0073322c

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`0085e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085e/0085e860.md) [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 1件 [`00731ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731ef8.md)
- 新版 呼出元 3件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00861014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00861/00861014.md) [`009d4788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d4/009d4788.md) · 呼出先 1件 [`00734014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734014.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00731134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731110.md#insn-00731134)
- 新版 [`00733250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/0073322c.md#insn-00733250)

~~~diff
- 00731134 ["INT_ADD", "register:40f0:8", ["const:731134:8", "const:4:8"]]
- 00731134 ["CALL", null, ["callee:00734014:8"]]
+ 00733250 ["INT_ADD", "register:40f0:8", ["const:733250:8", "const:4:8"]]
+ 00733250 ["CALL", null, ["callee:00734014:8"]]
- 00731134 bytes 71030094
+ 00733250 bytes 71030094
~~~


<a id="compare-0f5de96dc06d90f56525c0e29114dad9"></a>

### [`00731a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731a84.md) → [`00733ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733ba0.md) FUN_00733ba0

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 3件 [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00801728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801728.md)
- 新版 呼出元 2件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) · 呼出先 3件 [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00803da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803da8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00731aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731a84.md#insn-00731aa0) · [`00731aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731a84.md#insn-00731aac) · [`00731ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731a84.md#insn-00731ac0)
- 新版 [`00733bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733ba0.md#insn-00733bbc) · [`00733bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733ba0.md#insn-00733bc8) · [`00733bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733ba0.md#insn-00733bdc)

~~~diff
- 00731aa0 ["INT_ADD", "register:40f0:8", ["const:731aa0:8", "const:4:8"]]
- 00731aa0 ["CALL", null, ["callee:00803af4:8"]]
+ 00733bbc ["INT_ADD", "register:40f0:8", ["const:733bbc:8", "const:4:8"]]
+ 00733bbc ["CALL", null, ["callee:00803af4:8"]]
- 00731aa0 bytes 753e0394
+ 00733bbc bytes ce3f0394
- 00731aac ["INT_ADD", "register:40f0:8", ["const:731aac:8", "const:4:8"]]
- 00731aac ["CALL", null, ["callee:00803da8:8"]]
+ 00733bc8 ["INT_ADD", "register:40f0:8", ["const:733bc8:8", "const:4:8"]]
+ 00733bc8 ["CALL", null, ["callee:00803da8:8"]]
- 00731aac bytes 1f3f0394
+ 00733bc8 bytes 78400394
- 00731ac0 ["INT_ADD", "register:40f0:8", ["const:731ac0:8", "const:4:8"]]
- 00731ac0 ["CALL", null, ["callee:00803968:8"]]
+ 00733bdc ["INT_ADD", "register:40f0:8", ["const:733bdc:8", "const:4:8"]]
+ 00733bdc ["CALL", null, ["callee:00803968:8"]]
- 00731ac0 bytes 0a3e0394
+ 00733bdc bytes 633f0394
~~~


<a id="compare-2a7ba19a64c8605fa545fd61c5b4bff8"></a>

### [`00731b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731b48.md) → [`00733c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733c64.md) FUN_00733c64

採用 · 移動量 `+0x211c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00731bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731b48.md#insn-00731bac) · [`00731bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00731/00731b48.md#insn-00731bec)
- 新版 [`00733cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733c64.md#insn-00733cc8) · [`00733d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00733/00733c64.md#insn-00733d08)

~~~diff
- 00731bac ["INT_ADD", "register:40f0:8", ["const:731bac:8", "const:4:8"]]
- 00731bac ["CALL", null, ["callee:00c5cae0:8"]]
+ 00733cc8 ["INT_ADD", "register:40f0:8", ["const:733cc8:8", "const:4:8"]]
+ 00733cc8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00731bac bytes 859d1494
+ 00733cc8 bytes 86a31494
- 00731bec ["INT_ADD", "register:40f0:8", ["const:731bec:8", "const:4:8"]]
- 00731bec ["CALL", null, ["callee:0043e144:8"]]
+ 00733d08 ["INT_ADD", "register:40f0:8", ["const:733d08:8", "const:4:8"]]
+ 00733d08 ["CALL", null, ["callee:0043e144:8"]]
- 00731bec bytes ca28f497
+ 00733d08 bytes 0f29f497
~~~


<a id="compare-c3a8f101aa85952e8a132eaca8edd732"></a>

### [`00734590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734590.md) → [`007366a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007366a8.md) FUN_007366a8

採用 · 移動量 `+0x2118` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00734484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734484.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0073a768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a768.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0073659c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/0073659c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0073c880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c880.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007345e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734590.md#insn-007345e4) · [`007345f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734590.md#insn-007345f4) · [`00734624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/00734590.md#insn-00734624)
- 新版 [`007366fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007366a8.md#insn-007366fc) · [`0073670c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007366a8.md#insn-0073670c) · [`0073673c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007366a8.md#insn-0073673c)

~~~diff
- 007345e4 ["INT_ADD", "register:40f0:8", ["const:7345e4:8", "const:4:8"]]
- 007345e4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007366fc ["INT_ADD", "register:40f0:8", ["const:7366fc:8", "const:4:8"]]
+ 007366fc ["CALL", null, ["callee:0043e0c0:8"]]
- 007345e4 bytes 2b1ef497
+ 007366fc bytes 711ef497
- 007345f4 ["INT_ADD", "register:40f0:8", ["const:7345f4:8", "const:4:8"]]
- 007345f4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0073670c ["INT_ADD", "register:40f0:8", ["const:73670c:8", "const:4:8"]]
+ 0073670c ["CALL", null, ["callee:0043e0c0:8"]]
- 007345f4 bytes 271ef497
+ 0073670c bytes 6d1ef497
- 00734624 ["INT_ADD", "register:40f0:8", ["const:734624:8", "const:4:8"]]
- 00734624 ["CALL", null, ["callee:0073c880:8"]]
+ 0073673c ["INT_ADD", "register:40f0:8", ["const:73673c:8", "const:4:8"]]
+ 0073673c ["CALL", null, ["callee:0073c880:8"]]
- 00734624 bytes 51180094
+ 0073673c bytes 51180094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2510c8beaf5c745e408b4c93cfe31fbf"></a>

### [`0073871c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/0073871c.md) → [`0073a834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a834.md) FUN_0073a834

採用 · 移動量 `+0x2118` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00738734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/0073871c.md#insn-00738734) · [`00738740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/0073871c.md#insn-00738740)
- 新版 [`0073a84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a834.md#insn-0073a84c) · [`0073a858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a834.md#insn-0073a858)

~~~diff
- 00738734 ["INT_ADD", "register:40f0:8", ["const:738734:8", "const:4:8"]]
- 00738734 ["CALL", null, ["callee:004833c8:8"]]
+ 0073a84c ["INT_ADD", "register:40f0:8", ["const:73a84c:8", "const:4:8"]]
+ 0073a84c ["CALL", null, ["callee:004833c8:8"]]
- 00738734 bytes 9922f597
+ 0073a84c bytes df22f597
- 00738740 ["INT_ADD", "register:40f0:8", ["const:738740:8", "const:4:8"]]
- 00738740 ["CALL", null, ["callee:004833c8:8"]]
+ 0073a858 ["INT_ADD", "register:40f0:8", ["const:73a858:8", "const:4:8"]]
+ 0073a858 ["CALL", null, ["callee:004833c8:8"]]
- 00738740 bytes 9622f597
+ 0073a858 bytes dc22f597
~~~


<a id="compare-d27f98a90a3206b0678b5a5a02a8aee2"></a>

### [`0073940c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/0073940c.md) → [`0073b524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b524.md) FUN_0073b524

採用 · 移動量 `+0x2118` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00739424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/0073940c.md#insn-00739424)
- 新版 [`0073b53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b524.md#insn-0073b53c)

~~~diff
- 00739424 ["INT_ADD", "register:40f0:8", ["const:739424:8", "const:4:8"]]
- 00739424 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073b53c ["INT_ADD", "register:40f0:8", ["const:73b53c:8", "const:4:8"]]
+ 0073b53c ["CALL", null, ["callee:005c3dc8:8"]]
- 00739424 bytes de21fa97
+ 0073b53c bytes 2322fa97
~~~


<a id="compare-1abbb63d13d3fea1b32a03bd23f0e32d"></a>

### [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) → [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) FUN_0073c830

採用 · 移動量 `+0x2118` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`007382a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007382a0.md) [`00738f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738f9c.md) [`007398b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/007398b8.md) [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`0073b25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md) · 呼出先 2件 [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 10件 [`0073a3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a3b8.md) [`0073b0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b0b4.md) [`0073b9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b9d0.md) [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) [`0073d374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md) · 呼出先 2件 [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073a734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md#insn-0073a734) · [`0073a740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md#insn-0073a740) · [`0073a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md#insn-0073a750)
- 新版 [`0073c84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md#insn-0073c84c) · [`0073c858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md#insn-0073c858) · [`0073c868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md#insn-0073c868)

~~~diff
- 0073a734 ["INT_ADD", "register:40f0:8", ["const:73a734:8", "const:4:8"]]
- 0073a734 ["CALL", null, ["local:b0:8"]]
+ 0073c84c ["INT_ADD", "register:40f0:8", ["const:73c84c:8", "const:4:8"]]
+ 0073c84c ["CALL", null, ["local:b0:8"]]
- 0073a734 bytes f9ffff97
+ 0073c84c bytes f9ffff97
- 0073a740 ["INT_ADD", "register:40f0:8", ["const:73a740:8", "const:4:8"]]
- 0073a740 ["CALL", null, ["local:b0:8"]]
+ 0073c858 ["INT_ADD", "register:40f0:8", ["const:73c858:8", "const:4:8"]]
+ 0073c858 ["CALL", null, ["local:b0:8"]]
- 0073a740 bytes f6ffff97
+ 0073c858 bytes f6ffff97
- 0073a750 ["INT_ADD", "register:40f0:8", ["const:73a750:8", "const:4:8"]]
- 0073a750 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0073c868 ["INT_ADD", "register:40f0:8", ["const:73c868:8", "const:4:8"]]
+ 0073c868 ["CALL", null, ["callee:00c5cb00:8"]]
- 0073a750 bytes a47a1494
+ 0073c868 bytes a6801494
~~~


<a id="compare-5d6ecfe1a0eb447148c1cd6165bac4cb"></a>

### [`0073b25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md) → [`0073d374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md) FUN_0073d374

採用 · 移動量 `+0x2118` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`007346b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/007346b4.md) [`007384f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/007384f8.md) [`0073b25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md) [`00849284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md) · 呼出先 3件 [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`0073b25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`007367cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007367cc.md) [`0073a610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073a610.md) [`0073d374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md) [`0084b9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b9cc.md) · 呼出先 3件 [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) [`0073d374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md#insn-0073b27c) · [`0073b288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md#insn-0073b288) · [`0073b294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md#insn-0073b294)
- 新版 [`0073d394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md#insn-0073d394) · [`0073d3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md#insn-0073d3a0) · [`0073d3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d374.md#insn-0073d3ac)

~~~diff
- 0073b27c ["INT_ADD", "register:40f0:8", ["const:73b27c:8", "const:4:8"]]
- 0073b27c ["CALL", null, ["local:b0:8"]]
+ 0073d394 ["INT_ADD", "register:40f0:8", ["const:73d394:8", "const:4:8"]]
+ 0073d394 ["CALL", null, ["local:b0:8"]]
- 0073b27c bytes f8ffff97
+ 0073d394 bytes f8ffff97
- 0073b288 ["INT_ADD", "register:40f0:8", ["const:73b288:8", "const:4:8"]]
- 0073b288 ["CALL", null, ["local:b0:8"]]
+ 0073d3a0 ["INT_ADD", "register:40f0:8", ["const:73d3a0:8", "const:4:8"]]
+ 0073d3a0 ["CALL", null, ["local:b0:8"]]
- 0073b288 bytes f5ffff97
+ 0073d3a0 bytes f5ffff97
- 0073b294 ["INT_ADD", "register:40f0:8", ["const:73b294:8", "const:4:8"]]
- 0073b294 ["CALL", null, ["callee:0073c830:8"]]
+ 0073d3ac ["INT_ADD", "register:40f0:8", ["const:73d3ac:8", "const:4:8"]]
+ 0073d3ac ["CALL", null, ["callee:0073c830:8"]]
- 0073b294 bytes 21fdff97
+ 0073d3ac bytes 21fdff97
~~~


<a id="compare-8ca1dc206d7a5ad33df20073743ae1ab"></a>

### [`0073b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md) → [`0073d3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d3c4.md) FUN_0073d3c4

採用 · 移動量 `+0x2118` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`007346b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/007346b4.md) [`00738bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738bc0.md) [`0073b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md) [`00849284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md) · 呼出先 2件 [`0073b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`007367cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007367cc.md) [`0073acd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073acd8.md) [`0073d3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d3c4.md) [`0084b9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b9cc.md) · 呼出先 2件 [`0073d3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d3c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md#insn-0073b2cc) · [`0073b2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md#insn-0073b2d8)
- 新版 [`0073d3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d3c4.md#insn-0073d3e4) · [`0073d3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d3c4.md#insn-0073d3f0)

~~~diff
- 0073b2cc ["INT_ADD", "register:40f0:8", ["const:73b2cc:8", "const:4:8"]]
- 0073b2cc ["CALL", null, ["local:b0:8"]]
+ 0073d3e4 ["INT_ADD", "register:40f0:8", ["const:73d3e4:8", "const:4:8"]]
+ 0073d3e4 ["CALL", null, ["local:b0:8"]]
- 0073b2cc bytes f8ffff97
+ 0073d3e4 bytes f8ffff97
- 0073b2d8 ["INT_ADD", "register:40f0:8", ["const:73b2d8:8", "const:4:8"]]
- 0073b2d8 ["CALL", null, ["local:b0:8"]]
+ 0073d3f0 ["INT_ADD", "register:40f0:8", ["const:73d3f0:8", "const:4:8"]]
+ 0073d3f0 ["CALL", null, ["local:b0:8"]]
- 0073b2d8 bytes f5ffff97
+ 0073d3f0 bytes f5ffff97
~~~


<a id="compare-7d7aab9777182fa9dcdabb2ca83c44e2"></a>

### [`0073b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2f0.md) → [`0073d408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d408.md) FUN_0073d408

採用 · 移動量 `+0x2118` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00735508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00735/00735508.md) [`0073b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2f0.md) [`00849284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md) · 呼出先 2件 [`0073b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00737620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00737/00737620.md) [`0073d408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d408.md) [`0084b9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b9cc.md) · 呼出先 2件 [`0073d408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d408.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2f0.md#insn-0073b310) · [`0073b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2f0.md#insn-0073b31c)
- 新版 [`0073d428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d408.md#insn-0073d428) · [`0073d434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d408.md#insn-0073d434)

~~~diff
- 0073b310 ["INT_ADD", "register:40f0:8", ["const:73b310:8", "const:4:8"]]
- 0073b310 ["CALL", null, ["local:b0:8"]]
+ 0073d428 ["INT_ADD", "register:40f0:8", ["const:73d428:8", "const:4:8"]]
+ 0073d428 ["CALL", null, ["local:b0:8"]]
- 0073b310 bytes f8ffff97
+ 0073d428 bytes f8ffff97
- 0073b31c ["INT_ADD", "register:40f0:8", ["const:73b31c:8", "const:4:8"]]
- 0073b31c ["CALL", null, ["local:b0:8"]]
+ 0073d434 ["INT_ADD", "register:40f0:8", ["const:73d434:8", "const:4:8"]]
+ 0073d434 ["CALL", null, ["local:b0:8"]]
- 0073b31c bytes f5ffff97
+ 0073d434 bytes f5ffff97
~~~


<a id="compare-97764e94843c5036696e3c28fc7aefc4"></a>

### [`0073b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b370.md) → [`0073d488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d488.md) FUN_0073d488

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00736b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00736/00736b18.md) [`00737030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00737/00737030.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00738c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00738/00738c30.md) [`00739148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00739/00739148.md) · 呼出先 3件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b370.md#insn-0073b420) · [`0073b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b370.md#insn-0073b42c) · [`0073b434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b370.md#insn-0073b434)
- 新版 [`0073d538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d488.md#insn-0073d538) · [`0073d544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d488.md#insn-0073d544) · [`0073d54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d488.md#insn-0073d54c)

~~~diff
- 0073b420 ["INT_ADD", "register:40f0:8", ["const:73b420:8", "const:4:8"]]
- 0073b420 ["CALL", null, ["callee:00496bb0:8"]]
+ 0073d538 ["INT_ADD", "register:40f0:8", ["const:73d538:8", "const:4:8"]]
+ 0073d538 ["CALL", null, ["callee:00496bb0:8"]]
- 0073b420 bytes 5865f597
+ 0073d538 bytes 9e65f597
- 0073b42c ["INT_ADD", "register:40f0:8", ["const:73b42c:8", "const:4:8"]]
- 0073b42c ["CALL", null, ["callee:0073c830:8"]]
+ 0073d544 ["INT_ADD", "register:40f0:8", ["const:73d544:8", "const:4:8"]]
+ 0073d544 ["CALL", null, ["callee:0073c830:8"]]
- 0073b42c bytes bbfcff97
+ 0073d544 bytes bbfcff97
- 0073b434 ["INT_ADD", "register:40f0:8", ["const:73b434:8", "const:4:8"]]
- 0073b434 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0073d54c ["INT_ADD", "register:40f0:8", ["const:73d54c:8", "const:4:8"]]
+ 0073d54c ["CALL", null, ["callee:00c5cb00:8"]]
- 0073b434 bytes 6b771494
+ 0073d54c bytes 6d7d1494
~~~


<a id="compare-8364689c7217577eb974ab6c86bab5a4"></a>

### [`0073b448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b448.md) → [`0073d560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d560.md) FUN_0073d560

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00739174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739174.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0073b67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b67c.md) [`0073b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b83c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0073b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b28c.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0073d794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d794.md) [`0073d954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d954.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b448.md#insn-0073b500) · [`0073b5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b448.md#insn-0073b5b0) · [`0073b5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b448.md#insn-0073b5d4)
- 新版 [`0073d618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d560.md#insn-0073d618) · [`0073d6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d560.md#insn-0073d6c8) · [`0073d6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d560.md#insn-0073d6ec)

~~~diff
- 0073b500 ["INT_ADD", "register:40f0:8", ["const:73b500:8", "const:4:8"]]
- 0073b500 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0073d618 ["INT_ADD", "register:40f0:8", ["const:73d618:8", "const:4:8"]]
+ 0073d618 ["CALL", null, ["callee:00c5cae0:8"]]
- 0073b500 bytes 30771494
+ 0073d618 bytes 327d1494
- 0073b5b0 ["INT_ADD", "register:40f0:8", ["const:73b5b0:8", "const:4:8"]]
- 0073b5b0 ["CALL", null, ["callee:0073d794:8"]]
+ 0073d6c8 ["INT_ADD", "register:40f0:8", ["const:73d6c8:8", "const:4:8"]]
+ 0073d6c8 ["CALL", null, ["callee:0073d794:8"]]
- 0073b5b0 bytes 33000094
+ 0073d6c8 bytes 33000094
- 0073b5d4 ["INT_ADD", "register:40f0:8", ["const:73b5d4:8", "const:4:8"]]
- 0073b5d4 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d6ec ["INT_ADD", "register:40f0:8", ["const:73d6ec:8", "const:4:8"]]
+ 0073d6ec ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b5d4 bytes 7219fa97
+ 0073d6ec bytes b719fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a837e107d21c230178955b89f176b47"></a>

### [`0073b67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b67c.md) → [`0073d794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d794.md) FUN_0073d794

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0073b448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b448.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`0073d560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d560.md) · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b67c.md#insn-0073b75c) · [`0073b768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b67c.md#insn-0073b768)
- 新版 [`0073d874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d794.md#insn-0073d874) · [`0073d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d794.md#insn-0073d880)

~~~diff
- 0073b75c ["INT_ADD", "register:40f0:8", ["const:73b75c:8", "const:4:8"]]
- 0073b75c ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d874 ["INT_ADD", "register:40f0:8", ["const:73d874:8", "const:4:8"]]
+ 0073d874 ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b75c bytes 1019fa97
+ 0073d874 bytes 5519fa97
- 0073b768 ["INT_ADD", "register:40f0:8", ["const:73b768:8", "const:4:8"]]
- 0073b768 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d880 ["INT_ADD", "register:40f0:8", ["const:73d880:8", "const:4:8"]]
+ 0073d880 ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b768 bytes 0d19fa97
+ 0073d880 bytes 5219fa97
~~~


<a id="compare-c246f223cc560f8515d7dad0c5292fc1"></a>

### [`0073b7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b7c8.md) → [`0073d8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d8e0.md) FUN_0073d8e0

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b7c8.md#insn-0073b7f8) · [`0073b804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b7c8.md#insn-0073b804)
- 新版 [`0073d910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d8e0.md#insn-0073d910) · [`0073d91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d8e0.md#insn-0073d91c)

~~~diff
- 0073b7f8 ["INT_ADD", "register:40f0:8", ["const:73b7f8:8", "const:4:8"]]
- 0073b7f8 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d910 ["INT_ADD", "register:40f0:8", ["const:73d910:8", "const:4:8"]]
+ 0073d910 ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b7f8 bytes e918fa97
+ 0073d910 bytes 2e19fa97
- 0073b804 ["INT_ADD", "register:40f0:8", ["const:73b804:8", "const:4:8"]]
- 0073b804 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d91c ["INT_ADD", "register:40f0:8", ["const:73d91c:8", "const:4:8"]]
+ 0073d91c ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b804 bytes e618fa97
+ 0073d91c bytes 2b19fa97
~~~


<a id="compare-630ff02eb4fec1026f4f73a5aaee9b3d"></a>

### [`0073b850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b850.md) → [`0073d968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d968.md) FUN_0073d968

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b850.md#insn-0073b888) · [`0073b894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b850.md#insn-0073b894)
- 新版 [`0073d9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d968.md#insn-0073d9a0) · [`0073d9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d968.md#insn-0073d9ac)

~~~diff
- 0073b888 ["INT_ADD", "register:40f0:8", ["const:73b888:8", "const:4:8"]]
- 0073b888 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d9a0 ["INT_ADD", "register:40f0:8", ["const:73d9a0:8", "const:4:8"]]
+ 0073d9a0 ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b888 bytes c518fa97
+ 0073d9a0 bytes 0a19fa97
- 0073b894 ["INT_ADD", "register:40f0:8", ["const:73b894:8", "const:4:8"]]
- 0073b894 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073d9ac ["INT_ADD", "register:40f0:8", ["const:73d9ac:8", "const:4:8"]]
+ 0073d9ac ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b894 bytes c218fa97
+ 0073d9ac bytes 0719fa97
~~~


<a id="compare-4fd2eb17a4a8961f4007bbd3f8e6d1c9"></a>

### [`0073b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b8b4.md) → [`0073d9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d9cc.md) FUN_0073d9cc

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00739604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739604.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0073b71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b71c.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b8b4.md#insn-0073b908) · [`0073b914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b8b4.md#insn-0073b914)
- 新版 [`0073da20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d9cc.md#insn-0073da20) · [`0073da2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073d9cc.md#insn-0073da2c)

~~~diff
- 0073b908 ["INT_ADD", "register:40f0:8", ["const:73b908:8", "const:4:8"]]
- 0073b908 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073da20 ["INT_ADD", "register:40f0:8", ["const:73da20:8", "const:4:8"]]
+ 0073da20 ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b908 bytes a518fa97
+ 0073da20 bytes ea18fa97
- 0073b914 ["INT_ADD", "register:40f0:8", ["const:73b914:8", "const:4:8"]]
- 0073b914 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0073da2c ["INT_ADD", "register:40f0:8", ["const:73da2c:8", "const:4:8"]]
+ 0073da2c ["CALL", null, ["callee:005c3dc8:8"]]
- 0073b914 bytes a218fa97
+ 0073da2c bytes e718fa97
~~~


<a id="compare-0728ec62579d8d7d15db099770b84a30"></a>

### [`0073b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b948.md) → [`0073da60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073da60.md) FUN_0073da60

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00739604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00739/00739604.md) · 呼出先 2件 [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0073b71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073b/0073b71c.md) · 呼出先 2件 [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073b9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b948.md#insn-0073b9c8) · [`0073b9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b948.md#insn-0073b9e8) · [`0073ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b948.md#insn-0073ba7c)
- 新版 [`0073dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073da60.md#insn-0073dae0) · [`0073db00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073da60.md#insn-0073db00) · [`0073db94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073d/0073da60.md#insn-0073db94)

~~~diff
- 0073b9c8 ["INT_ADD", "register:40f0:8", ["const:73b9c8:8", "const:4:8"]]
- 0073b9c8 ["CALL", null, ["callee:00693c50:8"]]
+ 0073dae0 ["INT_ADD", "register:40f0:8", ["const:73dae0:8", "const:4:8"]]
+ 0073dae0 ["CALL", null, ["callee:00693c50:8"]]
- 0073b9c8 bytes 9458fd97
+ 0073dae0 bytes 5c58fd97
- 0073b9e8 ["INT_ADD", "register:40f0:8", ["const:73b9e8:8", "const:4:8"]]
- 0073b9e8 ["CALL", null, ["callee:00693c50:8"]]
+ 0073db00 ["INT_ADD", "register:40f0:8", ["const:73db00:8", "const:4:8"]]
+ 0073db00 ["CALL", null, ["callee:00693c50:8"]]
- 0073b9e8 bytes 8c58fd97
+ 0073db00 bytes 5458fd97
- 0073ba7c ["INT_ADD", "register:40f0:8", ["const:73ba7c:8", "const:4:8"]]
- 0073ba7c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0073db94 ["INT_ADD", "register:40f0:8", ["const:73db94:8", "const:4:8"]]
+ 0073db94 ["CALL", null, ["callee:00c5cb30:8"]]
- 0073ba7c bytes e5751494
+ 0073db94 bytes e77b1494
~~~


<a id="compare-3cba7302c1c9c4bb3853839908b6a3ca"></a>

### [`0073cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cc8c.md) → [`0073eda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073eda4.md) FUN_0073eda4

採用 · 移動量 `+0x2118` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0073ccac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cc8c.md#insn-0073ccac) · [`0073ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cc8c.md#insn-0073ccc0) · [`0073ccc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cc8c.md#insn-0073ccc8)
- 新版 [`0073edc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073eda4.md#insn-0073edc4) · [`0073edd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073eda4.md#insn-0073edd8) · [`0073ede0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073eda4.md#insn-0073ede0)

~~~diff
- 0073ccac ["INT_ADD", "register:40f0:8", ["const:73ccac:8", "const:4:8"]]
- 0073ccac ["CALL", null, ["callee:00c58950:8"]]
+ 0073edc4 ["INT_ADD", "register:40f0:8", ["const:73edc4:8", "const:4:8"]]
+ 0073edc4 ["CALL", null, ["callee:00c58950:8"]]
- 0073ccac bytes dd601494
+ 0073edc4 bytes e3661494
- 0073ccc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0073ccc0 ["INT_ADD", "register:40f0:8", ["const:73ccc0:8", "const:4:8"]]
- 0073ccc0 ["CALLIND", null, ["register:0:8"]]
+ 0073edd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0073edd8 ["INT_ADD", "register:40f0:8", ["const:73edd8:8", "const:4:8"]]
+ 0073edd8 ["CALLIND", null, ["register:0:8"]]
- 0073ccc0 bytes 00013fd6
+ 0073edd8 bytes 00013fd6
- 0073ccc8 ["INT_ADD", "register:40f0:8", ["const:73ccc8:8", "const:4:8"]]
- 0073ccc8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0073ede0 ["INT_ADD", "register:40f0:8", ["const:73ede0:8", "const:4:8"]]
+ 0073ede0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0073ccc8 bytes 3a711494
+ 0073ede0 bytes 3c771494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c106ccf132b948f9aef4a97beaca823"></a>

### [`00741414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/00741414.md) → [`00743528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/00743528.md) FUN_00743528

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0074127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/0074127c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00743390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/00743390.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00741424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/00741414.md#insn-00741424)
- 新版 [`00743538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/00743528.md#insn-00743538)

~~~diff
- 00741424 ["INT_ADD", "register:40f0:8", ["const:741424:8", "const:4:8"]]
- 00741424 ["CALL", null, ["callee:00743390:8"]]
+ 00743538 ["INT_ADD", "register:40f0:8", ["const:743538:8", "const:4:8"]]
+ 00743538 ["CALL", null, ["callee:00743390:8"]]
- 00741424 bytes 96ffff97
+ 00743538 bytes 96ffff97
~~~


<a id="compare-db762e3a93913112b933a62f4f1a3769"></a>

### [`007415a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/007415a4.md) → [`007436b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/007436b8.md) FUN_007436b8

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007415dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00741/007415a4.md#insn-007415dc)
- 新版 [`007436f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00743/007436b8.md#insn-007436f0)

~~~diff
- 007415dc ["INT_ADD", "register:40f0:8", ["const:7415dc:8", "const:4:8"]]
- 007415dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 007436f0 ["INT_ADD", "register:40f0:8", ["const:7436f0:8", "const:4:8"]]
+ 007436f0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007415dc bytes 015f1494
+ 007436f0 bytes 04651494
~~~


<a id="compare-550afa33d63f5c3e2233a832e6337ee0"></a>

### [`007441a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007441a4.md) → [`007462b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007462b8.md) FUN_007462b8

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 14件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md) [`007599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00759/007599f0.md) [`0075a82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075a/0075a82c.md) [`007fb244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb244.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 14件 [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`005c34b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c34b8.md) [`0075bad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075b/0075bad8.md) [`0075c914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075c/0075c914.md) [`007fd8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd8c4.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00744208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007441a4.md#insn-00744208) · [`00744240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007441a4.md#insn-00744240)
- 新版 [`0074631c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007462b8.md#insn-0074631c) · [`00746354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007462b8.md#insn-00746354)

~~~diff
- 00744208 ["INT_ADD", "register:40f0:8", ["const:744208:8", "const:4:8"]]
- 00744208 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0074631c ["INT_ADD", "register:40f0:8", ["const:74631c:8", "const:4:8"]]
+ 0074631c ["CALL", null, ["callee:00c5cae0:8"]]
- 00744208 bytes ee531494
+ 0074631c bytes f1591494
- 00744240 ["INT_ADD", "register:40f0:8", ["const:744240:8", "const:4:8"]]
- 00744240 ["CALL", null, ["callee:0043e144:8"]]
+ 00746354 ["INT_ADD", "register:40f0:8", ["const:746354:8", "const:4:8"]]
+ 00746354 ["CALL", null, ["callee:0043e144:8"]]
- 00744240 bytes 35dff397
+ 00746354 bytes 7cdff397
~~~


<a id="compare-e85911a85d883adb1d3d8962c32270aa"></a>

### [`00745848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745848.md) → [`0074795c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074795c.md) FUN_0074795c

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 4件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074586c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745848.md#insn-0074586c) · [`00745878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745848.md#insn-00745878) · [`00745884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745848.md#insn-00745884)
- 新版 [`00747980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074795c.md#insn-00747980) · [`0074798c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074795c.md#insn-0074798c) · [`00747998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074795c.md#insn-00747998)

~~~diff
- 0074586c ["INT_ADD", "register:40f0:8", ["const:74586c:8", "const:4:8"]]
- 0074586c ["CALL", null, ["callee:00483188:8"]]
+ 00747980 ["INT_ADD", "register:40f0:8", ["const:747980:8", "const:4:8"]]
+ 00747980 ["CALL", null, ["callee:00483188:8"]]
- 0074586c bytes bbedf497
+ 00747980 bytes 02eef497
- 00745878 ["INT_ADD", "register:40f0:8", ["const:745878:8", "const:4:8"]]
- 00745878 ["CALL", null, ["callee:00483130:8"]]
+ 0074798c ["INT_ADD", "register:40f0:8", ["const:74798c:8", "const:4:8"]]
+ 0074798c ["CALL", null, ["callee:00483130:8"]]
- 00745878 bytes a2edf497
+ 0074798c bytes e9edf497
- 00745884 ["INT_ADD", "register:40f0:8", ["const:745884:8", "const:4:8"]]
- 00745884 ["CALL", null, ["callee:004830d8:8"]]
+ 00747998 ["INT_ADD", "register:40f0:8", ["const:747998:8", "const:4:8"]]
+ 00747998 ["CALL", null, ["callee:004830d8:8"]]
- 00745884 bytes 89edf497
+ 00747998 bytes d0edf497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97b7d6ae30c7a3f593f7b512c336b0ab"></a>

### [`00745d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md) → [`00747e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747e58.md) FUN_00747e58

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00745be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745be0.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 2件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00a34fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md)
- 新版 呼出元 2件 [`00747cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747cf4.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 2件 [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00a38178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38178.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00745d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md#insn-00745d58) · [`00745d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md#insn-00745d64) · [`00745d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md#insn-00745d70)
- 新版 [`00747e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747e58.md#insn-00747e6c) · [`00747e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747e58.md#insn-00747e78) · [`00747e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747e58.md#insn-00747e84)

~~~diff
- 00745d58 ["INT_ADD", "register:40f0:8", ["const:745d58:8", "const:4:8"]]
- 00745d58 ["CALL", null, ["callee:0048f424:8"]]
+ 00747e6c ["INT_ADD", "register:40f0:8", ["const:747e6c:8", "const:4:8"]]
+ 00747e6c ["CALL", null, ["callee:0048f424:8"]]
- 00745d58 bytes 271df597
+ 00747e6c bytes 6e1df597
- 00745d64 ["INT_ADD", "register:40f0:8", ["const:745d64:8", "const:4:8"]]
- 00745d64 ["CALL", null, ["callee:00a38178:8"]]
+ 00747e78 ["INT_ADD", "register:40f0:8", ["const:747e78:8", "const:4:8"]]
+ 00747e78 ["CALL", null, ["callee:00a38178:8"]]
- 00745d64 bytes 9abc0b94
+ 00747e78 bytes c0c00b94
- 00745d70 ["INT_ADD", "register:40f0:8", ["const:745d70:8", "const:4:8"]]
- 00745d70 ["CALL", null, ["callee:0048f424:8"]]
+ 00747e84 ["INT_ADD", "register:40f0:8", ["const:747e84:8", "const:4:8"]]
+ 00747e84 ["CALL", null, ["callee:0048f424:8"]]
- 00745d70 bytes 211df597
+ 00747e84 bytes 681df597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a6b2361a6f0a3273431a67c1b385eb2"></a>

### [`00747670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md) → [`00749784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md) FUN_00749784

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 6件 [`0074935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074935c.md) [`0074aa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aa68.md) [`0074aae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 6件 [`0074b470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b470.md) [`0074cb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cb7c.md) [`0074cbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007476f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md#insn-007476f4) · [`00747718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md#insn-00747718) · [`00747760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md#insn-00747760)
- 新版 [`00749808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md#insn-00749808) · [`0074982c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md#insn-0074982c) · [`00749874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md#insn-00749874)

~~~diff
- 007476f4 ["INT_ADD", "register:40f0:8", ["const:7476f4:8", "const:4:8"]]
- 007476f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00749808 ["INT_ADD", "register:40f0:8", ["const:749808:8", "const:4:8"]]
+ 00749808 ["CALL", null, ["callee:00c5cae0:8"]]
- 007476f4 bytes b3461494
+ 00749808 bytes b64c1494
- 00747718 ["INT_ADD", "register:40f0:8", ["const:747718:8", "const:4:8"]]
- 00747718 ["CALL", null, ["callee:0074cbfc:8"]]
+ 0074982c ["INT_ADD", "register:40f0:8", ["const:74982c:8", "const:4:8"]]
+ 0074982c ["CALL", null, ["callee:0074cbfc:8"]]
- 00747718 bytes f40c0094
+ 0074982c bytes f40c0094
- 00747760 ["INT_ADD", "register:40f0:8", ["const:747760:8", "const:4:8"]]
- 00747760 ["CALL", null, ["callee:0074b470:8"]]
+ 00749874 ["INT_ADD", "register:40f0:8", ["const:749874:8", "const:4:8"]]
+ 00749874 ["CALL", null, ["callee:0074b470:8"]]
- 00747760 bytes ff060094
+ 00749874 bytes ff060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45d565fac0597cc0e3ea573de5f12196"></a>

### [`00747c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md) → [`00749d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md) FUN_00749d2c

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00742fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00742/00742fcc.md) [`00747c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a4cc.md) · 呼出先 2件 [`00747c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`007450e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00745/007450e0.md) [`00749d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084cc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cc14.md) · 呼出先 2件 [`00749d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00747c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md#insn-00747c34) · [`00747c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md#insn-00747c40) · [`00747c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747c18.md#insn-00747c50)
- 新版 [`00749d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md#insn-00749d48) · [`00749d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md#insn-00749d54) · [`00749d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749d2c.md#insn-00749d64)

~~~diff
- 00747c34 ["INT_ADD", "register:40f0:8", ["const:747c34:8", "const:4:8"]]
- 00747c34 ["CALL", null, ["local:b0:8"]]
+ 00749d48 ["INT_ADD", "register:40f0:8", ["const:749d48:8", "const:4:8"]]
+ 00749d48 ["CALL", null, ["local:b0:8"]]
- 00747c34 bytes f9ffff97
+ 00749d48 bytes f9ffff97
- 00747c40 ["INT_ADD", "register:40f0:8", ["const:747c40:8", "const:4:8"]]
- 00747c40 ["CALL", null, ["local:b0:8"]]
+ 00749d54 ["INT_ADD", "register:40f0:8", ["const:749d54:8", "const:4:8"]]
+ 00749d54 ["CALL", null, ["local:b0:8"]]
- 00747c40 bytes f6ffff97
+ 00749d54 bytes f6ffff97
- 00747c50 ["INT_ADD", "register:40f0:8", ["const:747c50:8", "const:4:8"]]
- 00747c50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00749d64 ["INT_ADD", "register:40f0:8", ["const:749d64:8", "const:4:8"]]
+ 00749d64 ["CALL", null, ["callee:00c5cb00:8"]]
- 00747c50 bytes 64451494
+ 00749d64 bytes 674b1494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d8d13f97d913b1ba4f488f3d044b0ba"></a>

### [`00747e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747e74.md) → [`00749f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749f88.md) FUN_00749f88

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00745e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745e38.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00747f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747f4c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00747eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747e74.md#insn-00747eb0)
- 新版 [`00749fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749f88.md#insn-00749fc4)

~~~diff
- 00747eb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00747eb0 ["INT_ADD", "register:40f0:8", ["const:747eb0:8", "const:4:8"]]
- 00747eb0 ["CALLIND", null, ["register:0:8"]]
+ 00749fc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00749fc4 ["INT_ADD", "register:40f0:8", ["const:749fc4:8", "const:4:8"]]
+ 00749fc4 ["CALLIND", null, ["register:0:8"]]
- 00747eb0 bytes 00013fd6
+ 00749fc4 bytes 00013fd6
~~~


<a id="compare-a53cf80aeedd12aa170ad30f4a9153a8"></a>

### [`007485d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007485d0.md) → [`0074a6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a6e4.md) FUN_0074a6e4

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007463c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00746/007463c8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007484dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00748/007484dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074860c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/007485d0.md#insn-0074860c)
- 新版 [`0074a720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a6e4.md#insn-0074a720)

~~~diff
- 0074860c ["COPY", "register:0:8", ["register:4040:8"]]
- 0074860c ["INT_ADD", "register:40f0:8", ["const:74860c:8", "const:4:8"]]
- 0074860c ["CALLIND", null, ["register:0:8"]]
+ 0074a720 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074a720 ["INT_ADD", "register:40f0:8", ["const:74a720:8", "const:4:8"]]
+ 0074a720 ["CALLIND", null, ["register:0:8"]]
- 0074860c bytes 00013fd6
+ 0074a720 bytes 00013fd6
~~~


<a id="compare-8e4663b83b9f5a339ca5802651866ec3"></a>

### [`00748a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748a8c.md) → [`0074aba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074aba0.md) FUN_0074aba0

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007463c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00746/007463c8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007484dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00748/007484dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00748ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748a8c.md#insn-00748ac8)
- 新版 [`0074abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074aba0.md#insn-0074abdc)

~~~diff
- 00748ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00748ac8 ["INT_ADD", "register:40f0:8", ["const:748ac8:8", "const:4:8"]]
- 00748ac8 ["CALLIND", null, ["register:0:8"]]
+ 0074abdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074abdc ["INT_ADD", "register:40f0:8", ["const:74abdc:8", "const:4:8"]]
+ 0074abdc ["CALLIND", null, ["register:0:8"]]
- 00748ac8 bytes 00013fd6
+ 0074abdc bytes 00013fd6
~~~


<a id="compare-9b3b68fa72f6017ba19711f0ae428d43"></a>

### [`00748adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748adc.md) → [`0074abf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074abf0.md) FUN_0074abf0

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00748b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748adc.md#insn-00748b1c) · [`00748b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748adc.md#insn-00748b50) · [`00748b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748adc.md#insn-00748b54)
- 新版 [`0074ac30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074abf0.md#insn-0074ac30) · [`0074ac64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074abf0.md#insn-0074ac64) · [`0074ac68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074abf0.md#insn-0074ac68)

~~~diff
- 00748b1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00748b1c ["INT_ADD", "register:40f0:8", ["const:748b1c:8", "const:4:8"]]
- 00748b1c ["CALLIND", null, ["register:0:8"]]
+ 0074ac30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074ac30 ["INT_ADD", "register:40f0:8", ["const:74ac30:8", "const:4:8"]]
+ 0074ac30 ["CALLIND", null, ["register:0:8"]]
- 00748b1c bytes 00013fd6
+ 0074ac30 bytes 00013fd6
- 00748b50 ["INT_ADD", "register:40f0:8", ["const:748b50:8", "const:4:8"]]
- 00748b50 ["CALL", null, ["callee:0045c314:8"]]
+ 0074ac64 ["INT_ADD", "register:40f0:8", ["const:74ac64:8", "const:4:8"]]
+ 0074ac64 ["CALL", null, ["callee:0045c314:8"]]
- 00748b50 bytes 6545f497
+ 0074ac64 bytes ac45f497
- 00748b54 ["INT_ADD", "register:40f0:8", ["const:748b54:8", "const:4:8"]]
- 00748b54 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0074ac68 ["INT_ADD", "register:40f0:8", ["const:74ac68:8", "const:4:8"]]
+ 0074ac68 ["CALL", null, ["callee:00c5cb30:8"]]
- 00748b54 bytes af411494
+ 0074ac68 bytes b2471494
~~~


<a id="compare-71193a34d3dee281e3e5fea70cff2c3a"></a>

### [`00748f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md) → [`0074b058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md) FUN_0074b058

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00747100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747100.md) [`00749138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749138.md) [`00749370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749370.md) [`0074aa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aa68.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`00749214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749214.md) [`0074b24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b24c.md) [`0074b484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b484.md) [`0074cb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cb7c.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00748f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md#insn-00748f64) · [`00748fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md#insn-00748fa0) · [`00748fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md#insn-00748fb0)
- 新版 [`0074b078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md#insn-0074b078) · [`0074b0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md#insn-0074b0b4) · [`0074b0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md#insn-0074b0c4)

~~~diff
- 00748f64 ["INT_ADD", "register:40f0:8", ["const:748f64:8", "const:4:8"]]
- 00748f64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b078 ["INT_ADD", "register:40f0:8", ["const:74b078:8", "const:4:8"]]
+ 0074b078 ["CALL", null, ["callee:00c5cb00:8"]]
- 00748f64 bytes 9f401494
+ 0074b078 bytes a2461494
- 00748fa0 ["INT_ADD", "register:40f0:8", ["const:748fa0:8", "const:4:8"]]
- 00748fa0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b0b4 ["INT_ADD", "register:40f0:8", ["const:74b0b4:8", "const:4:8"]]
+ 0074b0b4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00748fa0 bytes 90401494
+ 0074b0b4 bytes 93461494
- 00748fb0 ["INT_ADD", "register:40f0:8", ["const:748fb0:8", "const:4:8"]]
- 00748fb0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b0c4 ["INT_ADD", "register:40f0:8", ["const:74b0c4:8", "const:4:8"]]
+ 0074b0c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00748fb0 bytes 8c401494
+ 0074b0c4 bytes 8f461494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9882948d0b0f56baebcb3bdf25effc5"></a>

### [`00748ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748ff0.md) → [`0074b104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b104.md) FUN_0074b104

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00749010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748ff0.md#insn-00749010) · [`0074904c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748ff0.md#insn-0074904c) · [`0074905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748ff0.md#insn-0074905c)
- 新版 [`0074b124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b104.md#insn-0074b124) · [`0074b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b104.md#insn-0074b160) · [`0074b170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b104.md#insn-0074b170)

~~~diff
- 00749010 ["INT_ADD", "register:40f0:8", ["const:749010:8", "const:4:8"]]
- 00749010 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b124 ["INT_ADD", "register:40f0:8", ["const:74b124:8", "const:4:8"]]
+ 0074b124 ["CALL", null, ["callee:00c5cb00:8"]]
- 00749010 bytes 74401494
+ 0074b124 bytes 77461494
- 0074904c ["INT_ADD", "register:40f0:8", ["const:74904c:8", "const:4:8"]]
- 0074904c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b160 ["INT_ADD", "register:40f0:8", ["const:74b160:8", "const:4:8"]]
+ 0074b160 ["CALL", null, ["callee:00c5cb00:8"]]
- 0074904c bytes 65401494
+ 0074b160 bytes 68461494
- 0074905c ["INT_ADD", "register:40f0:8", ["const:74905c:8", "const:4:8"]]
- 0074905c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b170 ["INT_ADD", "register:40f0:8", ["const:74b170:8", "const:4:8"]]
+ 0074b170 ["CALL", null, ["callee:00c5cb00:8"]]
- 0074905c bytes 61401494
+ 0074b170 bytes 64461494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3228bc836f1055e611dd3fc380eaad16"></a>

### [`0074909c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074909c.md) → [`0074b1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b1b0.md) FUN_0074b1b0

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009aead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ae/009aead0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007490e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074909c.md#insn-007490e8) · [`007490f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074909c.md#insn-007490f8) · [`00749108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074909c.md#insn-00749108)
- 新版 [`0074b1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b1b0.md#insn-0074b1fc) · [`0074b20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b1b0.md#insn-0074b20c) · [`0074b21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b1b0.md#insn-0074b21c)

~~~diff
- 007490e8 ["INT_ADD", "register:40f0:8", ["const:7490e8:8", "const:4:8"]]
- 007490e8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b1fc ["INT_ADD", "register:40f0:8", ["const:74b1fc:8", "const:4:8"]]
+ 0074b1fc ["CALL", null, ["callee:00c5cb00:8"]]
- 007490e8 bytes 3e401494
+ 0074b1fc bytes 41461494
- 007490f8 ["INT_ADD", "register:40f0:8", ["const:7490f8:8", "const:4:8"]]
- 007490f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b20c ["INT_ADD", "register:40f0:8", ["const:74b20c:8", "const:4:8"]]
+ 0074b20c ["CALL", null, ["callee:00c5cb00:8"]]
- 007490f8 bytes 3a401494
+ 0074b20c bytes 3d461494
- 00749108 ["INT_ADD", "register:40f0:8", ["const:749108:8", "const:4:8"]]
- 00749108 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b21c ["INT_ADD", "register:40f0:8", ["const:74b21c:8", "const:4:8"]]
+ 0074b21c ["CALL", null, ["callee:00c5cb00:8"]]
- 00749108 bytes 36401494
+ 0074b21c bytes 39461494
~~~


<a id="compare-331bd0db7c7191971d95f9e98b6a6a37"></a>

### [`00749138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749138.md) → [`0074b24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b24c.md) FUN_0074b24c

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00749de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749de8.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00748f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md) [`0074935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/0074935c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0074befc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074befc.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0074b058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md) [`0074b470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b470.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749138.md#insn-007491d8) · [`00749310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749138.md#insn-00749310) · [`00749334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749138.md#insn-00749334)
- 新版 [`0074b2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b24c.md#insn-0074b2ec) · [`0074b424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b24c.md#insn-0074b424) · [`0074b448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b24c.md#insn-0074b448)

~~~diff
- 007491d8 ["INT_ADD", "register:40f0:8", ["const:7491d8:8", "const:4:8"]]
- 007491d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0074b2ec ["INT_ADD", "register:40f0:8", ["const:74b2ec:8", "const:4:8"]]
+ 0074b2ec ["CALL", null, ["callee:00c5cae0:8"]]
- 007491d8 bytes fa3f1494
+ 0074b2ec bytes fd451494
- 00749310 ["INT_ADD", "register:40f0:8", ["const:749310:8", "const:4:8"]]
- 00749310 ["CALL", null, ["callee:0074b058:8"]]
+ 0074b424 ["INT_ADD", "register:40f0:8", ["const:74b424:8", "const:4:8"]]
+ 0074b424 ["CALL", null, ["callee:0074b058:8"]]
- 00749310 bytes 0dffff97
+ 0074b424 bytes 0dffff97
- 00749334 ["INT_ADD", "register:40f0:8", ["const:749334:8", "const:4:8"]]
- 00749334 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0074b448 ["INT_ADD", "register:40f0:8", ["const:74b448:8", "const:4:8"]]
+ 0074b448 ["CALL", null, ["callee:00c5cb00:8"]]
- 00749334 bytes ab3f1494
+ 0074b448 bytes ae451494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3201c13b1982a9733db49bdfbf9dddf9"></a>

### [`00749370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749370.md) → [`0074b484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b484.md) FUN_0074b484

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00748f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0074b058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007493b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749370.md#insn-007493b0)
- 新版 [`0074b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b484.md#insn-0074b4c4)

~~~diff
- 007493b0 ["INT_ADD", "register:40f0:8", ["const:7493b0:8", "const:4:8"]]
- 007493b0 ["CALL", null, ["callee:0074b058:8"]]
+ 0074b4c4 ["INT_ADD", "register:40f0:8", ["const:74b4c4:8", "const:4:8"]]
+ 0074b4c4 ["CALL", null, ["callee:0074b058:8"]]
- 007493b0 bytes e5feff97
+ 0074b4c4 bytes e5feff97
~~~


<a id="compare-a79e763c246f1d26743438efefeb9b13"></a>

### [`0074a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a990.md) → [`0074caa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074caa4.md) FUN_0074caa4

採用 · 移動量 `+0x2114` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00747100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747100.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00749214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749214.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074a9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a990.md#insn-0074a9cc)
- 新版 [`0074cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074caa4.md#insn-0074cae0)

~~~diff
- 0074a9cc ["COPY", "register:0:8", ["register:4040:8"]]
- 0074a9cc ["INT_ADD", "register:40f0:8", ["const:74a9cc:8", "const:4:8"]]
- 0074a9cc ["CALLIND", null, ["register:0:8"]]
+ 0074cae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074cae0 ["INT_ADD", "register:40f0:8", ["const:74cae0:8", "const:4:8"]]
+ 0074cae0 ["CALLIND", null, ["register:0:8"]]
- 0074a9cc bytes 00013fd6
+ 0074cae0 bytes 00013fd6
~~~


<a id="compare-748006f53ce6f6cd033df79c320ad22f"></a>

### [`0074a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a9e0.md) → [`0074caf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074caf4.md) FUN_0074caf4

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074aa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a9e0.md#insn-0074aa18) · [`0074aa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074a9e0.md#insn-0074aa3c)
- 新版 [`0074cb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074caf4.md#insn-0074cb2c) · [`0074cb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074caf4.md#insn-0074cb50)

~~~diff
- 0074aa18 ["COPY", "register:0:8", ["register:4040:8"]]
- 0074aa18 ["INT_ADD", "register:40f0:8", ["const:74aa18:8", "const:4:8"]]
- 0074aa18 ["CALLIND", null, ["register:0:8"]]
+ 0074cb2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0074cb2c ["INT_ADD", "register:40f0:8", ["const:74cb2c:8", "const:4:8"]]
+ 0074cb2c ["CALLIND", null, ["register:0:8"]]
- 0074aa18 bytes 00013fd6
+ 0074cb2c bytes 00013fd6
- 0074aa3c ["INT_ADD", "register:40f0:8", ["const:74aa3c:8", "const:4:8"]]
- 0074aa3c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0074cb50 ["INT_ADD", "register:40f0:8", ["const:74cb50:8", "const:4:8"]]
+ 0074cb50 ["CALL", null, ["callee:00c5cb30:8"]]
- 0074aa3c bytes f5391494
+ 0074cb50 bytes f83f1494
~~~


<a id="compare-84231364b74d8d7293e56bda9d88707d"></a>

### [`0074aa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aa68.md) → [`0074cb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cb7c.md) FUN_0074cb7c

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00747670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md) · 呼出先 2件 [`00748f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748f44.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00749784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md) · 呼出先 2件 [`0074b058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074b058.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074aabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aa68.md#insn-0074aabc)
- 新版 [`0074cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cb7c.md#insn-0074cbd0)

~~~diff
- 0074aabc ["INT_ADD", "register:40f0:8", ["const:74aabc:8", "const:4:8"]]
- 0074aabc ["CALL", null, ["callee:0074b058:8"]]
+ 0074cbd0 ["INT_ADD", "register:40f0:8", ["const:74cbd0:8", "const:4:8"]]
+ 0074cbd0 ["CALL", null, ["callee:0074b058:8"]]
- 0074aabc bytes 22f9ff97
+ 0074cbd0 bytes 22f9ff97
~~~


<a id="compare-4bbbf268716a6c80cbb563da7f32a4eb"></a>

### [`0074aae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md) → [`0074cbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md) FUN_0074cbfc

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00747670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747670.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0074abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00749784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749784.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0074ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074ccfc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074ab68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md#insn-0074ab68) · [`0074ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md#insn-0074ab80) · [`0074abe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md#insn-0074abe4)
- 新版 [`0074cc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md#insn-0074cc7c) · [`0074cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md#insn-0074cc94) · [`0074ccf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md#insn-0074ccf8)

~~~diff
- 0074ab68 ["INT_ADD", "register:40f0:8", ["const:74ab68:8", "const:4:8"]]
- 0074ab68 ["CALL", null, ["callee:0074ccfc:8"]]
+ 0074cc7c ["INT_ADD", "register:40f0:8", ["const:74cc7c:8", "const:4:8"]]
+ 0074cc7c ["CALL", null, ["callee:0074ccfc:8"]]
- 0074ab68 bytes 20000094
+ 0074cc7c bytes 20000094
- 0074ab80 ["INT_ADD", "register:40f0:8", ["const:74ab80:8", "const:4:8"]]
- 0074ab80 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0074cc94 ["INT_ADD", "register:40f0:8", ["const:74cc94:8", "const:4:8"]]
+ 0074cc94 ["CALL", null, ["callee:0043e0c0:8"]]
- 0074ab80 bytes c4c4f397
+ 0074cc94 bytes 0bc5f397
- 0074abe4 ["INT_ADD", "register:40f0:8", ["const:74abe4:8", "const:4:8"]]
- 0074abe4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0074ccf8 ["INT_ADD", "register:40f0:8", ["const:74ccf8:8", "const:4:8"]]
+ 0074ccf8 ["CALL", null, ["callee:00c5cb30:8"]]
- 0074abe4 bytes 8b391494
+ 0074ccf8 bytes 8e3f1494
~~~


<a id="compare-06dc5855f97a53337245f01fe4db8d6d"></a>

### [`0074abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md) → [`0074ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074ccfc.md) FUN_0074ccfc

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0074aae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074aae8.md) [`008a5004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a5/008a5004.md) [`009ac168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac168.md) [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md) [`009b1210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`0074cbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074cbfc.md) [`008a77e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a7/008a77e4.md) [`009af2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009af/009af2ac.md) [`009b0764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b0/009b0764.md) [`009b4358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b4/009b4358.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074ac3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md#insn-0074ac3c) · [`0074ac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md#insn-0074ac68) · [`0074ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md#insn-0074ac80)
- 新版 [`0074cd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074ccfc.md#insn-0074cd50) · [`0074cd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074ccfc.md#insn-0074cd7c) · [`0074cd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074c/0074ccfc.md#insn-0074cd94)

~~~diff
- 0074ac3c ["INT_ADD", "register:40f0:8", ["const:74ac3c:8", "const:4:8"]]
- 0074ac3c ["CALL", null, ["callee:0043e0c0:8"]]
+ 0074cd50 ["INT_ADD", "register:40f0:8", ["const:74cd50:8", "const:4:8"]]
+ 0074cd50 ["CALL", null, ["callee:0043e0c0:8"]]
- 0074ac3c bytes 95c4f397
+ 0074cd50 bytes dcc4f397
- 0074ac68 ["INT_ADD", "register:40f0:8", ["const:74ac68:8", "const:4:8"]]
- 0074ac68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0074cd7c ["INT_ADD", "register:40f0:8", ["const:74cd7c:8", "const:4:8"]]
+ 0074cd7c ["CALL", null, ["callee:00c5cae0:8"]]
- 0074ac68 bytes 56391494
+ 0074cd7c bytes 593f1494
- 0074ac80 ["INT_ADD", "register:40f0:8", ["const:74ac80:8", "const:4:8"]]
- 0074ac80 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0074cd94 ["INT_ADD", "register:40f0:8", ["const:74cd94:8", "const:4:8"]]
+ 0074cd94 ["CALL", null, ["callee:00c5cc50:8"]]
- 0074ac80 bytes ac391494
+ 0074cd94 bytes af3f1494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a954c268e6fed7a947437080b0d4091"></a>

### [`0074e3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e3c4.md) → [`007504d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00750/007504d8.md) FUN_007504d8

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0091bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091bee0.md) · 呼出先 4件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`0091e5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091e/0091e5e4.md) · 呼出先 4件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0074e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e3c4.md#insn-0074e410) · [`0074e418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e3c4.md#insn-0074e418) · [`0074e41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e3c4.md#insn-0074e41c)
- 新版 [`00750524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00750/007504d8.md#insn-00750524) · [`0075052c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00750/007504d8.md#insn-0075052c) · [`00750530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00750/007504d8.md#insn-00750530)

~~~diff
- 0074e410 ["INT_ADD", "register:40f0:8", ["const:74e410:8", "const:4:8"]]
- 0074e410 ["CALL", null, ["callee:00469e00:8"]]
+ 00750524 ["INT_ADD", "register:40f0:8", ["const:750524:8", "const:4:8"]]
+ 00750524 ["CALL", null, ["callee:00469e00:8"]]
- 0074e410 bytes f065f497
+ 00750524 bytes 3766f497
- 0074e418 ["INT_ADD", "register:40f0:8", ["const:74e418:8", "const:4:8"]]
- 0074e418 ["CALL", null, ["callee:00854db4:8"]]
+ 0075052c ["INT_ADD", "register:40f0:8", ["const:75052c:8", "const:4:8"]]
+ 0075052c ["CALL", null, ["callee:00854db4:8"]]
- 0074e418 bytes 8f100494
+ 0075052c bytes 22120494
- 0074e41c ["INT_ADD", "register:40f0:8", ["const:74e41c:8", "const:4:8"]]
- 0074e41c ["CALL", null, ["callee:0046ef64:8"]]
+ 00750530 ["INT_ADD", "register:40f0:8", ["const:750530:8", "const:4:8"]]
+ 00750530 ["CALL", null, ["callee:0046ef64:8"]]
- 0074e41c bytes 467af497
+ 00750530 bytes 8d7af497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2780d17593502548f8afa368c0f5129"></a>

### [`00755f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00755/00755f74.md) → [`00758060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00758/00758060.md) FUN_00758060

採用 · 移動量 `+0x20ec` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00755e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00755/00755e7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00757f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00757/00757f68.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00755f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00755/00755f74.md#insn-00755f84)
- 新版 [`00758070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00758/00758060.md#insn-00758070)

~~~diff
- 00755f84 ["INT_ADD", "register:40f0:8", ["const:755f84:8", "const:4:8"]]
- 00755f84 ["CALL", null, ["callee:00757f68:8"]]
+ 00758070 ["INT_ADD", "register:40f0:8", ["const:758070:8", "const:4:8"]]
+ 00758070 ["CALL", null, ["callee:00757f68:8"]]
- 00755f84 bytes beffff97
+ 00758070 bytes beffff97
~~~


<a id="compare-232a622d424468ad7f77a6ee46c8d096"></a>

### [`007640d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007640d0.md) → [`00766180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766180.md) FUN_00766180

採用 · 移動量 `+0x20b0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 5件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0066d494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d494.md) [`00b36afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b36/00b36afc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`00a92c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92c14.md) · 呼出先 5件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0066f4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066f4e0.md) [`00b3a438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3a/00b3a438.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007640f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007640d0.md#insn-007640f4) · [`00764108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007640d0.md#insn-00764108) · [`00764118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007640d0.md#insn-00764118)
- 新版 [`007661a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766180.md#insn-007661a4) · [`007661b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766180.md#insn-007661b8) · [`007661c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766180.md#insn-007661c8)

~~~diff
- 007640f4 ["INT_ADD", "register:40f0:8", ["const:7640f4:8", "const:4:8"]]
- 007640f4 ["CALL", null, ["callee:0066f4e0:8"]]
+ 007661a4 ["INT_ADD", "register:40f0:8", ["const:7661a4:8", "const:4:8"]]
+ 007661a4 ["CALL", null, ["callee:0066f4e0:8"]]
- 007640f4 bytes e824fc97
+ 007661a4 bytes cf24fc97
- 00764108 ["INT_ADD", "register:40f0:8", ["const:764108:8", "const:4:8"]]
- 00764108 ["CALL", null, ["callee:0044a494:8"]]
+ 007661b8 ["INT_ADD", "register:40f0:8", ["const:7661b8:8", "const:4:8"]]
+ 007661b8 ["CALL", null, ["callee:0044a494:8"]]
- 00764108 bytes 5790f397
+ 007661b8 bytes b790f397
- 00764118 ["INT_ADD", "register:40f0:8", ["const:764118:8", "const:4:8"]]
- 00764118 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007661c8 ["INT_ADD", "register:40f0:8", ["const:7661c8:8", "const:4:8"]]
+ 007661c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00764118 bytes 32d41394
+ 007661c8 bytes 4eda1394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fda04e1e82027f4fe18832b992288a24"></a>

### [`0077b698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md) → [`0077d8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077d/0077d8ec.md) FUN_0077d8ec

採用 · 移動量 `+0x2254` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0077b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md#insn-0077b6d0) · [`0077b6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b698.md#insn-0077b6dc)
- 新版 [`0077d924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077d/0077d8ec.md#insn-0077d924) · [`0077d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077d/0077d8ec.md#insn-0077d930)

~~~diff
- 0077b6d0 ["INT_ADD", "register:40f0:8", ["const:77b6d0:8", "const:4:8"]]
- 0077b6d0 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0077d924 ["INT_ADD", "register:40f0:8", ["const:77d924:8", "const:4:8"]]
+ 0077d924 ["CALL", null, ["callee:005c3dc8:8"]]
- 0077b6d0 bytes 3319f997
+ 0077d924 bytes 2919f997
- 0077b6dc ["INT_ADD", "register:40f0:8", ["const:77b6dc:8", "const:4:8"]]
- 0077b6dc ["CALL", null, ["callee:005c3dc8:8"]]
+ 0077d930 ["INT_ADD", "register:40f0:8", ["const:77d930:8", "const:4:8"]]
+ 0077d930 ["CALL", null, ["callee:005c3dc8:8"]]
- 0077b6dc bytes 3019f997
+ 0077d930 bytes 2619f997
~~~



# v16.0.4 → v16.1.0 · 要調査の変更候補 (19)

[一覧の目次](README.md)

<a id="compare-8c3d1e1866b1e52886f7aff3b9a94d1f"></a>

### [`008317b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317b4.md) → [`00833e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e84.md) FUN_00833e84

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0081d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0081fb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081f/0081fb08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008317d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317b4.md#insn-008317d8)
- 新版 [`00833ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833e84.md#insn-00833ea8)

~~~diff
- 008317d8 ["INT_ADD", "register:40f0:8", ["const:8317d8:8", "const:4:8"]]
- 008317d8 ["CALL", null, ["callee:0081fb08:8"]]
+ 00833ea8 ["INT_ADD", "register:40f0:8", ["const:833ea8:8", "const:4:8"]]
+ 00833ea8 ["CALL", null, ["callee:0081fb08:8"]]
- 008317d8 bytes 18afff97
+ 00833ea8 bytes 18afff97
~~~


<a id="compare-441b671fc580440c8df718c0d44d2424"></a>

### [`008317f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317f8.md) → [`00833ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833ec8.md) FUN_00833ec8

採用 · 移動量 `+0x26d0` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311a8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00833878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833878.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317f8.md#insn-00831864) · [`00831890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317f8.md#insn-00831890) · [`008318f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317f8.md#insn-008318f0)
- 新版 [`00833f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833ec8.md#insn-00833f34) · [`00833f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833ec8.md#insn-00833f60) · [`00833fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00833/00833ec8.md#insn-00833fc0)

~~~diff
- 00831864 ["INT_ADD", "register:40f0:8", ["const:831864:8", "const:4:8"]]
- 00831864 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00833f34 ["INT_ADD", "register:40f0:8", ["const:833f34:8", "const:4:8"]]
+ 00833f34 ["CALL", null, ["callee:00c5cae0:8"]]
- 00831864 bytes 579e1094
+ 00833f34 bytes eba21094
- 00831890 ["INT_ADD", "register:40f0:8", ["const:831890:8", "const:4:8"]]
- 00831890 ["CALL", null, ["callee:00c58920:8"]]
+ 00833f60 ["INT_ADD", "register:40f0:8", ["const:833f60:8", "const:4:8"]]
+ 00833f60 ["CALL", null, ["callee:00c58920:8"]]
- 00831890 bytes d88d1094
+ 00833f60 bytes 70921094
- 008318f0 ["INT_ADD", "register:40f0:8", ["const:8318f0:8", "const:4:8"]]
- 008318f0 ["CALL", null, ["callee:00c58950:8"]]
+ 00833fc0 ["INT_ADD", "register:40f0:8", ["const:833fc0:8", "const:4:8"]]
+ 00833fc0 ["CALL", null, ["callee:00c58950:8"]]
- 008318f0 bytes cc8d1094
+ 00833fc0 bytes 64921094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63f33b0f2a594497171e6e6c52f8f99c"></a>

### [`00831fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831fa8.md) → [`00834678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/00834678.md) FUN_00834678

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831fa8.md#insn-00831fe4)
- 新版 [`008346b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/00834678.md#insn-008346b4)

~~~diff
- 00831fe4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00831fe4 ["INT_ADD", "register:40f0:8", ["const:831fe4:8", "const:4:8"]]
- 00831fe4 ["CALLIND", null, ["register:0:8"]]
+ 008346b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008346b4 ["INT_ADD", "register:40f0:8", ["const:8346b4:8", "const:4:8"]]
+ 008346b4 ["CALLIND", null, ["register:0:8"]]
- 00831fe4 bytes 00013fd6
+ 008346b4 bytes 00013fd6
~~~


<a id="compare-55878f01748449201ac2318e583d51d6"></a>

### [`00832274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832274.md) → [`00834944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/00834944.md) FUN_00834944

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008322b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832274.md#insn-008322b0)
- 新版 [`00834980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00834/00834944.md#insn-00834980)

~~~diff
- 008322b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 008322b0 ["INT_ADD", "register:40f0:8", ["const:8322b0:8", "const:4:8"]]
- 008322b0 ["CALLIND", null, ["register:0:8"]]
+ 00834980 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00834980 ["INT_ADD", "register:40f0:8", ["const:834980:8", "const:4:8"]]
+ 00834980 ["CALLIND", null, ["register:0:8"]]
- 008322b0 bytes 00013fd6
+ 00834980 bytes 00013fd6
~~~


<a id="compare-cde0266512a0cc902df359801b6eea73"></a>

### [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) → [`008354cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/008354cc.md) FUN_008354cc

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0082bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082bdb4.md) [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) · 呼出先 2件 [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0082e484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082e/0082e484.md) [`008354cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/008354cc.md) · 呼出先 2件 [`008354cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/008354cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00832e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md#insn-00832e1c) · [`00832e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md#insn-00832e28)
- 新版 [`008354ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/008354cc.md#insn-008354ec) · [`008354f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/008354cc.md#insn-008354f8)

~~~diff
- 00832e1c ["INT_ADD", "register:40f0:8", ["const:832e1c:8", "const:4:8"]]
- 00832e1c ["CALL", null, ["local:b0:8"]]
+ 008354ec ["INT_ADD", "register:40f0:8", ["const:8354ec:8", "const:4:8"]]
+ 008354ec ["CALL", null, ["local:b0:8"]]
- 00832e1c bytes f8ffff97
+ 008354ec bytes f8ffff97
- 00832e28 ["INT_ADD", "register:40f0:8", ["const:832e28:8", "const:4:8"]]
- 00832e28 ["CALL", null, ["local:b0:8"]]
+ 008354f8 ["INT_ADD", "register:40f0:8", ["const:8354f8:8", "const:4:8"]]
+ 008354f8 ["CALL", null, ["local:b0:8"]]
- 00832e28 bytes f5ffff97
+ 008354f8 bytes f5ffff97
~~~


<a id="compare-2b34f0d7db91c21196ed9198d10e190f"></a>

### [`008364cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/008364cc.md) → [`00838b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00838/00838b9c.md) FUN_00838b9c

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00835900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/00835900.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008364ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/008364cc.md#insn-008364ec)
- 新版 [`00838bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00838/00838b9c.md#insn-00838bbc)

~~~diff
- 008364ec ["INT_ADD", "register:40f0:8", ["const:8364ec:8", "const:4:8"]]
- 008364ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 00838bbc ["INT_ADD", "register:40f0:8", ["const:838bbc:8", "const:4:8"]]
+ 00838bbc ["CALL", null, ["callee:00c5cb00:8"]]
- 008364ec bytes 3d8b1094
+ 00838bbc bytes d18f1094
~~~


<a id="compare-9dc1d5269e2ca0aab0796c6ece2c37c5"></a>

### [`00836864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836864.md) → [`00838f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00838/00838f34.md) FUN_00838f34

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00835900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00835/00835900.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00836884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836864.md#insn-00836884)
- 新版 [`00838f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00838/00838f34.md#insn-00838f54)

~~~diff
- 00836884 ["INT_ADD", "register:40f0:8", ["const:836884:8", "const:4:8"]]
- 00836884 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00838f54 ["INT_ADD", "register:40f0:8", ["const:838f54:8", "const:4:8"]]
+ 00838f54 ["CALL", null, ["callee:00c5cb00:8"]]
- 00836884 bytes 578a1094
+ 00838f54 bytes eb8e1094
~~~


<a id="compare-5e827879590598713491b28e75e212d8"></a>

### [`008386e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00838/008386e4.md) → [`0083adb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083a/0083adb4.md) FUN_0083adb4

採用 · 移動量 `+0x26d0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00837ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00837/00837ecc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0083a59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083a/0083a59c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00838764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00838/008386e4.md#insn-00838764) · [`0083877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00838/008386e4.md#insn-0083877c) · [`00838784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00838/008386e4.md#insn-00838784)
- 新版 [`0083ae34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083a/0083adb4.md#insn-0083ae34) · [`0083ae4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083a/0083adb4.md#insn-0083ae4c) · [`0083ae54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083a/0083adb4.md#insn-0083ae54)

~~~diff
- 00838764 ["INT_ADD", "register:40f0:8", ["const:838764:8", "const:4:8"]]
- 00838764 ["CALL", null, ["callee:00c58950:8"]]
+ 0083ae34 ["INT_ADD", "register:40f0:8", ["const:83ae34:8", "const:4:8"]]
+ 0083ae34 ["CALL", null, ["callee:00c58950:8"]]
- 00838764 bytes 2f721094
+ 0083ae34 bytes c7761094
- 0083877c ["COPY", "register:0:8", ["register:4040:8"]]
- 0083877c ["INT_ADD", "register:40f0:8", ["const:83877c:8", "const:4:8"]]
- 0083877c ["CALLIND", null, ["register:0:8"]]
+ 0083ae4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0083ae4c ["INT_ADD", "register:40f0:8", ["const:83ae4c:8", "const:4:8"]]
+ 0083ae4c ["CALLIND", null, ["register:0:8"]]
- 0083877c bytes 00013fd6
+ 0083ae4c bytes 00013fd6
- 00838784 ["INT_ADD", "register:40f0:8", ["const:838784:8", "const:4:8"]]
- 00838784 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0083ae54 ["INT_ADD", "register:40f0:8", ["const:83ae54:8", "const:4:8"]]
+ 0083ae54 ["CALL", null, ["callee:00c5cad0:8"]]
- 00838784 bytes 8b821094
+ 0083ae54 bytes 1f871094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-138ed9227b1811e206bd63a3c7bdc9e8"></a>

### [`0083a6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6c0.md) → [`0083cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083c/0083cd90.md) FUN_0083cd90

採用 · 移動量 `+0x26d0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 1件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083a6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6c0.md#insn-0083a6d8)
- 新版 [`0083cda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083c/0083cd90.md#insn-0083cda8)

~~~diff
- 0083a6d8 ["INT_ADD", "register:40f0:8", ["const:83a6d8:8", "const:4:8"]]
- 0083a6d8 ["CALL", null, ["callee:00678ea4:8"]]
+ 0083cda8 ["INT_ADD", "register:40f0:8", ["const:83cda8:8", "const:4:8"]]
+ 0083cda8 ["CALL", null, ["callee:00678ea4:8"]]
- 0083a6d8 bytes e2f1f897
+ 0083cda8 bytes 3ff0f897
~~~


<a id="compare-600ef8eb75c4f4db830f167799046ef0"></a>

### [`00847624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847624.md) → [`00849d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00849/00849d6c.md) FUN_00849d6c

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084763c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847624.md#insn-0084763c)
- 新版 [`00849d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00849/00849d6c.md#insn-00849d84)

~~~diff
- 0084763c ["INT_ADD", "register:40f0:8", ["const:84763c:8", "const:4:8"]]
- 0084763c ["CALL", null, ["callee:005c64a8:8"]]
+ 00849d84 ["INT_ADD", "register:40f0:8", ["const:849d84:8", "const:4:8"]]
+ 00849d84 ["CALL", null, ["callee:005c64a8:8"]]
- 0084763c bytes 10f3f597
+ 00849d84 bytes c9f1f597
~~~


<a id="compare-c48fafe8127f7cae05d0a8d216296020"></a>

### [`00848258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848258.md) → [`0084a9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084a9a0.md) FUN_0084a9a0

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0067e9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e9e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00680a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680a30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848258.md#insn-00848294)
- 新版 [`0084a9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084a9a0.md#insn-0084a9dc)

~~~diff
- 00848294 ["COPY", "register:0:8", ["register:4040:8"]]
- 00848294 ["INT_ADD", "register:40f0:8", ["const:848294:8", "const:4:8"]]
- 00848294 ["CALLIND", null, ["register:0:8"]]
+ 0084a9dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0084a9dc ["INT_ADD", "register:40f0:8", ["const:84a9dc:8", "const:4:8"]]
+ 0084a9dc ["CALLIND", null, ["register:0:8"]]
- 00848294 bytes 00013fd6
+ 0084a9dc bytes 00013fd6
~~~


<a id="compare-32566eae457f39ab3526541c50b9f7d7"></a>

### [`008483b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008483b4.md) → [`0084aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084aafc.md) FUN_0084aafc

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008483d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008483b4.md#insn-008483d0)
- 新版 [`0084ab18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084aafc.md#insn-0084ab18)

~~~diff
- 008483d0 ["INT_ADD", "register:40f0:8", ["const:8483d0:8", "const:4:8"]]
- 008483d0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084ab18 ["INT_ADD", "register:40f0:8", ["const:84ab18:8", "const:4:8"]]
+ 0084ab18 ["CALL", null, ["callee:00c5cb00:8"]]
- 008483d0 bytes 84431094
+ 0084ab18 bytes fa471094
~~~


<a id="compare-37312accf6c7101ce5e3e7584d060220"></a>

### [`00848540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848540.md) → [`0084ac88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084ac88.md) FUN_0084ac88

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 4件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`0086a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a594.md) [`0086a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a678.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 4件 [`0086cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cce4.md) [`0086cd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cd84.md) [`0086ce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086ce68.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848540.md#insn-00848560) · [`00848588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848540.md#insn-00848588) · [`0084859c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848540.md#insn-0084859c)
- 新版 [`0084aca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084ac88.md#insn-0084aca8) · [`0084acd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084ac88.md#insn-0084acd0) · [`0084ace4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084ac88.md#insn-0084ace4)

~~~diff
- 00848560 ["INT_ADD", "register:40f0:8", ["const:848560:8", "const:4:8"]]
- 00848560 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084aca8 ["INT_ADD", "register:40f0:8", ["const:84aca8:8", "const:4:8"]]
+ 0084aca8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00848560 bytes 20431094
+ 0084aca8 bytes 96471094
- 00848588 ["INT_ADD", "register:40f0:8", ["const:848588:8", "const:4:8"]]
- 00848588 ["CALL", null, ["callee:0086cce4:8"]]
+ 0084acd0 ["INT_ADD", "register:40f0:8", ["const:84acd0:8", "const:4:8"]]
+ 0084acd0 ["CALL", null, ["callee:0086cce4:8"]]
- 00848588 bytes db870094
+ 0084acd0 bytes 05880094
- 0084859c ["INT_ADD", "register:40f0:8", ["const:84859c:8", "const:4:8"]]
- 0084859c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084ace4 ["INT_ADD", "register:40f0:8", ["const:84ace4:8", "const:4:8"]]
+ 0084ace4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0084859c bytes 11431094
+ 0084ace4 bytes 87471094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e31c140b91efd9c1f3860cee435419b"></a>

### [`008487b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md) → [`0084af00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084af00.md) FUN_0084af00

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008487d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md#insn-008487d4) · [`008487f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md#insn-008487f4)
- 新版 [`0084af1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084af00.md#insn-0084af1c) · [`0084af3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084af00.md#insn-0084af3c)

~~~diff
- 008487d4 ["INT_ADD", "register:40f0:8", ["const:8487d4:8", "const:4:8"]]
- 008487d4 ["CALL", null, ["callee:00c58950:8"]]
+ 0084af1c ["INT_ADD", "register:40f0:8", ["const:84af1c:8", "const:4:8"]]
+ 0084af1c ["CALL", null, ["callee:00c58950:8"]]
- 008487d4 bytes 13321094
+ 0084af1c bytes 8d361094
- 008487f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008487f4 ["INT_ADD", "register:40f0:8", ["const:8487f4:8", "const:4:8"]]
- 008487f4 ["CALLIND", null, ["register:0:8"]]
+ 0084af3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0084af3c ["INT_ADD", "register:40f0:8", ["const:84af3c:8", "const:4:8"]]
+ 0084af3c ["CALLIND", null, ["register:0:8"]]
- 008487f4 bytes 00013fd6
+ 0084af3c bytes 00013fd6
~~~


<a id="compare-591e70fe07c3814716aab609ad3f63b0"></a>

### [`00848808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848808.md) → [`0084af50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084af50.md) FUN_0084af50

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0086a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a820.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0086d010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d010.md)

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
      "definition_site": "0084af5c",
      "incomplete_value": true,
      "site": "0084af68",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00848820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848808.md#insn-00848820)
- 新版 [`0084af68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084af50.md#insn-0084af68)

~~~diff
- 00848820 ["INT_ADD", "register:40f0:8", ["const:848820:8", "const:4:8"]]
- 00848820 ["CALL", null, ["callee:0086d010:8"]]
+ 0084af68 ["INT_ADD", "register:40f0:8", ["const:84af68:8", "const:4:8"]]
+ 0084af68 ["CALL", null, ["callee:0086d010:8"]]
- 00848820 bytes 00880094
+ 0084af68 bytes 2a880094
~~~


<a id="compare-b52e0d9fde1ed18514989daea64a8599"></a>

### [`00848ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848ac4.md) → [`0084b20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b20c.md) FUN_0084b20c

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848ac4.md#insn-00848b10) · [`00848b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848ac4.md#insn-00848b24) · [`00848b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848ac4.md#insn-00848b2c)
- 新版 [`0084b258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b20c.md#insn-0084b258) · [`0084b26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b20c.md#insn-0084b26c) · [`0084b274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b20c.md#insn-0084b274)

~~~diff
- 00848b10 ["INT_ADD", "register:40f0:8", ["const:848b10:8", "const:4:8"]]
- 00848b10 ["CALL", null, ["callee:00c58950:8"]]
+ 0084b258 ["INT_ADD", "register:40f0:8", ["const:84b258:8", "const:4:8"]]
+ 0084b258 ["CALL", null, ["callee:00c58950:8"]]
- 00848b10 bytes 44311094
+ 0084b258 bytes be351094
- 00848b24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00848b24 ["INT_ADD", "register:40f0:8", ["const:848b24:8", "const:4:8"]]
- 00848b24 ["CALLIND", null, ["register:0:8"]]
+ 0084b26c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0084b26c ["INT_ADD", "register:40f0:8", ["const:84b26c:8", "const:4:8"]]
+ 0084b26c ["CALLIND", null, ["register:0:8"]]
- 00848b24 bytes 00013fd6
+ 0084b26c bytes 00013fd6
- 00848b2c ["INT_ADD", "register:40f0:8", ["const:848b2c:8", "const:4:8"]]
- 00848b2c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0084b274 ["INT_ADD", "register:40f0:8", ["const:84b274:8", "const:4:8"]]
+ 0084b274 ["CALL", null, ["callee:00c5cad0:8"]]
- 00848b2c bytes a1411094
+ 0084b274 bytes 17461094
~~~


<a id="compare-d9ebc852cfedce6fc7aa0a15e1a53068"></a>

### [`00848b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md) → [`0084b2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2a4.md) FUN_0084b2a4

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md#insn-00848b78) · [`00848b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md#insn-00848b80)
- 新版 [`0084b2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2a4.md#insn-0084b2c0) · [`0084b2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2a4.md#insn-0084b2c8)

~~~diff
- 00848b78 ["INT_ADD", "register:40f0:8", ["const:848b78:8", "const:4:8"]]
- 00848b78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084b2c0 ["INT_ADD", "register:40f0:8", ["const:84b2c0:8", "const:4:8"]]
+ 0084b2c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00848b78 bytes 9a411094
+ 0084b2c0 bytes 10461094
- 00848b80 ["INT_ADD", "register:40f0:8", ["const:848b80:8", "const:4:8"]]
- 00848b80 ["CALL", null, ["callee:00470e44:8"]]
+ 0084b2c8 ["INT_ADD", "register:40f0:8", ["const:84b2c8:8", "const:4:8"]]
+ 0084b2c8 ["CALL", null, ["callee:00470e44:8"]]
- 00848b80 bytes 2598f097
+ 0084b2c8 bytes df96f097
~~~


<a id="compare-08340f1edb214131ba28791eda8b2dd3"></a>

### [`00848b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md) → [`0084b2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2dc.md) FUN_0084b2dc

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md#insn-00848bd4) · [`00848c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md#insn-00848c1c)
- 新版 [`0084b31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2dc.md#insn-0084b31c) · [`0084b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b2dc.md#insn-0084b364)

~~~diff
- 00848bd4 ["INT_ADD", "register:40f0:8", ["const:848bd4:8", "const:4:8"]]
- 00848bd4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084b31c ["INT_ADD", "register:40f0:8", ["const:84b31c:8", "const:4:8"]]
+ 0084b31c ["CALL", null, ["callee:00c5cb00:8"]]
- 00848bd4 bytes 83411094
+ 0084b31c bytes f9451094
- 00848c1c ["INT_ADD", "register:40f0:8", ["const:848c1c:8", "const:4:8"]]
- 00848c1c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084b364 ["INT_ADD", "register:40f0:8", ["const:84b364:8", "const:4:8"]]
+ 0084b364 ["CALL", null, ["callee:00c5cb00:8"]]
- 00848c1c bytes 71411094
+ 0084b364 bytes e7451094
~~~


<a id="compare-5879ab43b0c1fb74e8dc13fa28955561"></a>

### [`00848c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md) → [`0084b39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b39c.md) FUN_0084b39c

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) [`00867014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00867/00867014.md) [`0086a8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a8b4.md) [`0086aaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086aaf0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0062c8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062c/0062c8a8.md) [`00869804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00869/00869804.md) [`0086d0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d0a4.md) [`0086d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d2e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c6c) · [`00848c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c78) · [`00848c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c80)
- 新版 [`0084b3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b39c.md#insn-0084b3b4) · [`0084b3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b39c.md#insn-0084b3c0) · [`0084b3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b39c.md#insn-0084b3c8)

~~~diff
- 00848c6c ["INT_ADD", "register:40f0:8", ["const:848c6c:8", "const:4:8"]]
- 00848c6c ["CALL", null, ["callee:0062c8a8:8"]]
+ 0084b3b4 ["INT_ADD", "register:40f0:8", ["const:84b3b4:8", "const:4:8"]]
+ 0084b3b4 ["CALL", null, ["callee:0062c8a8:8"]]
- 00848c6c bytes fd86f797
+ 0084b3b4 bytes 3d85f797
- 00848c78 ["INT_ADD", "register:40f0:8", ["const:848c78:8", "const:4:8"]]
- 00848c78 ["CALL", null, ["callee:0086d2e0:8"]]
+ 0084b3c0 ["INT_ADD", "register:40f0:8", ["const:84b3c0:8", "const:4:8"]]
+ 0084b3c0 ["CALL", null, ["callee:0086d2e0:8"]]
- 00848c78 bytes 9e870094
+ 0084b3c0 bytes c8870094
- 00848c80 ["INT_ADD", "register:40f0:8", ["const:848c80:8", "const:4:8"]]
- 00848c80 ["CALL", null, ["callee:0086d0a4:8"]]
+ 0084b3c8 ["INT_ADD", "register:40f0:8", ["const:84b3c8:8", "const:4:8"]]
+ 0084b3c8 ["CALL", null, ["callee:0086d0a4:8"]]
- 00848c80 bytes 0d870094
+ 0084b3c8 bytes 37870094
~~~


<a id="compare-93be65f9b944477cc6aec799a930191f"></a>

### [`00848eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848eb8.md) → [`0084b600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b600.md) FUN_0084b600

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848eb8.md#insn-00848f04)
- 新版 [`0084b64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b600.md#insn-0084b64c)

~~~diff
- 00848f04 ["INT_ADD", "register:40f0:8", ["const:848f04:8", "const:4:8"]]
- 00848f04 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084b64c ["INT_ADD", "register:40f0:8", ["const:84b64c:8", "const:4:8"]]
+ 0084b64c ["CALL", null, ["callee:00c5cb00:8"]]
- 00848f04 bytes b7401094
+ 0084b64c bytes 2d451094
~~~


<a id="compare-be597c66ee33ead600797a53d30b0c87"></a>

### [`00848fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848fc0.md) → [`0084b708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b708.md) FUN_0084b708

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848fc0.md#insn-00849004)
- 新版 [`0084b74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b708.md#insn-0084b74c)

~~~diff
- 00849004 ["INT_ADD", "register:40f0:8", ["const:849004:8", "const:4:8"]]
- 00849004 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084b74c ["INT_ADD", "register:40f0:8", ["const:84b74c:8", "const:4:8"]]
+ 0084b74c ["CALL", null, ["callee:00c5cb00:8"]]
- 00849004 bytes 77401094
+ 0084b74c bytes ed441094
~~~


<a id="compare-865248d3f734abf9f06d393b5cfa26a9"></a>

### [`00849034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md) → [`0084b77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b77c.md) FUN_0084b77c

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00672b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672b48.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00674b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674b8c.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md#insn-00849048) · [`00849054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md#insn-00849054)
- 新版 [`0084b790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b77c.md#insn-0084b790) · [`0084b79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084b77c.md#insn-0084b79c)

~~~diff
- 00849048 ["INT_ADD", "register:40f0:8", ["const:849048:8", "const:4:8"]]
- 00849048 ["CALL", null, ["callee:00674b8c:8"]]
+ 0084b790 ["INT_ADD", "register:40f0:8", ["const:84b790:8", "const:4:8"]]
+ 0084b790 ["CALL", null, ["callee:00674b8c:8"]]
- 00849048 bytes c0a6f897
+ 0084b790 bytes ffa4f897
- 00849054 ["INT_ADD", "register:40f0:8", ["const:849054:8", "const:4:8"]]
- 00849054 ["CALL", null, ["callee:00678ea4:8"]]
+ 0084b79c ["INT_ADD", "register:40f0:8", ["const:84b79c:8", "const:4:8"]]
+ 0084b79c ["CALL", null, ["callee:00678ea4:8"]]
- 00849054 bytes 83b7f897
+ 0084b79c bytes c2b5f897
~~~


<a id="compare-f32dcf01281dd34089b7aa81b7daa6f5"></a>

### [`00849784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849784.md) → [`0084becc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084becc.md) FUN_0084becc

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00662d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662d9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00664de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664de8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008497a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849784.md#insn-008497a4)
- 新版 [`0084beec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084becc.md#insn-0084beec)

~~~diff
- 008497a4 ["INT_ADD", "register:40f0:8", ["const:8497a4:8", "const:4:8"]]
- 008497a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084beec ["INT_ADD", "register:40f0:8", ["const:84beec:8", "const:4:8"]]
+ 0084beec ["CALL", null, ["callee:00c5cb00:8"]]
- 008497a4 bytes 8f3e1094
+ 0084beec bytes 05431094
~~~


<a id="compare-3957ff26c5e31f9cbe58880520101f35"></a>

### [`008497bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497bc.md) → [`0084bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bf04.md) FUN_0084bf04

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0087fa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087f/0087fa3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00882224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882224.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008497d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497bc.md#insn-008497d8)
- 新版 [`0084bf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bf04.md#insn-0084bf20)

~~~diff
- 008497d8 ["INT_ADD", "register:40f0:8", ["const:8497d8:8", "const:4:8"]]
- 008497d8 ["CALL", null, ["callee:00882224:8"]]
+ 0084bf20 ["INT_ADD", "register:40f0:8", ["const:84bf20:8", "const:4:8"]]
+ 0084bf20 ["CALL", null, ["callee:00882224:8"]]
- 008497d8 bytes 99d80094
+ 0084bf20 bytes c1d80094
~~~


<a id="compare-604f39cb8cac48f7ef8b76a71db0e0a6"></a>

### [`008497f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497f8.md) → [`0084bf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bf40.md) FUN_0084bf40

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0087e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e874.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0088105c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00881/0088105c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497f8.md#insn-00849814)
- 新版 [`0084bf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bf40.md#insn-0084bf5c)

~~~diff
- 00849814 ["INT_ADD", "register:40f0:8", ["const:849814:8", "const:4:8"]]
- 00849814 ["CALL", null, ["callee:0088105c:8"]]
+ 0084bf5c ["INT_ADD", "register:40f0:8", ["const:84bf5c:8", "const:4:8"]]
+ 0084bf5c ["CALL", null, ["callee:0088105c:8"]]
- 00849814 bytes 18d40094
+ 0084bf5c bytes 40d40094
~~~


<a id="compare-82b88a21abb9b781ee0454d72808f9c9"></a>

### [`008498ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008498ac.md) → [`0084bff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bff4.md) FUN_0084bff4

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00888a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888a90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0088b278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b278.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008498c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008498ac.md#insn-008498c8)
- 新版 [`0084c010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084bff4.md#insn-0084c010)

~~~diff
- 008498c8 ["INT_ADD", "register:40f0:8", ["const:8498c8:8", "const:4:8"]]
- 008498c8 ["CALL", null, ["callee:0088b278:8"]]
+ 0084c010 ["INT_ADD", "register:40f0:8", ["const:84c010:8", "const:4:8"]]
+ 0084c010 ["CALL", null, ["callee:0088b278:8"]]
- 008498c8 bytes 72fc0094
+ 0084c010 bytes 9afc0094
~~~


<a id="compare-535827ee4fac0d1535b8c97d98136f95"></a>

### [`00849a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849a68.md) → [`0084c1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c1b0.md) FUN_0084c1b0

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849a68.md#insn-00849a84) · [`00849a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849a68.md#insn-00849a94)
- 新版 [`0084c1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c1b0.md#insn-0084c1cc) · [`0084c1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c1b0.md#insn-0084c1dc)

~~~diff
- 00849a84 ["INT_ADD", "register:40f0:8", ["const:849a84:8", "const:4:8"]]
- 00849a84 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084c1cc ["INT_ADD", "register:40f0:8", ["const:84c1cc:8", "const:4:8"]]
+ 0084c1cc ["CALL", null, ["callee:00c5cb00:8"]]
- 00849a84 bytes d73d1094
+ 0084c1cc bytes 4d421094
- 00849a94 ["INT_ADD", "register:40f0:8", ["const:849a94:8", "const:4:8"]]
- 00849a94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084c1dc ["INT_ADD", "register:40f0:8", ["const:84c1dc:8", "const:4:8"]]
+ 0084c1dc ["CALL", null, ["callee:00c5cb00:8"]]
- 00849a94 bytes d33d1094
+ 0084c1dc bytes 49421094
~~~


<a id="compare-ccf6b94b71ca8608271fa4202c74d414"></a>

### [`00849cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md) → [`0084c43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c43c.md) FUN_0084c43c

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086b514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0086dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d0c) · [`00849d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d18) · [`00849d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d28)
- 新版 [`0084c454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c43c.md#insn-0084c454) · [`0084c460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c43c.md#insn-0084c460) · [`0084c470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c43c.md#insn-0084c470)

~~~diff
- 00849d0c ["INT_ADD", "register:40f0:8", ["const:849d0c:8", "const:4:8"]]
- 00849d0c ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084c454 ["INT_ADD", "register:40f0:8", ["const:84c454:8", "const:4:8"]]
+ 0084c454 ["CALL", null, ["callee:005c3dc8:8"]]
- 00849d0c bytes a4dff597
+ 0084c454 bytes 5ddef597
- 00849d18 ["INT_ADD", "register:40f0:8", ["const:849d18:8", "const:4:8"]]
- 00849d18 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084c460 ["INT_ADD", "register:40f0:8", ["const:84c460:8", "const:4:8"]]
+ 0084c460 ["CALL", null, ["callee:005c3dc8:8"]]
- 00849d18 bytes a1dff597
+ 0084c460 bytes 5adef597
- 00849d28 ["INT_ADD", "register:40f0:8", ["const:849d28:8", "const:4:8"]]
- 00849d28 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084c470 ["INT_ADD", "register:40f0:8", ["const:84c470:8", "const:4:8"]]
+ 0084c470 ["CALL", null, ["callee:00c5cb00:8"]]
- 00849d28 bytes 2e3d1094
+ 0084c470 bytes a4411094
~~~


<a id="compare-3e34821e6e7a4e9a0687502a249263c2"></a>

### [`00849d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md) → [`0084c488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c488.md) FUN_0084c488

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md#insn-00849d58) · [`00849d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md#insn-00849d64)
- 新版 [`0084c4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c488.md#insn-0084c4a0) · [`0084c4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c488.md#insn-0084c4ac)

~~~diff
- 00849d58 ["INT_ADD", "register:40f0:8", ["const:849d58:8", "const:4:8"]]
- 00849d58 ["CALL", null, ["callee:005c3e0c:8"]]
+ 0084c4a0 ["INT_ADD", "register:40f0:8", ["const:84c4a0:8", "const:4:8"]]
+ 0084c4a0 ["CALL", null, ["callee:005c3e0c:8"]]
- 00849d58 bytes a2dff597
+ 0084c4a0 bytes 5bdef597
- 00849d64 ["INT_ADD", "register:40f0:8", ["const:849d64:8", "const:4:8"]]
- 00849d64 ["CALL", null, ["callee:00678ea4:8"]]
+ 0084c4ac ["INT_ADD", "register:40f0:8", ["const:84c4ac:8", "const:4:8"]]
+ 0084c4ac ["CALL", null, ["callee:00678ea4:8"]]
- 00849d64 bytes 3fb4f897
+ 0084c4ac bytes 7eb2f897
~~~


<a id="compare-4ecfdc15818e7cbdd0f5aafa3ccedede"></a>

### [`0084a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a300.md) → [`0084ca48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca48.md) FUN_0084ca48

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0080eaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaa8.md) [`0080eaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080eaec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a300.md#insn-0084a318) · [`0084a324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a300.md#insn-0084a324)
- 新版 [`0084ca60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca48.md#insn-0084ca60) · [`0084ca6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca48.md#insn-0084ca6c)

~~~diff
- 0084a318 ["INT_ADD", "register:40f0:8", ["const:84a318:8", "const:4:8"]]
- 0084a318 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084ca60 ["INT_ADD", "register:40f0:8", ["const:84ca60:8", "const:4:8"]]
+ 0084ca60 ["CALL", null, ["callee:005c3dc8:8"]]
- 0084a318 bytes 21def597
+ 0084ca60 bytes dadcf597
- 0084a324 ["INT_ADD", "register:40f0:8", ["const:84a324:8", "const:4:8"]]
- 0084a324 ["CALL", null, ["callee:0080eaa8:8"]]
+ 0084ca6c ["INT_ADD", "register:40f0:8", ["const:84ca6c:8", "const:4:8"]]
+ 0084ca6c ["CALL", null, ["callee:0080eaa8:8"]]
- 0084a324 bytes 3f08ff97
+ 0084ca6c bytes 0f08ff97
~~~


<a id="compare-70546b597de29831f8bad78fecead516"></a>

### [`0084a33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md) → [`0084ca84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca84.md) FUN_0084ca84

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00676eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676eb8.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md) [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md) [`00678efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678efc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md#insn-0084a354) · [`0084a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md#insn-0084a360)
- 新版 [`0084ca9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca84.md#insn-0084ca9c) · [`0084caa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084ca84.md#insn-0084caa8)

~~~diff
- 0084a354 ["INT_ADD", "register:40f0:8", ["const:84a354:8", "const:4:8"]]
- 0084a354 ["CALL", null, ["callee:005c421c:8"]]
+ 0084ca9c ["INT_ADD", "register:40f0:8", ["const:84ca9c:8", "const:4:8"]]
+ 0084ca9c ["CALL", null, ["callee:005c421c:8"]]
- 0084a354 bytes 27dff597
+ 0084ca9c bytes e0ddf597
- 0084a360 ["INT_ADD", "register:40f0:8", ["const:84a360:8", "const:4:8"]]
- 0084a360 ["CALL", null, ["callee:005c64a8:8"]]
+ 0084caa8 ["INT_ADD", "register:40f0:8", ["const:84caa8:8", "const:4:8"]]
+ 0084caa8 ["CALL", null, ["callee:005c64a8:8"]]
- 0084a360 bytes c7e7f597
+ 0084caa8 bytes 80e6f597
~~~


<a id="compare-1491a27af3cd3d3f5bb496fcad3c0777"></a>

### [`0084a378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md) → [`0084cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cac0.md) FUN_0084cac0

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`00677a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00677/00677a6c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`00679ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00679/00679ab0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a390) · [`0084a39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a39c) · [`0084a3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a3a8)
- 新版 [`0084cad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cac0.md#insn-0084cad8) · [`0084cae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cac0.md#insn-0084cae4) · [`0084caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cac0.md#insn-0084caf0)

~~~diff
- 0084a390 ["INT_ADD", "register:40f0:8", ["const:84a390:8", "const:4:8"]]
- 0084a390 ["CALL", null, ["callee:00678ea4:8"]]
+ 0084cad8 ["INT_ADD", "register:40f0:8", ["const:84cad8:8", "const:4:8"]]
+ 0084cad8 ["CALL", null, ["callee:00678ea4:8"]]
- 0084a390 bytes b4b2f897
+ 0084cad8 bytes f3b0f897
- 0084a39c ["INT_ADD", "register:40f0:8", ["const:84a39c:8", "const:4:8"]]
- 0084a39c ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084cae4 ["INT_ADD", "register:40f0:8", ["const:84cae4:8", "const:4:8"]]
+ 0084cae4 ["CALL", null, ["callee:005c3dc8:8"]]
- 0084a39c bytes 00def597
+ 0084cae4 bytes b9dcf597
- 0084a3a8 ["INT_ADD", "register:40f0:8", ["const:84a3a8:8", "const:4:8"]]
- 0084a3a8 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084caf0 ["INT_ADD", "register:40f0:8", ["const:84caf0:8", "const:4:8"]]
+ 0084caf0 ["CALL", null, ["callee:005c3dc8:8"]]
- 0084a3a8 bytes fdddf597
+ 0084caf0 bytes b6dcf597
~~~


<a id="compare-ba8a6a97736eb70744bf3c8bb182e7f0"></a>

### [`0084a3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a3c0.md) → [`0084cb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb08.md) FUN_0084cb08

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0067cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067c/0067cba0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0067ebe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0067e/0067ebe8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a3c0.md#insn-0084a404) · [`0084a414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a3c0.md#insn-0084a414)
- 新版 [`0084cb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb08.md#insn-0084cb4c) · [`0084cb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb08.md#insn-0084cb5c)

~~~diff
- 0084a404 ["INT_ADD", "register:40f0:8", ["const:84a404:8", "const:4:8"]]
- 0084a404 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084cb4c ["INT_ADD", "register:40f0:8", ["const:84cb4c:8", "const:4:8"]]
+ 0084cb4c ["CALL", null, ["callee:00c5cb00:8"]]
- 0084a404 bytes 773b1094
+ 0084cb4c bytes ed3f1094
- 0084a414 ["INT_ADD", "register:40f0:8", ["const:84a414:8", "const:4:8"]]
- 0084a414 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084cb5c ["INT_ADD", "register:40f0:8", ["const:84cb5c:8", "const:4:8"]]
+ 0084cb5c ["CALL", null, ["callee:00c5cb00:8"]]
- 0084a414 bytes 733b1094
+ 0084cb5c bytes e93f1094
~~~


<a id="compare-fb11803fb21a0e85b52aa2f130ba00c1"></a>

### [`0084a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a430.md) → [`0084cb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb78.md) FUN_0084cb78

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086b6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b6f4.md) [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dee4.md) [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a430.md#insn-0084a448)
- 新版 [`0084cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb78.md#insn-0084cb90)

~~~diff
- 0084a448 ["INT_ADD", "register:40f0:8", ["const:84a448:8", "const:4:8"]]
- 0084a448 ["CALL", null, ["callee:0086f9c8:8"]]
+ 0084cb90 ["INT_ADD", "register:40f0:8", ["const:84cb90:8", "const:4:8"]]
+ 0084cb90 ["CALL", null, ["callee:0086f9c8:8"]]
- 0084a448 bytes 648b0094
+ 0084cb90 bytes 8e8b0094
~~~


<a id="compare-27ecdf2e0f64d1a78285723129a4075d"></a>

### [`0084a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md) → [`0084d01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d01c.md) FUN_0084d01c

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`0086b910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0073c830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073c/0073c830.md) [`0086e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e100.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a8fc) · [`0084a908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a908) · [`0084a92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a92c)
- 新版 [`0084d044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d01c.md#insn-0084d044) · [`0084d050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d01c.md#insn-0084d050) · [`0084d074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d01c.md#insn-0084d074)

~~~diff
- 0084a8fc ["INT_ADD", "register:40f0:8", ["const:84a8fc:8", "const:4:8"]]
- 0084a8fc ["CALL", null, ["callee:0073c830:8"]]
+ 0084d044 ["INT_ADD", "register:40f0:8", ["const:84d044:8", "const:4:8"]]
+ 0084d044 ["CALL", null, ["callee:0073c830:8"]]
- 0084a8fc bytes 87bffb97
+ 0084d044 bytes fbbdfb97
- 0084a908 ["INT_ADD", "register:40f0:8", ["const:84a908:8", "const:4:8"]]
- 0084a908 ["CALL", null, ["callee:0086e100:8"]]
+ 0084d050 ["INT_ADD", "register:40f0:8", ["const:84d050:8", "const:4:8"]]
+ 0084d050 ["CALL", null, ["callee:0086e100:8"]]
- 0084a908 bytes 02840094
+ 0084d050 bytes 2c840094
- 0084a92c ["INT_ADD", "register:40f0:8", ["const:84a92c:8", "const:4:8"]]
- 0084a92c ["CALL", null, ["callee:00c5cb30:8"]]
+ 0084d074 ["INT_ADD", "register:40f0:8", ["const:84d074:8", "const:4:8"]]
+ 0084d074 ["CALL", null, ["callee:00c5cb30:8"]]
- 0084a92c bytes 393a1094
+ 0084d074 bytes af3e1094
~~~


<a id="compare-7c09d4fb9ea6c3c57ae89499441bc3a4"></a>

### [`0084a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a930.md) → [`0084d078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d078.md) FUN_0084d078

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a930.md#insn-0084a94c)
- 新版 [`0084d094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d078.md#insn-0084d094)

~~~diff
- 0084a94c ["INT_ADD", "register:40f0:8", ["const:84a94c:8", "const:4:8"]]
- 0084a94c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084d094 ["INT_ADD", "register:40f0:8", ["const:84d094:8", "const:4:8"]]
+ 0084d094 ["CALL", null, ["callee:00c5cb00:8"]]
- 0084a94c bytes 253a1094
+ 0084d094 bytes 9b3e1094
~~~


<a id="compare-30d26b16d27d050df23c6a18c894cd35"></a>

### [`0084a9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a9d8.md) → [`0084d120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d120.md) FUN_0084d120

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0066bddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bddc.md) [`0066bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bea4.md) [`0086b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0066de28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066de28.md) [`0066def0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066def0.md) [`0086e1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a9d8.md#insn-0084a9f4) · [`0084aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a9d8.md#insn-0084aa00) · [`0084aa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a9d8.md#insn-0084aa0c)
- 新版 [`0084d13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d120.md#insn-0084d13c) · [`0084d148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d120.md#insn-0084d148) · [`0084d154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d120.md#insn-0084d154)

~~~diff
- 0084a9f4 ["INT_ADD", "register:40f0:8", ["const:84a9f4:8", "const:4:8"]]
- 0084a9f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084d13c ["INT_ADD", "register:40f0:8", ["const:84d13c:8", "const:4:8"]]
+ 0084d13c ["CALL", null, ["callee:00c5cb00:8"]]
- 0084a9f4 bytes fb391094
+ 0084d13c bytes 713e1094
- 0084aa00 ["INT_ADD", "register:40f0:8", ["const:84aa00:8", "const:4:8"]]
- 0084aa00 ["CALL", null, ["callee:0086e1b0:8"]]
+ 0084d148 ["INT_ADD", "register:40f0:8", ["const:84d148:8", "const:4:8"]]
+ 0084d148 ["CALL", null, ["callee:0086e1b0:8"]]
- 0084aa00 bytes f0830094
+ 0084d148 bytes 1a840094
- 0084aa0c ["INT_ADD", "register:40f0:8", ["const:84aa0c:8", "const:4:8"]]
- 0084aa0c ["CALL", null, ["callee:0066def0:8"]]
+ 0084d154 ["INT_ADD", "register:40f0:8", ["const:84d154:8", "const:4:8"]]
+ 0084d154 ["CALL", null, ["callee:0066def0:8"]]
- 0084aa0c bytes 2685f897
+ 0084d154 bytes 6783f897
~~~


<a id="compare-b0f0642297befeb1efb2a967c03a9b29"></a>

### [`0084aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md) → [`0084d16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d16c.md) FUN_0084d16c

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`006a64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a64f0.md) [`006a6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a6/006a6540.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006a8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8528.md) [`006a8578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a8/006a8578.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084aa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aa24.md#insn-0084aa3c)
- 新版 [`0084d184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d16c.md#insn-0084d184)

~~~diff
- 0084aa3c ["INT_ADD", "register:40f0:8", ["const:84aa3c:8", "const:4:8"]]
- 0084aa3c ["CALL", null, ["callee:006a8528:8"]]
+ 0084d184 ["INT_ADD", "register:40f0:8", ["const:84d184:8", "const:4:8"]]
+ 0084d184 ["CALL", null, ["callee:006a8528:8"]]
- 0084aa3c bytes ad6ef997
+ 0084d184 bytes e96cf997
~~~


<a id="compare-bf594b8e25b2d59f41ed0b91d00db1a2"></a>

### [`0084ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac00.md) → [`0084d348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d348.md) FUN_0084d348

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0086bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bb10.md) [`0086bba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0086e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e300.md) [`0086e394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e394.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084ac1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac00.md#insn-0084ac1c) · [`0084ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac00.md#insn-0084ac28)
- 新版 [`0084d364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d348.md#insn-0084d364) · [`0084d370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d348.md#insn-0084d370)

~~~diff
- 0084ac1c ["INT_ADD", "register:40f0:8", ["const:84ac1c:8", "const:4:8"]]
- 0084ac1c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0084d364 ["INT_ADD", "register:40f0:8", ["const:84d364:8", "const:4:8"]]
+ 0084d364 ["CALL", null, ["callee:00c5cb00:8"]]
- 0084ac1c bytes 71391094
+ 0084d364 bytes e73d1094
- 0084ac28 ["INT_ADD", "register:40f0:8", ["const:84ac28:8", "const:4:8"]]
- 0084ac28 ["CALL", null, ["callee:0086e300:8"]]
+ 0084d370 ["INT_ADD", "register:40f0:8", ["const:84d370:8", "const:4:8"]]
+ 0084d370 ["CALL", null, ["callee:0086e300:8"]]
- 0084ac28 bytes ba830094
+ 0084d370 bytes e4830094
~~~


<a id="compare-56c8d4eb2ea3e96063f7074ab385c38c"></a>

### [`0084ad30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad30.md) → [`0084d478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d478.md) FUN_0084d478

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084ad48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad30.md#insn-0084ad48) · [`0084ad54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad30.md#insn-0084ad54)
- 新版 [`0084d490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d478.md#insn-0084d490) · [`0084d49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d478.md#insn-0084d49c)

~~~diff
- 0084ad48 ["INT_ADD", "register:40f0:8", ["const:84ad48:8", "const:4:8"]]
- 0084ad48 ["CALL", null, ["callee:00678ea4:8"]]
+ 0084d490 ["INT_ADD", "register:40f0:8", ["const:84d490:8", "const:4:8"]]
+ 0084d490 ["CALL", null, ["callee:00678ea4:8"]]
- 0084ad48 bytes 46b0f897
+ 0084d490 bytes 85aef897
- 0084ad54 ["INT_ADD", "register:40f0:8", ["const:84ad54:8", "const:4:8"]]
- 0084ad54 ["CALL", null, ["callee:005c3dc8:8"]]
+ 0084d49c ["INT_ADD", "register:40f0:8", ["const:84d49c:8", "const:4:8"]]
+ 0084d49c ["CALL", null, ["callee:005c3dc8:8"]]
- 0084ad54 bytes 92dbf597
+ 0084d49c bytes 4bdaf597
~~~


<a id="compare-b460f8bb56933cd40f2c5abe4dc10971"></a>

### [`0084ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad6c.md) → [`0084d4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d4b4.md) FUN_0084d4b4

採用 · 移動量 `+0x2748` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be48.md) [`0086c0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0086e638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e638.md) [`0086e8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084ad8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad6c.md#insn-0084ad8c) · [`0084ada0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad6c.md#insn-0084ada0) · [`0084ada8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad6c.md#insn-0084ada8)
- 新版 [`0084d4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d4b4.md#insn-0084d4d4) · [`0084d4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d4b4.md#insn-0084d4e8) · [`0084d4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d4b4.md#insn-0084d4f0)

~~~diff
- 0084ad8c ["INT_ADD", "register:40f0:8", ["const:84ad8c:8", "const:4:8"]]
- 0084ad8c ["CALL", null, ["callee:00c58950:8"]]
+ 0084d4d4 ["INT_ADD", "register:40f0:8", ["const:84d4d4:8", "const:4:8"]]
+ 0084d4d4 ["CALL", null, ["callee:00c58950:8"]]
- 0084ad8c bytes a5281094
+ 0084d4d4 bytes 1f2d1094
- 0084ada0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0084ada0 ["INT_ADD", "register:40f0:8", ["const:84ada0:8", "const:4:8"]]
- 0084ada0 ["CALLIND", null, ["register:0:8"]]
+ 0084d4e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0084d4e8 ["INT_ADD", "register:40f0:8", ["const:84d4e8:8", "const:4:8"]]
+ 0084d4e8 ["CALLIND", null, ["register:0:8"]]
- 0084ada0 bytes 00013fd6
+ 0084d4e8 bytes 00013fd6
- 0084ada8 ["INT_ADD", "register:40f0:8", ["const:84ada8:8", "const:4:8"]]
- 0084ada8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0084d4f0 ["INT_ADD", "register:40f0:8", ["const:84d4f0:8", "const:4:8"]]
+ 0084d4f0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0084ada8 bytes 02391094
+ 0084d4f0 bytes 783d1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62f0eaca7c02f0828a72acf216181242"></a>

### [`0084adf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084adf4.md) → [`0084d53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d53c.md) FUN_0084d53c

採用 · 移動量 `+0x2748` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0080f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f83c.md) [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) [`0080fafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080fafc.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00811ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00811/00811ec4.md) [`00812024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812024.md) [`00812184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/00812184.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084adf4.md#insn-0084ae0c) · [`0084ae18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084adf4.md#insn-0084ae18)
- 新版 [`0084d554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d53c.md#insn-0084d554) · [`0084d560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d53c.md#insn-0084d560)

~~~diff
- 0084ae0c ["INT_ADD", "register:40f0:8", ["const:84ae0c:8", "const:4:8"]]
- 0084ae0c ["CALL", null, ["callee:00812184:8"]]
+ 0084d554 ["INT_ADD", "register:40f0:8", ["const:84d554:8", "const:4:8"]]
+ 0084d554 ["CALL", null, ["callee:00812184:8"]]
- 0084ae0c bytes 3c13ff97
+ 0084d554 bytes 0c13ff97
- 0084ae18 ["INT_ADD", "register:40f0:8", ["const:84ae18:8", "const:4:8"]]
- 0084ae18 ["CALL", null, ["callee:00812024:8"]]
+ 0084d560 ["INT_ADD", "register:40f0:8", ["const:84d560:8", "const:4:8"]]
+ 0084d560 ["CALL", null, ["callee:00812024:8"]]
- 0084ae18 bytes e112ff97
+ 0084d560 bytes b112ff97
~~~


<a id="compare-8f44489381cecec7e3d26cc0792f6bdc"></a>

### [`0085c454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c454.md) → [`0085ebf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebf0.md) FUN_0085ebf0

採用 · 移動量 `+0x279c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0086f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086f/0086f210.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00871a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00871/00871a00.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0085c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c454.md#insn-0085c4b0) · [`0085c4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c454.md#insn-0085c4c4) · [`0085c4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c454.md#insn-0085c4f8)
- 新版 [`0085ec4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebf0.md#insn-0085ec4c) · [`0085ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebf0.md#insn-0085ec60) · [`0085ec94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebf0.md#insn-0085ec94)

~~~diff
- 0085c4b0 ["INT_ADD", "register:40f0:8", ["const:85c4b0:8", "const:4:8"]]
- 0085c4b0 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0085ec4c ["INT_ADD", "register:40f0:8", ["const:85ec4c:8", "const:4:8"]]
+ 0085ec4c ["CALL", null, ["callee:0043e0c0:8"]]
- 0085c4b0 bytes 787eef97
+ 0085ec4c bytes 1d7def97
- 0085c4c4 ["INT_ADD", "register:40f0:8", ["const:85c4c4:8", "const:4:8"]]
- 0085c4c4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0085ec60 ["INT_ADD", "register:40f0:8", ["const:85ec60:8", "const:4:8"]]
+ 0085ec60 ["CALL", null, ["callee:0043e0c0:8"]]
- 0085c4c4 bytes 737eef97
+ 0085ec60 bytes 187def97
- 0085c4f8 ["INT_ADD", "register:40f0:8", ["const:85c4f8:8", "const:4:8"]]
- 0085c4f8 ["CALL", null, ["callee:00871a00:8"]]
+ 0085ec94 ["INT_ADD", "register:40f0:8", ["const:85ec94:8", "const:4:8"]]
+ 0085ec94 ["CALL", null, ["callee:00871a00:8"]]
- 0085c4f8 bytes 464b0094
+ 0085ec94 bytes 5b4b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecf2451475f5ae4565637c811eed70b2"></a>

### [`0086281c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00862/0086281c.md) → [`0086500c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00865/0086500c.md) FUN_0086500c

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`0062a63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a63c.md) [`00670aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00670/00670aec.md) [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006ad374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ad/006ad374.md) [`006b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b5/006b581c.md) · 呼出先 4件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md)
- 新版 呼出元 19件 [`0062c684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062c/0062c684.md) [`00672b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00672/00672b30.md) [`00683240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00683/00683240.md) [`006af3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006af/006af3ac.md) [`006b7854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b7/006b7854.md) · 呼出先 4件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00862840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00862/0086281c.md#insn-00862840) · [`0086284c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00862/0086281c.md#insn-0086284c) · [`00862874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00862/0086281c.md#insn-00862874)
- 新版 [`00865030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00865/0086500c.md#insn-00865030) · [`0086503c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00865/0086500c.md#insn-0086503c) · [`00865064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00865/0086500c.md#insn-00865064)

~~~diff
- 00862840 ["INT_ADD", "register:40f0:8", ["const:862840:8", "const:4:8"]]
- 00862840 ["CALL", null, ["callee:00469e00:8"]]
+ 00865030 ["INT_ADD", "register:40f0:8", ["const:865030:8", "const:4:8"]]
+ 00865030 ["CALL", null, ["callee:00469e00:8"]]
- 00862840 bytes e414f097
+ 00865030 bytes 7413f097
- 0086284c ["INT_ADD", "register:40f0:8", ["const:86284c:8", "const:4:8"]]
- 0086284c ["CALL", null, ["callee:0046ef64:8"]]
+ 0086503c ["INT_ADD", "register:40f0:8", ["const:86503c:8", "const:4:8"]]
+ 0086503c ["CALL", null, ["callee:0046ef64:8"]]
- 0086284c bytes 3a29f097
+ 0086503c bytes ca27f097
- 00862874 ["INT_ADD", "register:40f0:8", ["const:862874:8", "const:4:8"]]
- 00862874 ["CALL", null, ["callee:0046b528:8"]]
+ 00865064 ["INT_ADD", "register:40f0:8", ["const:865064:8", "const:4:8"]]
+ 00865064 ["CALL", null, ["callee:0046b528:8"]]
- 00862874 bytes a11af097
+ 00865064 bytes 3119f097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f09ef8b0014e020ae95303751a196431"></a>

### [`00869284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869284.md) → [`0086ba74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086b/0086ba74.md) FUN_0086ba74

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`008683d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008683d4.md) [`00869284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869284.md) [`00b14344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14344.md) · 呼出先 2件 [`00869284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869284.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0086abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086a/0086abc4.md) [`0086ba74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086b/0086ba74.md) [`00b17c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17c60.md) · 呼出先 2件 [`0086ba74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086b/0086ba74.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008692a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869284.md#insn-008692a4) · [`008692b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869284.md#insn-008692b0)
- 新版 [`0086ba94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086b/0086ba74.md#insn-0086ba94) · [`0086baa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086b/0086ba74.md#insn-0086baa0)

~~~diff
- 008692a4 ["INT_ADD", "register:40f0:8", ["const:8692a4:8", "const:4:8"]]
- 008692a4 ["CALL", null, ["local:b0:8"]]
+ 0086ba94 ["INT_ADD", "register:40f0:8", ["const:86ba94:8", "const:4:8"]]
+ 0086ba94 ["CALL", null, ["local:b0:8"]]
- 008692a4 bytes f8ffff97
+ 0086ba94 bytes f8ffff97
- 008692b0 ["INT_ADD", "register:40f0:8", ["const:8692b0:8", "const:4:8"]]
- 008692b0 ["CALL", null, ["local:b0:8"]]
+ 0086baa0 ["INT_ADD", "register:40f0:8", ["const:86baa0:8", "const:4:8"]]
+ 0086baa0 ["CALL", null, ["local:b0:8"]]
- 008692b0 bytes f5ffff97
+ 0086baa0 bytes f5ffff97
~~~


<a id="compare-0e729cc0614f7fc4c97eb26f96615a54"></a>

### [`008699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/008699cc.md) → [`0086c1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c1bc.md) FUN_0086c1bc

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00869a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/008699cc.md#insn-00869a14)
- 新版 [`0086c204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c1bc.md#insn-0086c204)

~~~diff
- 00869a14 ["INT_ADD", "register:40f0:8", ["const:869a14:8", "const:4:8"]]
- 00869a14 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086c204 ["INT_ADD", "register:40f0:8", ["const:86c204:8", "const:4:8"]]
+ 0086c204 ["CALL", null, ["callee:00c5cb00:8"]]
- 00869a14 bytes f3bd0f94
+ 0086c204 bytes 3fc20f94
~~~


<a id="compare-146eea9c60cfd056d0c727d1b9efe335"></a>

### [`00869bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bac.md) → [`0086c39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c39c.md) FUN_0086c39c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008680b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008680b4.md) [`00869bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bac.md) · 呼出先 2件 [`00869bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0086a8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086a/0086a8a4.md) [`0086c39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c39c.md) · 呼出先 2件 [`0086c39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c39c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00869bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bac.md#insn-00869bcc) · [`00869bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bac.md#insn-00869bd8)
- 新版 [`0086c3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c39c.md#insn-0086c3bc) · [`0086c3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c39c.md#insn-0086c3c8)

~~~diff
- 00869bcc ["INT_ADD", "register:40f0:8", ["const:869bcc:8", "const:4:8"]]
- 00869bcc ["CALL", null, ["local:b0:8"]]
+ 0086c3bc ["INT_ADD", "register:40f0:8", ["const:86c3bc:8", "const:4:8"]]
+ 0086c3bc ["CALL", null, ["local:b0:8"]]
- 00869bcc bytes f8ffff97
+ 0086c3bc bytes f8ffff97
- 00869bd8 ["INT_ADD", "register:40f0:8", ["const:869bd8:8", "const:4:8"]]
- 00869bd8 ["CALL", null, ["local:b0:8"]]
+ 0086c3c8 ["INT_ADD", "register:40f0:8", ["const:86c3c8:8", "const:4:8"]]
+ 0086c3c8 ["CALL", null, ["local:b0:8"]]
- 00869bd8 bytes f5ffff97
+ 0086c3c8 bytes f5ffff97
~~~


<a id="compare-fd735ed231a68cf511e0c7e97a819666"></a>

### [`00869bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bf0.md) → [`0086c3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c3e0.md) FUN_0086c3e0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008683d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008683d4.md) [`00869bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bf0.md) · 呼出先 2件 [`00869bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bf0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0086abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086a/0086abc4.md) [`0086c3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c3e0.md) · 呼出先 2件 [`0086c3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c3e0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00869c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bf0.md#insn-00869c10) · [`00869c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869bf0.md#insn-00869c1c)
- 新版 [`0086c400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c3e0.md#insn-0086c400) · [`0086c40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c3e0.md#insn-0086c40c)

~~~diff
- 00869c10 ["INT_ADD", "register:40f0:8", ["const:869c10:8", "const:4:8"]]
- 00869c10 ["CALL", null, ["local:b0:8"]]
+ 0086c400 ["INT_ADD", "register:40f0:8", ["const:86c400:8", "const:4:8"]]
+ 0086c400 ["CALL", null, ["local:b0:8"]]
- 00869c10 bytes f8ffff97
+ 0086c400 bytes f8ffff97
- 00869c1c ["INT_ADD", "register:40f0:8", ["const:869c1c:8", "const:4:8"]]
- 00869c1c ["CALL", null, ["local:b0:8"]]
+ 0086c40c ["INT_ADD", "register:40f0:8", ["const:86c40c:8", "const:4:8"]]
+ 0086c40c ["CALL", null, ["local:b0:8"]]
- 00869c1c bytes f5ffff97
+ 0086c40c bytes f5ffff97
~~~


<a id="compare-f7ea2c9fe85eaf35998331860254958b"></a>

### [`00869c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869c34.md) → [`0086c424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c424.md) FUN_0086c424

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00869c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869c34.md#insn-00869c80) · [`00869c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869c34.md#insn-00869c94) · [`00869c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869c34.md#insn-00869c9c)
- 新版 [`0086c470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c424.md#insn-0086c470) · [`0086c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c424.md#insn-0086c484) · [`0086c48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c424.md#insn-0086c48c)

~~~diff
- 00869c80 ["INT_ADD", "register:40f0:8", ["const:869c80:8", "const:4:8"]]
- 00869c80 ["CALL", null, ["callee:00c58950:8"]]
+ 0086c470 ["INT_ADD", "register:40f0:8", ["const:86c470:8", "const:4:8"]]
+ 0086c470 ["CALL", null, ["callee:00c58950:8"]]
- 00869c80 bytes e8ac0f94
+ 0086c470 bytes 38b10f94
- 00869c94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00869c94 ["INT_ADD", "register:40f0:8", ["const:869c94:8", "const:4:8"]]
- 00869c94 ["CALLIND", null, ["register:0:8"]]
+ 0086c484 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0086c484 ["INT_ADD", "register:40f0:8", ["const:86c484:8", "const:4:8"]]
+ 0086c484 ["CALLIND", null, ["register:0:8"]]
- 00869c94 bytes 00013fd6
+ 0086c484 bytes 00013fd6
- 00869c9c ["INT_ADD", "register:40f0:8", ["const:869c9c:8", "const:4:8"]]
- 00869c9c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0086c48c ["INT_ADD", "register:40f0:8", ["const:86c48c:8", "const:4:8"]]
+ 0086c48c ["CALL", null, ["callee:00c5cad0:8"]]
- 00869c9c bytes 45bd0f94
+ 0086c48c bytes 91c10f94
~~~


<a id="compare-a01af5595354b0895b09fe61f71c3613"></a>

### [`00869f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md) → [`0086c77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md) FUN_0086c77c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00869d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869d64.md) [`00869f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md) [`008e30ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e30ac.md) [`008e58c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58c8.md) · 呼出先 2件 [`00869f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0086c554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c554.md) [`0086c77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md) [`008e5888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5888.md) [`008e80a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80a4.md) · 呼出先 2件 [`0086c77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00869fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md#insn-00869fac) · [`00869fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869f8c.md#insn-00869fb8)
- 新版 [`0086c79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md#insn-0086c79c) · [`0086c7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c77c.md#insn-0086c7a8)

~~~diff
- 00869fac ["INT_ADD", "register:40f0:8", ["const:869fac:8", "const:4:8"]]
- 00869fac ["CALL", null, ["local:b0:8"]]
+ 0086c79c ["INT_ADD", "register:40f0:8", ["const:86c79c:8", "const:4:8"]]
+ 0086c79c ["CALL", null, ["local:b0:8"]]
- 00869fac bytes f8ffff97
+ 0086c79c bytes f8ffff97
- 00869fb8 ["INT_ADD", "register:40f0:8", ["const:869fb8:8", "const:4:8"]]
- 00869fb8 ["CALL", null, ["local:b0:8"]]
+ 0086c7a8 ["INT_ADD", "register:40f0:8", ["const:86c7a8:8", "const:4:8"]]
+ 0086c7a8 ["CALL", null, ["local:b0:8"]]
- 00869fb8 bytes f5ffff97
+ 0086c7a8 bytes f5ffff97
~~~


<a id="compare-766df2c7aaba503f2d66f509392759b8"></a>

### [`0086a318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md) → [`0086cb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md) FUN_0086cb08

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00869fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869fd0.md) [`0086a318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md) [`008f6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6718.md) · 呼出先 3件 [`0086a318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md) [`0086a364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a364.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0086c7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086c7c0.md) [`0086cb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md) [`008f8ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f8/008f8ef0.md) · 呼出先 3件 [`0086cb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md) [`0086cb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb54.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086a338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md#insn-0086a338) · [`0086a344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md#insn-0086a344) · [`0086a34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a318.md#insn-0086a34c)
- 新版 [`0086cb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md#insn-0086cb28) · [`0086cb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md#insn-0086cb34) · [`0086cb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cb08.md#insn-0086cb3c)

~~~diff
- 0086a338 ["INT_ADD", "register:40f0:8", ["const:86a338:8", "const:4:8"]]
- 0086a338 ["CALL", null, ["local:b0:8"]]
+ 0086cb28 ["INT_ADD", "register:40f0:8", ["const:86cb28:8", "const:4:8"]]
+ 0086cb28 ["CALL", null, ["local:b0:8"]]
- 0086a338 bytes f8ffff97
+ 0086cb28 bytes f8ffff97
- 0086a344 ["INT_ADD", "register:40f0:8", ["const:86a344:8", "const:4:8"]]
- 0086a344 ["CALL", null, ["local:b0:8"]]
+ 0086cb34 ["INT_ADD", "register:40f0:8", ["const:86cb34:8", "const:4:8"]]
+ 0086cb34 ["CALL", null, ["local:b0:8"]]
- 0086a344 bytes f5ffff97
+ 0086cb34 bytes f5ffff97
- 0086a34c ["INT_ADD", "register:40f0:8", ["const:86a34c:8", "const:4:8"]]
- 0086a34c ["CALL", null, ["callee:0086cb54:8"]]
+ 0086cb3c ["INT_ADD", "register:40f0:8", ["const:86cb3c:8", "const:4:8"]]
+ 0086cb3c ["CALL", null, ["callee:0086cb54:8"]]
- 0086a34c bytes 06000094
+ 0086cb3c bytes 06000094
~~~


<a id="compare-a7a1590136b9855170c828d4646d63cc"></a>

### [`0086a7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md) → [`0086cfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md) FUN_0086cfc0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086a7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md) · 呼出先 2件 [`0086a7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086cfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md) · 呼出先 2件 [`0086cfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086a7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md#insn-0086a7ec) · [`0086a7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md#insn-0086a7f8) · [`0086a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a7d0.md#insn-0086a808)
- 新版 [`0086cfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md#insn-0086cfdc) · [`0086cfe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md#insn-0086cfe8) · [`0086cff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cfc0.md#insn-0086cff8)

~~~diff
- 0086a7ec ["INT_ADD", "register:40f0:8", ["const:86a7ec:8", "const:4:8"]]
- 0086a7ec ["CALL", null, ["local:b0:8"]]
+ 0086cfdc ["INT_ADD", "register:40f0:8", ["const:86cfdc:8", "const:4:8"]]
+ 0086cfdc ["CALL", null, ["local:b0:8"]]
- 0086a7ec bytes f9ffff97
+ 0086cfdc bytes f9ffff97
- 0086a7f8 ["INT_ADD", "register:40f0:8", ["const:86a7f8:8", "const:4:8"]]
- 0086a7f8 ["CALL", null, ["local:b0:8"]]
+ 0086cfe8 ["INT_ADD", "register:40f0:8", ["const:86cfe8:8", "const:4:8"]]
+ 0086cfe8 ["CALL", null, ["local:b0:8"]]
- 0086a7f8 bytes f6ffff97
+ 0086cfe8 bytes f6ffff97
- 0086a808 ["INT_ADD", "register:40f0:8", ["const:86a808:8", "const:4:8"]]
- 0086a808 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086cff8 ["INT_ADD", "register:40f0:8", ["const:86cff8:8", "const:4:8"]]
+ 0086cff8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086a808 bytes 76ba0f94
+ 0086cff8 bytes c2be0f94
~~~


<a id="compare-447e223b188f0baf40a153fa3a515051"></a>

### [`0086b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md) → [`0086d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md) FUN_0086d9b0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md) [`00a309dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a309dc.md) · 呼出先 2件 [`0086b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md) [`00a33b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a33b88.md) · 呼出先 2件 [`0086d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md#insn-0086b1dc) · [`0086b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md#insn-0086b1e8) · [`0086b1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b1c0.md#insn-0086b1f8)
- 新版 [`0086d9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md#insn-0086d9cc) · [`0086d9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md#insn-0086d9d8) · [`0086d9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d9b0.md#insn-0086d9e8)

~~~diff
- 0086b1dc ["INT_ADD", "register:40f0:8", ["const:86b1dc:8", "const:4:8"]]
- 0086b1dc ["CALL", null, ["local:b0:8"]]
+ 0086d9cc ["INT_ADD", "register:40f0:8", ["const:86d9cc:8", "const:4:8"]]
+ 0086d9cc ["CALL", null, ["local:b0:8"]]
- 0086b1dc bytes f9ffff97
+ 0086d9cc bytes f9ffff97
- 0086b1e8 ["INT_ADD", "register:40f0:8", ["const:86b1e8:8", "const:4:8"]]
- 0086b1e8 ["CALL", null, ["local:b0:8"]]
+ 0086d9d8 ["INT_ADD", "register:40f0:8", ["const:86d9d8:8", "const:4:8"]]
+ 0086d9d8 ["CALL", null, ["local:b0:8"]]
- 0086b1e8 bytes f6ffff97
+ 0086d9d8 bytes f6ffff97
- 0086b1f8 ["INT_ADD", "register:40f0:8", ["const:86b1f8:8", "const:4:8"]]
- 0086b1f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086d9e8 ["INT_ADD", "register:40f0:8", ["const:86d9e8:8", "const:4:8"]]
+ 0086d9e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b1f8 bytes fab70f94
+ 0086d9e8 bytes 46bc0f94
~~~


<a id="compare-599a3a0bbdae5432f0ecabd0c3f6a982"></a>

### [`0086b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md) → [`0086da00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md) FUN_0086da00

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md) [`00a64234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a64/00a64234.md) · 呼出先 3件 [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`0086b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086da00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md) [`00a67680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a67/00a67680.md) · 呼出先 3件 [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) [`0086da00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md#insn-0086b230) · [`0086b23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md#insn-0086b23c) · [`0086b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b210.md#insn-0086b248)
- 新版 [`0086da20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md#insn-0086da20) · [`0086da2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md#insn-0086da2c) · [`0086da38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086da00.md#insn-0086da38)

~~~diff
- 0086b230 ["INT_ADD", "register:40f0:8", ["const:86b230:8", "const:4:8"]]
- 0086b230 ["CALL", null, ["local:b0:8"]]
+ 0086da20 ["INT_ADD", "register:40f0:8", ["const:86da20:8", "const:4:8"]]
+ 0086da20 ["CALL", null, ["local:b0:8"]]
- 0086b230 bytes f8ffff97
+ 0086da20 bytes f8ffff97
- 0086b23c ["INT_ADD", "register:40f0:8", ["const:86b23c:8", "const:4:8"]]
- 0086b23c ["CALL", null, ["local:b0:8"]]
+ 0086da2c ["INT_ADD", "register:40f0:8", ["const:86da2c:8", "const:4:8"]]
+ 0086da2c ["CALL", null, ["local:b0:8"]]
- 0086b23c bytes f5ffff97
+ 0086da2c bytes f5ffff97
- 0086b248 ["INT_ADD", "register:40f0:8", ["const:86b248:8", "const:4:8"]]
- 0086b248 ["CALL", null, ["callee:005c3e0c:8"]]
+ 0086da38 ["INT_ADD", "register:40f0:8", ["const:86da38:8", "const:4:8"]]
+ 0086da38 ["CALL", null, ["callee:005c3e0c:8"]]
- 0086b248 bytes 665af597
+ 0086da38 bytes f558f597
~~~


<a id="compare-37550116cf818dafb48d77cb31b42a89"></a>

### [`0086b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md) → [`0086dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md) FUN_0086dcc0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00849c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849c7c.md) [`0086b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md) [`008fd958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md) [`008fe3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe3bc.md) · 呼出先 2件 [`0086b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084c3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c3c4.md) [`0086dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md) [`00900120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md) [`00900b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900b84.md) · 呼出先 2件 [`0086dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md#insn-0086b4f0) · [`0086b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md#insn-0086b4fc)
- 新版 [`0086dce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md#insn-0086dce0) · [`0086dcec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md#insn-0086dcec)

~~~diff
- 0086b4f0 ["INT_ADD", "register:40f0:8", ["const:86b4f0:8", "const:4:8"]]
- 0086b4f0 ["CALL", null, ["local:b0:8"]]
+ 0086dce0 ["INT_ADD", "register:40f0:8", ["const:86dce0:8", "const:4:8"]]
+ 0086dce0 ["CALL", null, ["local:b0:8"]]
- 0086b4f0 bytes f8ffff97
+ 0086dce0 bytes f8ffff97
- 0086b4fc ["INT_ADD", "register:40f0:8", ["const:86b4fc:8", "const:4:8"]]
- 0086b4fc ["CALL", null, ["local:b0:8"]]
+ 0086dcec ["INT_ADD", "register:40f0:8", ["const:86dcec:8", "const:4:8"]]
+ 0086dcec ["CALL", null, ["local:b0:8"]]
- 0086b4fc bytes f5ffff97
+ 0086dcec bytes f5ffff97
~~~


<a id="compare-7ae495f386e0864b057a84ed1f1a27b7"></a>

### [`0086b514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md) → [`0086dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md) FUN_0086dd04

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00849cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md) [`0086b514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md) [`00a3be78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3be78.md) [`00a3cc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3c/00a3cc34.md) · 呼出先 2件 [`0086b514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084c43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c43c.md) [`0086dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md) [`00a3f020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3f/00a3f020.md) [`00a3fddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3f/00a3fddc.md) · 呼出先 2件 [`0086dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md#insn-0086b534) · [`0086b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md#insn-0086b540)
- 新版 [`0086dd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md#insn-0086dd24) · [`0086dd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dd04.md#insn-0086dd30)

~~~diff
- 0086b534 ["INT_ADD", "register:40f0:8", ["const:86b534:8", "const:4:8"]]
- 0086b534 ["CALL", null, ["local:b0:8"]]
+ 0086dd24 ["INT_ADD", "register:40f0:8", ["const:86dd24:8", "const:4:8"]]
+ 0086dd24 ["CALL", null, ["local:b0:8"]]
- 0086b534 bytes f8ffff97
+ 0086dd24 bytes f8ffff97
- 0086b540 ["INT_ADD", "register:40f0:8", ["const:86b540:8", "const:4:8"]]
- 0086b540 ["CALL", null, ["local:b0:8"]]
+ 0086dd30 ["INT_ADD", "register:40f0:8", ["const:86dd30:8", "const:4:8"]]
+ 0086dd30 ["CALL", null, ["local:b0:8"]]
- 0086b540 bytes f5ffff97
+ 0086dd30 bytes f5ffff97
~~~


<a id="compare-00858aa5b165f5fc6263abee04527b47"></a>

### [`0086b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md) → [`0086ddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md) FUN_0086ddd4

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00849e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849e58.md) [`0086b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md) [`00929680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md) · 呼出先 2件 [`0086b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084c5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084c5a0.md) [`0086ddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md) [`0092bfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092bfb0.md) · 呼出先 2件 [`0086ddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md#insn-0086b600) · [`0086b60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md#insn-0086b60c) · [`0086b61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b5e4.md#insn-0086b61c)
- 新版 [`0086ddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md#insn-0086ddf0) · [`0086ddfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md#insn-0086ddfc) · [`0086de0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086ddd4.md#insn-0086de0c)

~~~diff
- 0086b600 ["INT_ADD", "register:40f0:8", ["const:86b600:8", "const:4:8"]]
- 0086b600 ["CALL", null, ["local:b0:8"]]
+ 0086ddf0 ["INT_ADD", "register:40f0:8", ["const:86ddf0:8", "const:4:8"]]
+ 0086ddf0 ["CALL", null, ["local:b0:8"]]
- 0086b600 bytes f9ffff97
+ 0086ddf0 bytes f9ffff97
- 0086b60c ["INT_ADD", "register:40f0:8", ["const:86b60c:8", "const:4:8"]]
- 0086b60c ["CALL", null, ["local:b0:8"]]
+ 0086ddfc ["INT_ADD", "register:40f0:8", ["const:86ddfc:8", "const:4:8"]]
+ 0086ddfc ["CALL", null, ["local:b0:8"]]
- 0086b60c bytes f6ffff97
+ 0086ddfc bytes f6ffff97
- 0086b61c ["INT_ADD", "register:40f0:8", ["const:86b61c:8", "const:4:8"]]
- 0086b61c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086de0c ["INT_ADD", "register:40f0:8", ["const:86de0c:8", "const:4:8"]]
+ 0086de0c ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b61c bytes f1b60f94
+ 0086de0c bytes 3dbb0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad19d6adce4c2a3e16a0e44ea36cff8e"></a>

### [`0086b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md) → [`0086df48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md) FUN_0086df48

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a460.md) [`0086b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md) [`00b08cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b08cdc.md) · 呼出先 2件 [`0086b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084cba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cba8.md) [`0086df48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md) [`00b0c5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b0c/00b0c5f8.md) · 呼出先 2件 [`0086df48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md#insn-0086b774) · [`0086b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md#insn-0086b780) · [`0086b79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b758.md#insn-0086b79c)
- 新版 [`0086df64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md#insn-0086df64) · [`0086df70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md#insn-0086df70) · [`0086df8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086df48.md#insn-0086df8c)

~~~diff
- 0086b774 ["INT_ADD", "register:40f0:8", ["const:86b774:8", "const:4:8"]]
- 0086b774 ["CALL", null, ["local:b0:8"]]
+ 0086df64 ["INT_ADD", "register:40f0:8", ["const:86df64:8", "const:4:8"]]
+ 0086df64 ["CALL", null, ["local:b0:8"]]
- 0086b774 bytes f9ffff97
+ 0086df64 bytes f9ffff97
- 0086b780 ["INT_ADD", "register:40f0:8", ["const:86b780:8", "const:4:8"]]
- 0086b780 ["CALL", null, ["local:b0:8"]]
+ 0086df70 ["INT_ADD", "register:40f0:8", ["const:86df70:8", "const:4:8"]]
+ 0086df70 ["CALL", null, ["local:b0:8"]]
- 0086b780 bytes f6ffff97
+ 0086df70 bytes f6ffff97
- 0086b79c ["INT_ADD", "register:40f0:8", ["const:86b79c:8", "const:4:8"]]
- 0086b79c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086df8c ["INT_ADD", "register:40f0:8", ["const:86df8c:8", "const:4:8"]]
+ 0086df8c ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b79c bytes 91b60f94
+ 0086df8c bytes ddba0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d357afb6e027d530aa03ee6e1a1f4065"></a>

### [`0086b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md) → [`0086e00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e00c.md) FUN_0086e00c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a55c.md) [`0086b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md) [`00982a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a34.md) · 呼出先 2件 [`0086b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084cca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cca4.md) [`0086e00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e00c.md) [`00985c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00985/00985c10.md) · 呼出先 2件 [`0086e00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e00c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md#insn-0086b83c) · [`0086b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md#insn-0086b848)
- 新版 [`0086e02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e00c.md#insn-0086e02c) · [`0086e038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e00c.md#insn-0086e038)

~~~diff
- 0086b83c ["INT_ADD", "register:40f0:8", ["const:86b83c:8", "const:4:8"]]
- 0086b83c ["CALL", null, ["local:b0:8"]]
+ 0086e02c ["INT_ADD", "register:40f0:8", ["const:86e02c:8", "const:4:8"]]
+ 0086e02c ["CALL", null, ["local:b0:8"]]
- 0086b83c bytes f8ffff97
+ 0086e02c bytes f8ffff97
- 0086b848 ["INT_ADD", "register:40f0:8", ["const:86b848:8", "const:4:8"]]
- 0086b848 ["CALL", null, ["local:b0:8"]]
+ 0086e038 ["INT_ADD", "register:40f0:8", ["const:86e038:8", "const:4:8"]]
+ 0086e038 ["CALL", null, ["local:b0:8"]]
- 0086b848 bytes f5ffff97
+ 0086e038 bytes f5ffff97
~~~


<a id="compare-f63279e7e569ad83248aa7076e24b845"></a>

### [`0086b860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b860.md) → [`0086e050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e050.md) FUN_0086e050

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a55c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084cca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cca4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b860.md#insn-0086b8b0) · [`0086b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b860.md#insn-0086b8c0) · [`0086b8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b860.md#insn-0086b8d4)
- 新版 [`0086e0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e050.md#insn-0086e0a0) · [`0086e0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e050.md#insn-0086e0b0) · [`0086e0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e050.md#insn-0086e0c4)

~~~diff
- 0086b8b0 ["INT_ADD", "register:40f0:8", ["const:86b8b0:8", "const:4:8"]]
- 0086b8b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e0a0 ["INT_ADD", "register:40f0:8", ["const:86e0a0:8", "const:4:8"]]
+ 0086e0a0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b8b0 bytes 4cb60f94
+ 0086e0a0 bytes 98ba0f94
- 0086b8c0 ["INT_ADD", "register:40f0:8", ["const:86b8c0:8", "const:4:8"]]
- 0086b8c0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e0b0 ["INT_ADD", "register:40f0:8", ["const:86e0b0:8", "const:4:8"]]
+ 0086e0b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b8c0 bytes 48b60f94
+ 0086e0b0 bytes 94ba0f94
- 0086b8d4 ["INT_ADD", "register:40f0:8", ["const:86b8d4:8", "const:4:8"]]
- 0086b8d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e0c4 ["INT_ADD", "register:40f0:8", ["const:86e0c4:8", "const:4:8"]]
+ 0086e0c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b8d4 bytes 43b60f94
+ 0086e0c4 bytes 8fba0f94
~~~


<a id="compare-153a0b20a5d4f7a04027f52dcd656291"></a>

### [`0086b910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md) → [`0086e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e100.md) FUN_0086e100

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d01c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md#insn-0086b960) · [`0086b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md#insn-0086b970) · [`0086b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md#insn-0086b984)
- 新版 [`0086e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e100.md#insn-0086e150) · [`0086e160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e100.md#insn-0086e160) · [`0086e174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e100.md#insn-0086e174)

~~~diff
- 0086b960 ["INT_ADD", "register:40f0:8", ["const:86b960:8", "const:4:8"]]
- 0086b960 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e150 ["INT_ADD", "register:40f0:8", ["const:86e150:8", "const:4:8"]]
+ 0086e150 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b960 bytes 20b60f94
+ 0086e150 bytes 6cba0f94
- 0086b970 ["INT_ADD", "register:40f0:8", ["const:86b970:8", "const:4:8"]]
- 0086b970 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e160 ["INT_ADD", "register:40f0:8", ["const:86e160:8", "const:4:8"]]
+ 0086e160 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b970 bytes 1cb60f94
+ 0086e160 bytes 68ba0f94
- 0086b984 ["INT_ADD", "register:40f0:8", ["const:86b984:8", "const:4:8"]]
- 0086b984 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e174 ["INT_ADD", "register:40f0:8", ["const:86e174:8", "const:4:8"]]
+ 0086e174 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b984 bytes 17b60f94
+ 0086e174 bytes 63ba0f94
~~~


<a id="compare-3b9d7511ecc81bc9d40e3044839b9949"></a>

### [`0086b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md) → [`0086e1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md) FUN_0086e1b0

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a9d8.md) [`0086b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md) · 呼出先 2件 [`0086b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d120.md) [`0086e1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md) · 呼出先 2件 [`0086e1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086b9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md#insn-0086b9dc) · [`0086b9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md#insn-0086b9e8) · [`0086b9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b9c0.md#insn-0086b9f8)
- 新版 [`0086e1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md#insn-0086e1cc) · [`0086e1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md#insn-0086e1d8) · [`0086e1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e1b0.md#insn-0086e1e8)

~~~diff
- 0086b9dc ["INT_ADD", "register:40f0:8", ["const:86b9dc:8", "const:4:8"]]
- 0086b9dc ["CALL", null, ["local:b0:8"]]
+ 0086e1cc ["INT_ADD", "register:40f0:8", ["const:86e1cc:8", "const:4:8"]]
+ 0086e1cc ["CALL", null, ["local:b0:8"]]
- 0086b9dc bytes f9ffff97
+ 0086e1cc bytes f9ffff97
- 0086b9e8 ["INT_ADD", "register:40f0:8", ["const:86b9e8:8", "const:4:8"]]
- 0086b9e8 ["CALL", null, ["local:b0:8"]]
+ 0086e1d8 ["INT_ADD", "register:40f0:8", ["const:86e1d8:8", "const:4:8"]]
+ 0086e1d8 ["CALL", null, ["local:b0:8"]]
- 0086b9e8 bytes f6ffff97
+ 0086e1d8 bytes f6ffff97
- 0086b9f8 ["INT_ADD", "register:40f0:8", ["const:86b9f8:8", "const:4:8"]]
- 0086b9f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e1e8 ["INT_ADD", "register:40f0:8", ["const:86e1e8:8", "const:4:8"]]
+ 0086e1e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086b9f8 bytes fab50f94
+ 0086e1e8 bytes 46ba0f94
~~~


<a id="compare-4fa44a1cd18b02108f5567dd90972524"></a>

### [`0086ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md) → [`0086e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md) FUN_0086e200

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md) [`00a32390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32390.md) · 呼出先 3件 [`0086ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md) [`0086ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md) [`00a3553c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a35/00a3553c.md) · 呼出先 3件 [`0086e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md) [`0086e26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086ba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md#insn-0086ba2c) · [`0086ba38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md#insn-0086ba38) · [`0086ba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md#insn-0086ba44)
- 新版 [`0086e21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md#insn-0086e21c) · [`0086e228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md#insn-0086e228) · [`0086e234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md#insn-0086e234)

~~~diff
- 0086ba2c ["INT_ADD", "register:40f0:8", ["const:86ba2c:8", "const:4:8"]]
- 0086ba2c ["CALL", null, ["local:b0:8"]]
+ 0086e21c ["INT_ADD", "register:40f0:8", ["const:86e21c:8", "const:4:8"]]
+ 0086e21c ["CALL", null, ["local:b0:8"]]
- 0086ba2c bytes f9ffff97
+ 0086e21c bytes f9ffff97
- 0086ba38 ["INT_ADD", "register:40f0:8", ["const:86ba38:8", "const:4:8"]]
- 0086ba38 ["CALL", null, ["local:b0:8"]]
+ 0086e228 ["INT_ADD", "register:40f0:8", ["const:86e228:8", "const:4:8"]]
+ 0086e228 ["CALL", null, ["local:b0:8"]]
- 0086ba38 bytes f6ffff97
+ 0086e228 bytes f6ffff97
- 0086ba44 ["INT_ADD", "register:40f0:8", ["const:86ba44:8", "const:4:8"]]
- 0086ba44 ["CALL", null, ["callee:0086e26c:8"]]
+ 0086e234 ["INT_ADD", "register:40f0:8", ["const:86e234:8", "const:4:8"]]
+ 0086e234 ["CALL", null, ["callee:0086e26c:8"]]
- 0086ba44 bytes 0e000094
+ 0086e234 bytes 0e000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f355aee7361c9a388d49f1e09ffac13e"></a>

### [`0086ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md) → [`0086e26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md) FUN_0086e26c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0086ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba10.md) [`0086ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md) · 呼出先 2件 [`0086ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0086e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e200.md) [`0086e26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md) · 呼出先 2件 [`0086e26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086ba98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md#insn-0086ba98) · [`0086baa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md#insn-0086baa4) · [`0086bab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086ba7c.md#insn-0086bab4)
- 新版 [`0086e288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md#insn-0086e288) · [`0086e294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md#insn-0086e294) · [`0086e2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e26c.md#insn-0086e2a4)

~~~diff
- 0086ba98 ["INT_ADD", "register:40f0:8", ["const:86ba98:8", "const:4:8"]]
- 0086ba98 ["CALL", null, ["local:b0:8"]]
+ 0086e288 ["INT_ADD", "register:40f0:8", ["const:86e288:8", "const:4:8"]]
+ 0086e288 ["CALL", null, ["local:b0:8"]]
- 0086ba98 bytes f9ffff97
+ 0086e288 bytes f9ffff97
- 0086baa4 ["INT_ADD", "register:40f0:8", ["const:86baa4:8", "const:4:8"]]
- 0086baa4 ["CALL", null, ["local:b0:8"]]
+ 0086e294 ["INT_ADD", "register:40f0:8", ["const:86e294:8", "const:4:8"]]
+ 0086e294 ["CALL", null, ["local:b0:8"]]
- 0086baa4 bytes f6ffff97
+ 0086e294 bytes f6ffff97
- 0086bab4 ["INT_ADD", "register:40f0:8", ["const:86bab4:8", "const:4:8"]]
- 0086bab4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e2a4 ["INT_ADD", "register:40f0:8", ["const:86e2a4:8", "const:4:8"]]
+ 0086e2a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bab4 bytes cbb50f94
+ 0086e2a4 bytes 17ba0f94
~~~


<a id="compare-713cfd54e3737aa3c3307b5d1c00ce7a"></a>

### [`0086bacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bacc.md) → [`0086e2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e2bc.md) FUN_0086e2bc

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084aba4.md) [`0086bacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bacc.md) · 呼出先 2件 [`0086bacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bacc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d2ec.md) [`0086e2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e2bc.md) · 呼出先 2件 [`0086e2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e2bc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bacc.md#insn-0086baec) · [`0086baf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bacc.md#insn-0086baf8)
- 新版 [`0086e2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e2bc.md#insn-0086e2dc) · [`0086e2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e2bc.md#insn-0086e2e8)

~~~diff
- 0086baec ["INT_ADD", "register:40f0:8", ["const:86baec:8", "const:4:8"]]
- 0086baec ["CALL", null, ["local:b0:8"]]
+ 0086e2dc ["INT_ADD", "register:40f0:8", ["const:86e2dc:8", "const:4:8"]]
+ 0086e2dc ["CALL", null, ["local:b0:8"]]
- 0086baec bytes f8ffff97
+ 0086e2dc bytes f8ffff97
- 0086baf8 ["INT_ADD", "register:40f0:8", ["const:86baf8:8", "const:4:8"]]
- 0086baf8 ["CALL", null, ["local:b0:8"]]
+ 0086e2e8 ["INT_ADD", "register:40f0:8", ["const:86e2e8:8", "const:4:8"]]
+ 0086e2e8 ["CALL", null, ["local:b0:8"]]
- 0086baf8 bytes f5ffff97
+ 0086e2e8 bytes f5ffff97
~~~


<a id="compare-32024650a2ff8d092f4c5f4596ba334e"></a>

### [`0086bbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md) → [`0086e3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md) FUN_0086e3e4

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac40.md) [`0086bbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md) [`009c46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md) [`009c9124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9124.md) · 呼出先 2件 [`0086bbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d388.md) [`0086e3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md) [`009c77f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md) [`009cc25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009cc/009cc25c.md) · 呼出先 2件 [`0086e3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md#insn-0086bc10) · [`0086bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md#insn-0086bc1c) · [`0086bc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bbf4.md#insn-0086bc2c)
- 新版 [`0086e400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md#insn-0086e400) · [`0086e40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md#insn-0086e40c) · [`0086e41c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e3e4.md#insn-0086e41c)

~~~diff
- 0086bc10 ["INT_ADD", "register:40f0:8", ["const:86bc10:8", "const:4:8"]]
- 0086bc10 ["CALL", null, ["local:b0:8"]]
+ 0086e400 ["INT_ADD", "register:40f0:8", ["const:86e400:8", "const:4:8"]]
+ 0086e400 ["CALL", null, ["local:b0:8"]]
- 0086bc10 bytes f9ffff97
+ 0086e400 bytes f9ffff97
- 0086bc1c ["INT_ADD", "register:40f0:8", ["const:86bc1c:8", "const:4:8"]]
- 0086bc1c ["CALL", null, ["local:b0:8"]]
+ 0086e40c ["INT_ADD", "register:40f0:8", ["const:86e40c:8", "const:4:8"]]
+ 0086e40c ["CALL", null, ["local:b0:8"]]
- 0086bc1c bytes f6ffff97
+ 0086e40c bytes f6ffff97
- 0086bc2c ["INT_ADD", "register:40f0:8", ["const:86bc2c:8", "const:4:8"]]
- 0086bc2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e41c ["INT_ADD", "register:40f0:8", ["const:86e41c:8", "const:4:8"]]
+ 0086e41c ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bc2c bytes 6db50f94
+ 0086e41c bytes b9b90f94
~~~


<a id="compare-b420f4c21fb28588f7a1977498d30d15"></a>

### [`0086bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc44.md) → [`0086e434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e434.md) FUN_0086e434

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac40.md) [`0086bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc44.md) [`009c4744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c4744.md) · 呼出先 2件 [`0086bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc44.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d388.md) [`0086e434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e434.md) [`009c787c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c787c.md) · 呼出先 2件 [`0086e434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e434.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc44.md#insn-0086bc64) · [`0086bc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc44.md#insn-0086bc70)
- 新版 [`0086e454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e434.md#insn-0086e454) · [`0086e460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e434.md#insn-0086e460)

~~~diff
- 0086bc64 ["INT_ADD", "register:40f0:8", ["const:86bc64:8", "const:4:8"]]
- 0086bc64 ["CALL", null, ["local:b0:8"]]
+ 0086e454 ["INT_ADD", "register:40f0:8", ["const:86e454:8", "const:4:8"]]
+ 0086e454 ["CALL", null, ["local:b0:8"]]
- 0086bc64 bytes f8ffff97
+ 0086e454 bytes f8ffff97
- 0086bc70 ["INT_ADD", "register:40f0:8", ["const:86bc70:8", "const:4:8"]]
- 0086bc70 ["CALL", null, ["local:b0:8"]]
+ 0086e460 ["INT_ADD", "register:40f0:8", ["const:86e460:8", "const:4:8"]]
+ 0086e460 ["CALL", null, ["local:b0:8"]]
- 0086bc70 bytes f5ffff97
+ 0086e460 bytes f5ffff97
~~~


<a id="compare-fdb53d1f54d097b070fc358eb8466c2a"></a>

### [`0086bc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md) → [`0086e478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md) FUN_0086e478

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084acb4.md) [`0086bc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md) [`0093801c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/0093801c.md) · 呼出先 3件 [`0086bc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md) [`0086bcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bcd4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d3fc.md) [`0086e478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md) [`0093bcdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093bcdc.md) · 呼出先 3件 [`0086e478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md) [`0086e4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e4c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md#insn-0086bca8) · [`0086bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md#insn-0086bcb4) · [`0086bcbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md#insn-0086bcbc)
- 新版 [`0086e498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md#insn-0086e498) · [`0086e4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md#insn-0086e4a4) · [`0086e4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md#insn-0086e4ac)

~~~diff
- 0086bca8 ["INT_ADD", "register:40f0:8", ["const:86bca8:8", "const:4:8"]]
- 0086bca8 ["CALL", null, ["local:b0:8"]]
+ 0086e498 ["INT_ADD", "register:40f0:8", ["const:86e498:8", "const:4:8"]]
+ 0086e498 ["CALL", null, ["local:b0:8"]]
- 0086bca8 bytes f8ffff97
+ 0086e498 bytes f8ffff97
- 0086bcb4 ["INT_ADD", "register:40f0:8", ["const:86bcb4:8", "const:4:8"]]
- 0086bcb4 ["CALL", null, ["local:b0:8"]]
+ 0086e4a4 ["INT_ADD", "register:40f0:8", ["const:86e4a4:8", "const:4:8"]]
+ 0086e4a4 ["CALL", null, ["local:b0:8"]]
- 0086bcb4 bytes f5ffff97
+ 0086e4a4 bytes f5ffff97
- 0086bcbc ["INT_ADD", "register:40f0:8", ["const:86bcbc:8", "const:4:8"]]
- 0086bcbc ["CALL", null, ["callee:0086e4c4:8"]]
+ 0086e4ac ["INT_ADD", "register:40f0:8", ["const:86e4ac:8", "const:4:8"]]
+ 0086e4ac ["CALL", null, ["callee:0086e4c4:8"]]
- 0086bcbc bytes 06000094
+ 0086e4ac bytes 06000094
~~~


<a id="compare-1fdf123c3fc9f2c9adc6f5d1812d7fbc"></a>

### [`0086bcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bcd4.md) → [`0086e4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e4c4.md) FUN_0086e4c4

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0086bc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bc88.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0086e478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e478.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bcd4.md#insn-0086bd08) · [`0086bd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bcd4.md#insn-0086bd28) · [`0086bd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bcd4.md#insn-0086bd38)
- 新版 [`0086e4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e4c4.md#insn-0086e4f8) · [`0086e518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e4c4.md#insn-0086e518) · [`0086e528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e4c4.md#insn-0086e528)

~~~diff
- 0086bd08 ["INT_ADD", "register:40f0:8", ["const:86bd08:8", "const:4:8"]]
- 0086bd08 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e4f8 ["INT_ADD", "register:40f0:8", ["const:86e4f8:8", "const:4:8"]]
+ 0086e4f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bd08 bytes 36b50f94
+ 0086e4f8 bytes 82b90f94
- 0086bd28 ["INT_ADD", "register:40f0:8", ["const:86bd28:8", "const:4:8"]]
- 0086bd28 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e518 ["INT_ADD", "register:40f0:8", ["const:86e518:8", "const:4:8"]]
+ 0086e518 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bd28 bytes 2eb50f94
+ 0086e518 bytes 7ab90f94
- 0086bd38 ["INT_ADD", "register:40f0:8", ["const:86bd38:8", "const:4:8"]]
- 0086bd38 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e528 ["INT_ADD", "register:40f0:8", ["const:86e528:8", "const:4:8"]]
+ 0086e528 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bd38 bytes 2ab50f94
+ 0086e528 bytes 76b90f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9769866f87a8811a01b278f3f0dc78f"></a>

### [`0086bd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md) → [`0086e554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md) FUN_0086e554

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084acf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084acf4.md) [`0086bd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md) [`0093a41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093a/0093a41c.md) · 呼出先 2件 [`0086bd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d43c.md) [`0086e554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md) [`0093e0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093e/0093e0dc.md) · 呼出先 2件 [`0086e554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md#insn-0086bd84) · [`0086bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md#insn-0086bd90) · [`0086bdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bd64.md#insn-0086bdc8)
- 新版 [`0086e574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md#insn-0086e574) · [`0086e580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md#insn-0086e580) · [`0086e5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e554.md#insn-0086e5b8)

~~~diff
- 0086bd84 ["INT_ADD", "register:40f0:8", ["const:86bd84:8", "const:4:8"]]
- 0086bd84 ["CALL", null, ["local:b0:8"]]
+ 0086e574 ["INT_ADD", "register:40f0:8", ["const:86e574:8", "const:4:8"]]
+ 0086e574 ["CALL", null, ["local:b0:8"]]
- 0086bd84 bytes f8ffff97
+ 0086e574 bytes f8ffff97
- 0086bd90 ["INT_ADD", "register:40f0:8", ["const:86bd90:8", "const:4:8"]]
- 0086bd90 ["CALL", null, ["local:b0:8"]]
+ 0086e580 ["INT_ADD", "register:40f0:8", ["const:86e580:8", "const:4:8"]]
+ 0086e580 ["CALL", null, ["local:b0:8"]]
- 0086bd90 bytes f5ffff97
+ 0086e580 bytes f5ffff97
- 0086bdc8 ["INT_ADD", "register:40f0:8", ["const:86bdc8:8", "const:4:8"]]
- 0086bdc8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e5b8 ["INT_ADD", "register:40f0:8", ["const:86e5b8:8", "const:4:8"]]
+ 0086e5b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bdc8 bytes 06b50f94
+ 0086e5b8 bytes 52b90f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4eb30161c5ab02f89b152012ff30f197"></a>

### [`0086be04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be04.md) → [`0086e5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e5f4.md) FUN_0086e5f4

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086be04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be04.md) [`00abb204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb204.md) · 呼出先 2件 [`0086be04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be04.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086e5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e5f4.md) [`00abe540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abe540.md) · 呼出先 2件 [`0086e5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e5f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086be24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be04.md#insn-0086be24) · [`0086be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be04.md#insn-0086be30)
- 新版 [`0086e614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e5f4.md#insn-0086e614) · [`0086e620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e5f4.md#insn-0086e620)

~~~diff
- 0086be24 ["INT_ADD", "register:40f0:8", ["const:86be24:8", "const:4:8"]]
- 0086be24 ["CALL", null, ["local:b0:8"]]
+ 0086e614 ["INT_ADD", "register:40f0:8", ["const:86e614:8", "const:4:8"]]
+ 0086e614 ["CALL", null, ["local:b0:8"]]
- 0086be24 bytes f8ffff97
+ 0086e614 bytes f8ffff97
- 0086be30 ["INT_ADD", "register:40f0:8", ["const:86be30:8", "const:4:8"]]
- 0086be30 ["CALL", null, ["local:b0:8"]]
+ 0086e620 ["INT_ADD", "register:40f0:8", ["const:86e620:8", "const:4:8"]]
+ 0086e620 ["CALL", null, ["local:b0:8"]]
- 0086be30 bytes f5ffff97
+ 0086e620 bytes f5ffff97
~~~


<a id="compare-90f5b2409d83d6b2dbf0f632a9bfb57a"></a>

### [`0086bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md) → [`0086e694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md) FUN_0086e694

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0086be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be48.md) [`0086bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md) [`009e1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md) [`009e9c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md) · 呼出先 3件 [`0086bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md) [`0086bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0086e638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e638.md) [`0086e694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md) [`009e4270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e4270.md) [`009ecd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ec/009ecd80.md) · 呼出先 3件 [`0086e694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md) [`0086e70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e70c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md#insn-0086bec0) · [`0086becc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md#insn-0086becc) · [`0086bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md#insn-0086bedc)
- 新版 [`0086e6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md#insn-0086e6b0) · [`0086e6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md#insn-0086e6bc) · [`0086e6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md#insn-0086e6cc)

~~~diff
- 0086bec0 ["INT_ADD", "register:40f0:8", ["const:86bec0:8", "const:4:8"]]
- 0086bec0 ["CALL", null, ["local:b0:8"]]
+ 0086e6b0 ["INT_ADD", "register:40f0:8", ["const:86e6b0:8", "const:4:8"]]
+ 0086e6b0 ["CALL", null, ["local:b0:8"]]
- 0086bec0 bytes f9ffff97
+ 0086e6b0 bytes f9ffff97
- 0086becc ["INT_ADD", "register:40f0:8", ["const:86becc:8", "const:4:8"]]
- 0086becc ["CALL", null, ["local:b0:8"]]
+ 0086e6bc ["INT_ADD", "register:40f0:8", ["const:86e6bc:8", "const:4:8"]]
+ 0086e6bc ["CALL", null, ["local:b0:8"]]
- 0086becc bytes f6ffff97
+ 0086e6bc bytes f6ffff97
- 0086bedc ["INT_ADD", "register:40f0:8", ["const:86bedc:8", "const:4:8"]]
- 0086bedc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e6cc ["INT_ADD", "register:40f0:8", ["const:86e6cc:8", "const:4:8"]]
+ 0086e6cc ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bedc bytes c1b40f94
+ 0086e6cc bytes 0db90f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da197f43898247ca856b58de3e69cb45"></a>

### [`0086bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md) → [`0086e70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e70c.md) FUN_0086e70c

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0086bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md) [`009e25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e25e0.md) [`009e36f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e36f4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0086e694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e694.md) [`009e56dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e56dc.md) [`009e67f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e67f0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086bfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md#insn-0086bfc0) · [`0086c00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md#insn-0086c00c) · [`0086c058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md#insn-0086c058)
- 新版 [`0086e7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e70c.md#insn-0086e7b0) · [`0086e7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e70c.md#insn-0086e7fc) · [`0086e848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e70c.md#insn-0086e848)

~~~diff
- 0086bfc0 ["INT_ADD", "register:40f0:8", ["const:86bfc0:8", "const:4:8"]]
- 0086bfc0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e7b0 ["INT_ADD", "register:40f0:8", ["const:86e7b0:8", "const:4:8"]]
+ 0086e7b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086bfc0 bytes 88b40f94
+ 0086e7b0 bytes d4b80f94
- 0086c00c ["INT_ADD", "register:40f0:8", ["const:86c00c:8", "const:4:8"]]
- 0086c00c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e7fc ["INT_ADD", "register:40f0:8", ["const:86e7fc:8", "const:4:8"]]
+ 0086e7fc ["CALL", null, ["callee:00c5cb00:8"]]
- 0086c00c bytes 75b40f94
+ 0086e7fc bytes c1b80f94
- 0086c058 ["INT_ADD", "register:40f0:8", ["const:86c058:8", "const:4:8"]]
- 0086c058 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e848 ["INT_ADD", "register:40f0:8", ["const:86e848:8", "const:4:8"]]
+ 0086e848 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086c058 bytes 62b40f94
+ 0086e848 bytes aeb80f94
~~~


<a id="compare-dacf7e83355735adcf1731c1b761554e"></a>

### [`0086c0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md) → [`0086e8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md) FUN_0086e8ac

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad6c.md) [`0086c0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md) [`009e16e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16e4.md) · 呼出先 2件 [`0086c0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d4b4.md) [`0086e8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md) [`009e47e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e4/009e47e0.md) · 呼出先 2件 [`0086e8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md#insn-0086c0dc) · [`0086c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md#insn-0086c0e8) · [`0086c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c0bc.md#insn-0086c120)
- 新版 [`0086e8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md#insn-0086e8cc) · [`0086e8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md#insn-0086e8d8) · [`0086e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086e8ac.md#insn-0086e910)

~~~diff
- 0086c0dc ["INT_ADD", "register:40f0:8", ["const:86c0dc:8", "const:4:8"]]
- 0086c0dc ["CALL", null, ["local:b0:8"]]
+ 0086e8cc ["INT_ADD", "register:40f0:8", ["const:86e8cc:8", "const:4:8"]]
+ 0086e8cc ["CALL", null, ["local:b0:8"]]
- 0086c0dc bytes f8ffff97
+ 0086e8cc bytes f8ffff97
- 0086c0e8 ["INT_ADD", "register:40f0:8", ["const:86c0e8:8", "const:4:8"]]
- 0086c0e8 ["CALL", null, ["local:b0:8"]]
+ 0086e8d8 ["INT_ADD", "register:40f0:8", ["const:86e8d8:8", "const:4:8"]]
+ 0086e8d8 ["CALL", null, ["local:b0:8"]]
- 0086c0e8 bytes f5ffff97
+ 0086e8d8 bytes f5ffff97
- 0086c120 ["INT_ADD", "register:40f0:8", ["const:86c120:8", "const:4:8"]]
- 0086c120 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086e910 ["INT_ADD", "register:40f0:8", ["const:86e910:8", "const:4:8"]]
+ 0086e910 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086c120 bytes 30b40f94
+ 0086e910 bytes 7cb80f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d75fbb1b5acb2eda9841c923469f8f75"></a>

### [`0086c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c260.md) → [`0086ea50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ea50.md) FUN_0086ea50

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008547fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/008547fc.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00856f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00856/00856f54.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c260.md#insn-0086c27c)
- 新版 [`0086ea6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ea50.md#insn-0086ea6c)

~~~diff
- 0086c27c ["INT_ADD", "register:40f0:8", ["const:86c27c:8", "const:4:8"]]
- 0086c27c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0086ea6c ["INT_ADD", "register:40f0:8", ["const:86ea6c:8", "const:4:8"]]
+ 0086ea6c ["CALL", null, ["callee:00c5cad0:8"]]
- 0086c27c bytes cdb30f94
+ 0086ea6c bytes 19b80f94
~~~


<a id="compare-a52f3526c894b09bc3711b08187ee6f6"></a>

### [`0086c4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c4e0.md) → [`0086ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ecd0.md) FUN_0086ecd0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008547fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/008547fc.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00856f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00856/00856f54.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c4e0.md#insn-0086c4fc)
- 新版 [`0086ecec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ecd0.md#insn-0086ecec)

~~~diff
- 0086c4fc ["INT_ADD", "register:40f0:8", ["const:86c4fc:8", "const:4:8"]]
- 0086c4fc ["CALL", null, ["callee:00c5cad0:8"]]
+ 0086ecec ["INT_ADD", "register:40f0:8", ["const:86ecec:8", "const:4:8"]]
+ 0086ecec ["CALL", null, ["callee:00c5cad0:8"]]
- 0086c4fc bytes 2db30f94
+ 0086ecec bytes 79b70f94
~~~


<a id="compare-a702ff2b95a7f9f5cd5687e5a3e9680a"></a>

### [`0086c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md) → [`0086ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md) FUN_0086ed30

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0086c510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c510.md) · 呼出先 7件 [`0048adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md) [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0086ed00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed00.md) · 呼出先 7件 [`0048cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048cff0.md) [`0049ac84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md#insn-0086c574) · [`0086c594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md#insn-0086c594) · [`0086c5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md#insn-0086c5a4)
- 新版 [`0086ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md#insn-0086ed64) · [`0086ed84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md#insn-0086ed84) · [`0086ed94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086ed30.md#insn-0086ed94)

~~~diff
- 0086c574 ["INT_ADD", "register:40f0:8", ["const:86c574:8", "const:4:8"]]
- 0086c574 ["CALL", null, ["callee:00c5d140:8"]]
+ 0086ed64 ["INT_ADD", "register:40f0:8", ["const:86ed64:8", "const:4:8"]]
+ 0086ed64 ["CALL", null, ["callee:00c5d140:8"]]
- 0086c574 bytes abb40f94
+ 0086ed64 bytes f7b80f94
- 0086c594 ["INT_ADD", "register:40f0:8", ["const:86c594:8", "const:4:8"]]
- 0086c594 ["CALL", null, ["callee:0048cff0:8"]]
+ 0086ed84 ["INT_ADD", "register:40f0:8", ["const:86ed84:8", "const:4:8"]]
+ 0086ed84 ["CALL", null, ["callee:0048cff0:8"]]
- 0086c594 bytes 0b7af097
+ 0086ed84 bytes 9b78f097
- 0086c5a4 ["INT_ADD", "register:40f0:8", ["const:86c5a4:8", "const:4:8"]]
- 0086c5a4 ["CALL", null, ["callee:00c58920:8"]]
+ 0086ed94 ["INT_ADD", "register:40f0:8", ["const:86ed94:8", "const:4:8"]]
+ 0086ed94 ["CALL", null, ["callee:00c58920:8"]]
- 0086c5a4 bytes 93a20f94
+ 0086ed94 bytes e3a60f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3677a4bd0bcd77a559bfd72cb3f90ab2"></a>

### [`0086c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c8d8.md) → [`0086f0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f0c8.md) FUN_0086f0c8

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00498bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0049ae1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae1c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c8d8.md#insn-0086c8ec)
- 新版 [`0086f0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f0c8.md#insn-0086f0dc)

~~~diff
- 0086c8ec ["INT_ADD", "register:40f0:8", ["const:86c8ec:8", "const:4:8"]]
- 0086c8ec ["CALL", null, ["callee:0049ae1c:8"]]
+ 0086f0dc ["INT_ADD", "register:40f0:8", ["const:86f0dc:8", "const:4:8"]]
+ 0086f0dc ["CALL", null, ["callee:0049ae1c:8"]]
- 0086c8ec bytes c0b0f097
+ 0086f0dc bytes 50aff097
~~~


<a id="compare-0a5432f29198b0220cb1f3b9a725d72f"></a>

### [`0086c914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c914.md) → [`0086f104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f104.md) FUN_0086f104

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00498540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498540.md) [`00498b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0049a770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a770.md) [`0049ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ada4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086c928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c914.md#insn-0086c928)
- 新版 [`0086f118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f104.md#insn-0086f118)

~~~diff
- 0086c928 ["INT_ADD", "register:40f0:8", ["const:86c928:8", "const:4:8"]]
- 0086c928 ["CALL", null, ["callee:0049a770:8"]]
+ 0086f118 ["INT_ADD", "register:40f0:8", ["const:86f118:8", "const:4:8"]]
+ 0086f118 ["CALL", null, ["callee:0049a770:8"]]
- 0086c928 bytes 06aff097
+ 0086f118 bytes 96adf097
~~~


<a id="compare-7de2ce4d74eed3366a6c33c8ce720dc7"></a>

### [`0086cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cd3c.md) → [`0086f52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f52c.md) FUN_0086f52c

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0085d4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085d/0085d4b8.md) [`0086d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0085fc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085f/0085fc54.md) [`0086fb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086cd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cd3c.md#insn-0086cd5c) · [`0086cd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cd3c.md#insn-0086cd6c) · [`0086cda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cd3c.md#insn-0086cda4)
- 新版 [`0086f54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f52c.md#insn-0086f54c) · [`0086f55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f52c.md#insn-0086f55c) · [`0086f594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f52c.md#insn-0086f594)

~~~diff
- 0086cd5c ["INT_ADD", "register:40f0:8", ["const:86cd5c:8", "const:4:8"]]
- 0086cd5c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086f54c ["INT_ADD", "register:40f0:8", ["const:86f54c:8", "const:4:8"]]
+ 0086f54c ["CALL", null, ["callee:00c5cb00:8"]]
- 0086cd5c bytes 21b10f94
+ 0086f54c bytes 6db50f94
- 0086cd6c ["INT_ADD", "register:40f0:8", ["const:86cd6c:8", "const:4:8"]]
- 0086cd6c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086f55c ["INT_ADD", "register:40f0:8", ["const:86f55c:8", "const:4:8"]]
+ 0086f55c ["CALL", null, ["callee:00c5cb00:8"]]
- 0086cd6c bytes 1db10f94
+ 0086f55c bytes 69b50f94
- 0086cda4 ["INT_ADD", "register:40f0:8", ["const:86cda4:8", "const:4:8"]]
- 0086cda4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086f594 ["INT_ADD", "register:40f0:8", ["const:86f594:8", "const:4:8"]]
+ 0086f594 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086cda4 bytes 0fb10f94
+ 0086f594 bytes 5bb50f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e32bdb0ab940613c098f779e4c4d4dc"></a>

### [`0086ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md) → [`0086f664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md) FUN_0086f664

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`0086ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`0086ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`0086f664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 2件 [`0086f664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086ce90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md#insn-0086ce90) · [`0086ce9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md#insn-0086ce9c) · [`0086cea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086ce74.md#insn-0086cea8)
- 新版 [`0086f680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md#insn-0086f680) · [`0086f68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md#insn-0086f68c) · [`0086f698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f664.md#insn-0086f698)

~~~diff
- 0086ce90 ["INT_ADD", "register:40f0:8", ["const:86ce90:8", "const:4:8"]]
- 0086ce90 ["CALL", null, ["local:b0:8"]]
+ 0086f680 ["INT_ADD", "register:40f0:8", ["const:86f680:8", "const:4:8"]]
+ 0086f680 ["CALL", null, ["local:b0:8"]]
- 0086ce90 bytes f9ffff97
+ 0086f680 bytes f9ffff97
- 0086ce9c ["INT_ADD", "register:40f0:8", ["const:86ce9c:8", "const:4:8"]]
- 0086ce9c ["CALL", null, ["local:b0:8"]]
+ 0086f68c ["INT_ADD", "register:40f0:8", ["const:86f68c:8", "const:4:8"]]
+ 0086f68c ["CALL", null, ["local:b0:8"]]
- 0086ce9c bytes f6ffff97
+ 0086f68c bytes f6ffff97
- 0086cea8 ["INT_ADD", "register:40f0:8", ["const:86cea8:8", "const:4:8"]]
- 0086cea8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086f698 ["INT_ADD", "register:40f0:8", ["const:86f698:8", "const:4:8"]]
+ 0086f698 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086cea8 bytes ceb00f94
+ 0086f698 bytes 1ab50f94
~~~


<a id="compare-da9878dbc2b4a1f812f5744ea530997e"></a>

### [`0086cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md) → [`0086f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md) FUN_0086f6b0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ac40.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`0086cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md) [`009c46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c46b8.md) · 呼出先 2件 [`0086cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d388.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`0086f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md) [`009c77f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c77f0.md) · 呼出先 2件 [`0086f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086cee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md#insn-0086cee0) · [`0086ceec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cec0.md#insn-0086ceec)
- 新版 [`0086f6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md#insn-0086f6d0) · [`0086f6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6b0.md#insn-0086f6dc)

~~~diff
- 0086cee0 ["INT_ADD", "register:40f0:8", ["const:86cee0:8", "const:4:8"]]
- 0086cee0 ["CALL", null, ["local:b0:8"]]
+ 0086f6d0 ["INT_ADD", "register:40f0:8", ["const:86f6d0:8", "const:4:8"]]
+ 0086f6d0 ["CALL", null, ["local:b0:8"]]
- 0086cee0 bytes f8ffff97
+ 0086f6d0 bytes f8ffff97
- 0086ceec ["INT_ADD", "register:40f0:8", ["const:86ceec:8", "const:4:8"]]
- 0086ceec ["CALL", null, ["local:b0:8"]]
+ 0086f6dc ["INT_ADD", "register:40f0:8", ["const:86f6dc:8", "const:4:8"]]
+ 0086f6dc ["CALL", null, ["local:b0:8"]]
- 0086ceec bytes f5ffff97
+ 0086f6dc bytes f5ffff97
~~~


<a id="compare-af0c7fc47045b76247ad962db5718db8"></a>

### [`0086cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md) → [`0086f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md) FUN_0086f6f4

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a974.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) [`0086cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md) · 呼出先 3件 [`0086cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md) [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d0bc.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) [`0086f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md) · 呼出先 3件 [`0086f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md) [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md#insn-0086cf20) · [`0086cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md#insn-0086cf2c) · [`0086cf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md#insn-0086cf44)
- 新版 [`0086f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md#insn-0086f710) · [`0086f71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md#insn-0086f71c) · [`0086f734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md#insn-0086f734)

~~~diff
- 0086cf20 ["INT_ADD", "register:40f0:8", ["const:86cf20:8", "const:4:8"]]
- 0086cf20 ["CALL", null, ["local:b0:8"]]
+ 0086f710 ["INT_ADD", "register:40f0:8", ["const:86f710:8", "const:4:8"]]
+ 0086f710 ["CALL", null, ["local:b0:8"]]
- 0086cf20 bytes f9ffff97
+ 0086f710 bytes f9ffff97
- 0086cf2c ["INT_ADD", "register:40f0:8", ["const:86cf2c:8", "const:4:8"]]
- 0086cf2c ["CALL", null, ["local:b0:8"]]
+ 0086f71c ["INT_ADD", "register:40f0:8", ["const:86f71c:8", "const:4:8"]]
+ 0086f71c ["CALL", null, ["local:b0:8"]]
- 0086cf2c bytes f6ffff97
+ 0086f71c bytes f6ffff97
- 0086cf44 ["INT_ADD", "register:40f0:8", ["const:86cf44:8", "const:4:8"]]
- 0086cf44 ["CALL", null, ["callee:0086f754:8"]]
+ 0086f734 ["INT_ADD", "register:40f0:8", ["const:86f734:8", "const:4:8"]]
+ 0086f734 ["CALL", null, ["callee:0086f754:8"]]
- 0086cf44 bytes 08000094
+ 0086f734 bytes 08000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e21f740803a974aa46d0c25fe0bdeaa3"></a>

### [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) → [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) FUN_0086f754

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0086cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf04.md) [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) [`00a6b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b588.md) [`00a6b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b948.md) · 呼出先 3件 [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) [`0086cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0086f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f6f4.md) [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) [`00a6e8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6e8f8.md) [`00a6ecb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ecb8.md) · 呼出先 3件 [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) [`0086f7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086cf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md#insn-0086cf80) · [`0086cf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md#insn-0086cf8c) · [`0086cfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md#insn-0086cfa0)
- 新版 [`0086f770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md#insn-0086f770) · [`0086f77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md#insn-0086f77c) · [`0086f790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md#insn-0086f790)

~~~diff
- 0086cf80 ["INT_ADD", "register:40f0:8", ["const:86cf80:8", "const:4:8"]]
- 0086cf80 ["CALL", null, ["local:b0:8"]]
+ 0086f770 ["INT_ADD", "register:40f0:8", ["const:86f770:8", "const:4:8"]]
+ 0086f770 ["CALL", null, ["local:b0:8"]]
- 0086cf80 bytes f9ffff97
+ 0086f770 bytes f9ffff97
- 0086cf8c ["INT_ADD", "register:40f0:8", ["const:86cf8c:8", "const:4:8"]]
- 0086cf8c ["CALL", null, ["local:b0:8"]]
+ 0086f77c ["INT_ADD", "register:40f0:8", ["const:86f77c:8", "const:4:8"]]
+ 0086f77c ["CALL", null, ["local:b0:8"]]
- 0086cf8c bytes f6ffff97
+ 0086f77c bytes f6ffff97
- 0086cfa0 ["INT_ADD", "register:40f0:8", ["const:86cfa0:8", "const:4:8"]]
- 0086cfa0 ["CALL", null, ["callee:0086f7b0:8"]]
+ 0086f790 ["INT_ADD", "register:40f0:8", ["const:86f790:8", "const:4:8"]]
+ 0086f790 ["CALL", null, ["callee:0086f7b0:8"]]
- 0086cfa0 bytes 08000094
+ 0086f790 bytes 08000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4c09fc375877dc4789a52c2b930715f"></a>

### [`0086cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md) → [`0086f7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md) FUN_0086f7b0

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) [`00a6d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d500.md) [`00a6d734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d734.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) [`00a70870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70870.md) [`00a70aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70aa4.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md#insn-0086cfe4) · [`0086cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md#insn-0086cff8) · [`0086d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md#insn-0086d000)
- 新版 [`0086f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md#insn-0086f7d4) · [`0086f7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md#insn-0086f7e8) · [`0086f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md#insn-0086f7f0)

~~~diff
- 0086cfe4 ["INT_ADD", "register:40f0:8", ["const:86cfe4:8", "const:4:8"]]
- 0086cfe4 ["CALL", null, ["callee:00c58950:8"]]
+ 0086f7d4 ["INT_ADD", "register:40f0:8", ["const:86f7d4:8", "const:4:8"]]
+ 0086f7d4 ["CALL", null, ["callee:00c58950:8"]]
- 0086cfe4 bytes 0fa00f94
+ 0086f7d4 bytes 5fa40f94
- 0086cff8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0086cff8 ["INT_ADD", "register:40f0:8", ["const:86cff8:8", "const:4:8"]]
- 0086cff8 ["CALLIND", null, ["register:0:8"]]
+ 0086f7e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0086f7e8 ["INT_ADD", "register:40f0:8", ["const:86f7e8:8", "const:4:8"]]
+ 0086f7e8 ["CALLIND", null, ["register:0:8"]]
- 0086cff8 bytes 00013fd6
+ 0086f7e8 bytes 00013fd6
- 0086d000 ["INT_ADD", "register:40f0:8", ["const:86d000:8", "const:4:8"]]
- 0086d000 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0086f7f0 ["INT_ADD", "register:40f0:8", ["const:86f7f0:8", "const:4:8"]]
+ 0086f7f0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0086d000 bytes 6cb00f94
+ 0086f7f0 bytes b8b40f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-333952d081619d7593c2b04b93eb3168"></a>

### [`0086d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md) → [`0086f914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md) FUN_0086f914

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a974.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) [`0086d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md) [`00a6a43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a43c.md) · 呼出先 4件 [`0086d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d0bc.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) [`0086f914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md) [`00a6d7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d7ac.md) · 呼出先 4件 [`0086f914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md#insn-0086d140) · [`0086d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md#insn-0086d14c) · [`0086d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md#insn-0086d160)
- 新版 [`0086f930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md#insn-0086f930) · [`0086f93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md#insn-0086f93c) · [`0086f950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md#insn-0086f950)

~~~diff
- 0086d140 ["INT_ADD", "register:40f0:8", ["const:86d140:8", "const:4:8"]]
- 0086d140 ["CALL", null, ["local:b0:8"]]
+ 0086f930 ["INT_ADD", "register:40f0:8", ["const:86f930:8", "const:4:8"]]
+ 0086f930 ["CALL", null, ["local:b0:8"]]
- 0086d140 bytes f9ffff97
+ 0086f930 bytes f9ffff97
- 0086d14c ["INT_ADD", "register:40f0:8", ["const:86d14c:8", "const:4:8"]]
- 0086d14c ["CALL", null, ["local:b0:8"]]
+ 0086f93c ["INT_ADD", "register:40f0:8", ["const:86f93c:8", "const:4:8"]]
+ 0086f93c ["CALL", null, ["local:b0:8"]]
- 0086d14c bytes f6ffff97
+ 0086f93c bytes f6ffff97
- 0086d160 ["INT_ADD", "register:40f0:8", ["const:86d160:8", "const:4:8"]]
- 0086d160 ["CALL", null, ["callee:00c58950:8"]]
+ 0086f950 ["INT_ADD", "register:40f0:8", ["const:86f950:8", "const:4:8"]]
+ 0086f950 ["CALL", null, ["callee:00c58950:8"]]
- 0086d160 bytes b09f0f94
+ 0086f950 bytes 00a40f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52a5cf4e65e725020127b14a5763798e"></a>

### [`0086d194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d194.md) → [`0086f984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f984.md) FUN_0086f984

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`0086d194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d194.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`0086d194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d194.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`0086f984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f984.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 2件 [`0086f984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f984.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d194.md#insn-0086d1b4) · [`0086d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d194.md#insn-0086d1c0)
- 新版 [`0086f9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f984.md#insn-0086f9a4) · [`0086f9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f984.md#insn-0086f9b0)

~~~diff
- 0086d1b4 ["INT_ADD", "register:40f0:8", ["const:86d1b4:8", "const:4:8"]]
- 0086d1b4 ["CALL", null, ["local:b0:8"]]
+ 0086f9a4 ["INT_ADD", "register:40f0:8", ["const:86f9a4:8", "const:4:8"]]
+ 0086f9a4 ["CALL", null, ["local:b0:8"]]
- 0086d1b4 bytes f8ffff97
+ 0086f9a4 bytes f8ffff97
- 0086d1c0 ["INT_ADD", "register:40f0:8", ["const:86d1c0:8", "const:4:8"]]
- 0086d1c0 ["CALL", null, ["local:b0:8"]]
+ 0086f9b0 ["INT_ADD", "register:40f0:8", ["const:86f9b0:8", "const:4:8"]]
+ 0086f9b0 ["CALL", null, ["local:b0:8"]]
- 0086d1c0 bytes f5ffff97
+ 0086f9b0 bytes f5ffff97
~~~


<a id="compare-9b5b1c9aa9eb56e2b9f9f78f4992313a"></a>

### [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md) → [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md) FUN_0086f9c8

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a430.md) [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md) [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) [`00aa3d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d00.md) · 呼出先 2件 [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084cb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084c/0084cb78.md) [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md) [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) [`00aa7044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7044.md) · 呼出先 2件 [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md#insn-0086d1f8) · [`0086d204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md#insn-0086d204)
- 新版 [`0086f9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md#insn-0086f9e8) · [`0086f9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md#insn-0086f9f4)

~~~diff
- 0086d1f8 ["INT_ADD", "register:40f0:8", ["const:86d1f8:8", "const:4:8"]]
- 0086d1f8 ["CALL", null, ["local:b0:8"]]
+ 0086f9e8 ["INT_ADD", "register:40f0:8", ["const:86f9e8:8", "const:4:8"]]
+ 0086f9e8 ["CALL", null, ["local:b0:8"]]
- 0086d1f8 bytes f8ffff97
+ 0086f9e8 bytes f8ffff97
- 0086d204 ["INT_ADD", "register:40f0:8", ["const:86d204:8", "const:4:8"]]
- 0086d204 ["CALL", null, ["local:b0:8"]]
+ 0086f9f4 ["INT_ADD", "register:40f0:8", ["const:86f9f4:8", "const:4:8"]]
+ 0086f9f4 ["CALL", null, ["local:b0:8"]]
- 0086d204 bytes f5ffff97
+ 0086f9f4 bytes f5ffff97
~~~


<a id="compare-de84fb8417ed24e87b009c7a1ca9cf58"></a>

### [`0086d21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md) → [`0086fa0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md) FUN_0086fa0c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md) · 呼出先 2件 [`0086d21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086fa0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md) · 呼出先 2件 [`0086fa0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md#insn-0086d238) · [`0086d244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md#insn-0086d244) · [`0086d254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d21c.md#insn-0086d254)
- 新版 [`0086fa28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md#insn-0086fa28) · [`0086fa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md#insn-0086fa34) · [`0086fa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa0c.md#insn-0086fa44)

~~~diff
- 0086d238 ["INT_ADD", "register:40f0:8", ["const:86d238:8", "const:4:8"]]
- 0086d238 ["CALL", null, ["local:b0:8"]]
+ 0086fa28 ["INT_ADD", "register:40f0:8", ["const:86fa28:8", "const:4:8"]]
+ 0086fa28 ["CALL", null, ["local:b0:8"]]
- 0086d238 bytes f9ffff97
+ 0086fa28 bytes f9ffff97
- 0086d244 ["INT_ADD", "register:40f0:8", ["const:86d244:8", "const:4:8"]]
- 0086d244 ["CALL", null, ["local:b0:8"]]
+ 0086fa34 ["INT_ADD", "register:40f0:8", ["const:86fa34:8", "const:4:8"]]
+ 0086fa34 ["CALL", null, ["local:b0:8"]]
- 0086d244 bytes f6ffff97
+ 0086fa34 bytes f6ffff97
- 0086d254 ["INT_ADD", "register:40f0:8", ["const:86d254:8", "const:4:8"]]
- 0086d254 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086fa44 ["INT_ADD", "register:40f0:8", ["const:86fa44:8", "const:4:8"]]
+ 0086fa44 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086d254 bytes e3af0f94
+ 0086fa44 bytes 2fb40f94
~~~


<a id="compare-33d47371248d70b6c4bc5e29e1350cd1"></a>

### [`0086d26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md) → [`0086fa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md) FUN_0086fa5c

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md) [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 2件 [`0086d26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086fa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md) [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 2件 [`0086fa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md#insn-0086d288) · [`0086d294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md#insn-0086d294) · [`0086d2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d26c.md#insn-0086d2a4)
- 新版 [`0086fa78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md#insn-0086fa78) · [`0086fa84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md#insn-0086fa84) · [`0086fa94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fa5c.md#insn-0086fa94)

~~~diff
- 0086d288 ["INT_ADD", "register:40f0:8", ["const:86d288:8", "const:4:8"]]
- 0086d288 ["CALL", null, ["local:b0:8"]]
+ 0086fa78 ["INT_ADD", "register:40f0:8", ["const:86fa78:8", "const:4:8"]]
+ 0086fa78 ["CALL", null, ["local:b0:8"]]
- 0086d288 bytes f9ffff97
+ 0086fa78 bytes f9ffff97
- 0086d294 ["INT_ADD", "register:40f0:8", ["const:86d294:8", "const:4:8"]]
- 0086d294 ["CALL", null, ["local:b0:8"]]
+ 0086fa84 ["INT_ADD", "register:40f0:8", ["const:86fa84:8", "const:4:8"]]
+ 0086fa84 ["CALL", null, ["local:b0:8"]]
- 0086d294 bytes f6ffff97
+ 0086fa84 bytes f6ffff97
- 0086d2a4 ["INT_ADD", "register:40f0:8", ["const:86d2a4:8", "const:4:8"]]
- 0086d2a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0086fa94 ["INT_ADD", "register:40f0:8", ["const:86fa94:8", "const:4:8"]]
+ 0086fa94 ["CALL", null, ["callee:00c5cb00:8"]]
- 0086d2a4 bytes cfaf0f94
+ 0086fa94 bytes 1bb40f94
~~~


<a id="compare-8d8bc75d1aa893c891281defd1b8ee67"></a>

### [`0086d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md) → [`0086faac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md) FUN_0086faac

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md) · 呼出先 3件 [`0086d2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md) [`0086d308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d308.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086faac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md) · 呼出先 3件 [`0086faac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md) [`0086faf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faf8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md#insn-0086d2dc) · [`0086d2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md#insn-0086d2e8) · [`0086d2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d2bc.md#insn-0086d2f0)
- 新版 [`0086facc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md#insn-0086facc) · [`0086fad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md#insn-0086fad8) · [`0086fae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086faac.md#insn-0086fae0)

~~~diff
- 0086d2dc ["INT_ADD", "register:40f0:8", ["const:86d2dc:8", "const:4:8"]]
- 0086d2dc ["CALL", null, ["local:b0:8"]]
+ 0086facc ["INT_ADD", "register:40f0:8", ["const:86facc:8", "const:4:8"]]
+ 0086facc ["CALL", null, ["local:b0:8"]]
- 0086d2dc bytes f8ffff97
+ 0086facc bytes f8ffff97
- 0086d2e8 ["INT_ADD", "register:40f0:8", ["const:86d2e8:8", "const:4:8"]]
- 0086d2e8 ["CALL", null, ["local:b0:8"]]
+ 0086fad8 ["INT_ADD", "register:40f0:8", ["const:86fad8:8", "const:4:8"]]
+ 0086fad8 ["CALL", null, ["local:b0:8"]]
- 0086d2e8 bytes f5ffff97
+ 0086fad8 bytes f5ffff97
- 0086d2f0 ["INT_ADD", "register:40f0:8", ["const:86d2f0:8", "const:4:8"]]
- 0086d2f0 ["CALL", null, ["callee:0086faf8:8"]]
+ 0086fae0 ["INT_ADD", "register:40f0:8", ["const:86fae0:8", "const:4:8"]]
+ 0086fae0 ["CALL", null, ["callee:0086faf8:8"]]
- 0086d2f0 bytes 06000094
+ 0086fae0 bytes 06000094
~~~


<a id="compare-ff61cac7f778c71c20fd6eaa853e095d"></a>

### [`0086d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md) → [`0086fb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md) FUN_0086fb9c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md) [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 3件 [`0086cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cd3c.md) [`0086d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086fb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md) [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 3件 [`0086f52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f52c.md) [`0086fb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md#insn-0086d3cc) · [`0086d3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md#insn-0086d3d8) · [`0086d3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d3ac.md#insn-0086d3e0)
- 新版 [`0086fbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md#insn-0086fbbc) · [`0086fbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md#insn-0086fbc8) · [`0086fbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fb9c.md#insn-0086fbd0)

~~~diff
- 0086d3cc ["INT_ADD", "register:40f0:8", ["const:86d3cc:8", "const:4:8"]]
- 0086d3cc ["CALL", null, ["local:b0:8"]]
+ 0086fbbc ["INT_ADD", "register:40f0:8", ["const:86fbbc:8", "const:4:8"]]
+ 0086fbbc ["CALL", null, ["local:b0:8"]]
- 0086d3cc bytes f8ffff97
+ 0086fbbc bytes f8ffff97
- 0086d3d8 ["INT_ADD", "register:40f0:8", ["const:86d3d8:8", "const:4:8"]]
- 0086d3d8 ["CALL", null, ["local:b0:8"]]
+ 0086fbc8 ["INT_ADD", "register:40f0:8", ["const:86fbc8:8", "const:4:8"]]
+ 0086fbc8 ["CALL", null, ["local:b0:8"]]
- 0086d3d8 bytes f5ffff97
+ 0086fbc8 bytes f5ffff97
- 0086d3e0 ["INT_ADD", "register:40f0:8", ["const:86d3e0:8", "const:4:8"]]
- 0086d3e0 ["CALL", null, ["callee:0086f52c:8"]]
+ 0086fbd0 ["INT_ADD", "register:40f0:8", ["const:86fbd0:8", "const:4:8"]]
+ 0086fbd0 ["CALL", null, ["callee:0086f52c:8"]]
- 0086d3e0 bytes 57feff97
+ 0086fbd0 bytes 57feff97
~~~


<a id="compare-73716da5d2d3186e990e8ac4ca15b19a"></a>

### [`0086d4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d4a8.md) → [`0086fc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fc98.md) FUN_0086fc98

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`0086d4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d4a8.md) · 呼出先 2件 [`0086d4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d4a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`0086fc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fc98.md) · 呼出先 2件 [`0086fc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fc98.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d4a8.md#insn-0086d4c8) · [`0086d4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d4a8.md#insn-0086d4d4)
- 新版 [`0086fcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fc98.md#insn-0086fcb8) · [`0086fcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fc98.md#insn-0086fcc4)

~~~diff
- 0086d4c8 ["INT_ADD", "register:40f0:8", ["const:86d4c8:8", "const:4:8"]]
- 0086d4c8 ["CALL", null, ["local:b0:8"]]
+ 0086fcb8 ["INT_ADD", "register:40f0:8", ["const:86fcb8:8", "const:4:8"]]
+ 0086fcb8 ["CALL", null, ["local:b0:8"]]
- 0086d4c8 bytes f8ffff97
+ 0086fcb8 bytes f8ffff97
- 0086d4d4 ["INT_ADD", "register:40f0:8", ["const:86d4d4:8", "const:4:8"]]
- 0086d4d4 ["CALL", null, ["local:b0:8"]]
+ 0086fcc4 ["INT_ADD", "register:40f0:8", ["const:86fcc4:8", "const:4:8"]]
+ 0086fcc4 ["CALL", null, ["local:b0:8"]]
- 0086d4d4 bytes f5ffff97
+ 0086fcc4 bytes f5ffff97
~~~


<a id="compare-527d5395b21700c53a6cd74d37e3abd4"></a>

### [`0086d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d53c.md) → [`0086fd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fd2c.md) FUN_0086fd2c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008628c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00862/008628c8.md) [`0086d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d53c.md) · 呼出先 2件 [`0086d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d53c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`008650b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00865/008650b8.md) [`0086fd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fd2c.md) · 呼出先 2件 [`0086fd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fd2c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d53c.md#insn-0086d55c) · [`0086d568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d53c.md#insn-0086d568)
- 新版 [`0086fd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fd2c.md#insn-0086fd4c) · [`0086fd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fd2c.md#insn-0086fd58)

~~~diff
- 0086d55c ["INT_ADD", "register:40f0:8", ["const:86d55c:8", "const:4:8"]]
- 0086d55c ["CALL", null, ["local:b0:8"]]
+ 0086fd4c ["INT_ADD", "register:40f0:8", ["const:86fd4c:8", "const:4:8"]]
+ 0086fd4c ["CALL", null, ["local:b0:8"]]
- 0086d55c bytes f8ffff97
+ 0086fd4c bytes f8ffff97
- 0086d568 ["INT_ADD", "register:40f0:8", ["const:86d568:8", "const:4:8"]]
- 0086d568 ["CALL", null, ["local:b0:8"]]
+ 0086fd58 ["INT_ADD", "register:40f0:8", ["const:86fd58:8", "const:4:8"]]
+ 0086fd58 ["CALL", null, ["local:b0:8"]]
- 0086d568 bytes f5ffff97
+ 0086fd58 bytes f5ffff97
~~~


<a id="compare-157068a303c442244f121a98ada810a5"></a>

### [`0086d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md) → [`0086fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md) FUN_0086fdc0

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`00861d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00861/00861d58.md) [`0086d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 3件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`0086d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`00864548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00864/00864548.md) [`0086fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 3件 [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`0086fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md#insn-0086d5f0) · [`0086d5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md#insn-0086d5fc) · [`0086d608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d5d0.md#insn-0086d608)
- 新版 [`0086fde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md#insn-0086fde0) · [`0086fdec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md#insn-0086fdec) · [`0086fdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fdc0.md#insn-0086fdf8)

~~~diff
- 0086d5f0 ["INT_ADD", "register:40f0:8", ["const:86d5f0:8", "const:4:8"]]
- 0086d5f0 ["CALL", null, ["local:b0:8"]]
+ 0086fde0 ["INT_ADD", "register:40f0:8", ["const:86fde0:8", "const:4:8"]]
+ 0086fde0 ["CALL", null, ["local:b0:8"]]
- 0086d5f0 bytes f8ffff97
+ 0086fde0 bytes f8ffff97
- 0086d5fc ["INT_ADD", "register:40f0:8", ["const:86d5fc:8", "const:4:8"]]
- 0086d5fc ["CALL", null, ["local:b0:8"]]
+ 0086fdec ["INT_ADD", "register:40f0:8", ["const:86fdec:8", "const:4:8"]]
+ 0086fdec ["CALL", null, ["local:b0:8"]]
- 0086d5fc bytes f5ffff97
+ 0086fdec bytes f5ffff97
- 0086d608 ["INT_ADD", "register:40f0:8", ["const:86d608:8", "const:4:8"]]
- 0086d608 ["CALL", null, ["callee:00678ea4:8"]]
+ 0086fdf8 ["INT_ADD", "register:40f0:8", ["const:86fdf8:8", "const:4:8"]]
+ 0086fdf8 ["CALL", null, ["callee:00678ea4:8"]]
- 0086d608 bytes 1626f897
+ 0086fdf8 bytes 2b24f897
~~~


<a id="compare-afd9288e4171d60e8e485b716af8aba8"></a>

### [`0086d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md) → [`0086fe54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md) FUN_0086fe54

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) [`0086d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`0086d620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d620.md) [`0086d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00854094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854094.md) [`0086fe54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 3件 [`0086fe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe10.md) [`0086fe54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md#insn-0086d684) · [`0086d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md#insn-0086d690) · [`0086d69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d664.md#insn-0086d69c)
- 新版 [`0086fe74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md#insn-0086fe74) · [`0086fe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md#insn-0086fe80) · [`0086fe8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe54.md#insn-0086fe8c)

~~~diff
- 0086d684 ["INT_ADD", "register:40f0:8", ["const:86d684:8", "const:4:8"]]
- 0086d684 ["CALL", null, ["local:b0:8"]]
+ 0086fe74 ["INT_ADD", "register:40f0:8", ["const:86fe74:8", "const:4:8"]]
+ 0086fe74 ["CALL", null, ["local:b0:8"]]
- 0086d684 bytes f8ffff97
+ 0086fe74 bytes f8ffff97
- 0086d690 ["INT_ADD", "register:40f0:8", ["const:86d690:8", "const:4:8"]]
- 0086d690 ["CALL", null, ["local:b0:8"]]
+ 0086fe80 ["INT_ADD", "register:40f0:8", ["const:86fe80:8", "const:4:8"]]
+ 0086fe80 ["CALL", null, ["local:b0:8"]]
- 0086d690 bytes f5ffff97
+ 0086fe80 bytes f5ffff97
- 0086d69c ["INT_ADD", "register:40f0:8", ["const:86d69c:8", "const:4:8"]]
- 0086d69c ["CALL", null, ["callee:0086fe10:8"]]
+ 0086fe8c ["INT_ADD", "register:40f0:8", ["const:86fe8c:8", "const:4:8"]]
+ 0086fe8c ["CALL", null, ["callee:0086fe10:8"]]
- 0086d69c bytes e1ffff97
+ 0086fe8c bytes e1ffff97
~~~


<a id="compare-d1b6a81ba473c9343f44db2b6b9195c1"></a>

### [`0086d6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6b4.md) → [`0086fea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fea4.md) FUN_0086fea4

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6b4.md) · 呼出先 2件 [`0086d6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086fea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fea4.md) · 呼出先 2件 [`0086fea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fea4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6b4.md#insn-0086d6d4) · [`0086d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6b4.md#insn-0086d6e0)
- 新版 [`0086fec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fea4.md#insn-0086fec4) · [`0086fed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fea4.md#insn-0086fed0)

~~~diff
- 0086d6d4 ["INT_ADD", "register:40f0:8", ["const:86d6d4:8", "const:4:8"]]
- 0086d6d4 ["CALL", null, ["local:b0:8"]]
+ 0086fec4 ["INT_ADD", "register:40f0:8", ["const:86fec4:8", "const:4:8"]]
+ 0086fec4 ["CALL", null, ["local:b0:8"]]
- 0086d6d4 bytes f8ffff97
+ 0086fec4 bytes f8ffff97
- 0086d6e0 ["INT_ADD", "register:40f0:8", ["const:86d6e0:8", "const:4:8"]]
- 0086d6e0 ["CALL", null, ["local:b0:8"]]
+ 0086fed0 ["INT_ADD", "register:40f0:8", ["const:86fed0:8", "const:4:8"]]
+ 0086fed0 ["CALL", null, ["local:b0:8"]]
- 0086d6e0 bytes f5ffff97
+ 0086fed0 bytes f5ffff97
~~~


<a id="compare-c58c0ac3dc07f7bb7a4231552ed631fc"></a>

### [`0086d6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6f8.md) → [`0086fee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fee8.md) FUN_0086fee8

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6f8.md) · 呼出先 2件 [`0086d6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6f8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0086fee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fee8.md) · 呼出先 2件 [`0086fee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fee8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6f8.md#insn-0086d718) · [`0086d724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d6f8.md#insn-0086d724)
- 新版 [`0086ff08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fee8.md#insn-0086ff08) · [`0086ff14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fee8.md#insn-0086ff14)

~~~diff
- 0086d718 ["INT_ADD", "register:40f0:8", ["const:86d718:8", "const:4:8"]]
- 0086d718 ["CALL", null, ["local:b0:8"]]
+ 0086ff08 ["INT_ADD", "register:40f0:8", ["const:86ff08:8", "const:4:8"]]
+ 0086ff08 ["CALL", null, ["local:b0:8"]]
- 0086d718 bytes f8ffff97
+ 0086ff08 bytes f8ffff97
- 0086d724 ["INT_ADD", "register:40f0:8", ["const:86d724:8", "const:4:8"]]
- 0086d724 ["CALL", null, ["local:b0:8"]]
+ 0086ff14 ["INT_ADD", "register:40f0:8", ["const:86ff14:8", "const:4:8"]]
+ 0086ff14 ["CALL", null, ["local:b0:8"]]
- 0086d724 bytes f5ffff97
+ 0086ff14 bytes f5ffff97
~~~


<a id="compare-1ac1264bd032a4abc0b03f4b943dfef7"></a>

### [`0086d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d78c.md) → [`0086ff7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff7c.md) FUN_0086ff7c

採用 · 移動量 `+0x27f0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0086d73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d73c.md) [`0086d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d78c.md) [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`0086d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d78c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0086ff2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff2c.md) [`0086ff7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff7c.md) [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 2件 [`0086ff7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff7c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d78c.md#insn-0086d7ac) · [`0086d7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d78c.md#insn-0086d7b8)
- 新版 [`0086ff9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff7c.md#insn-0086ff9c) · [`0086ffa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086ff7c.md#insn-0086ffa8)

~~~diff
- 0086d7ac ["INT_ADD", "register:40f0:8", ["const:86d7ac:8", "const:4:8"]]
- 0086d7ac ["CALL", null, ["local:b0:8"]]
+ 0086ff9c ["INT_ADD", "register:40f0:8", ["const:86ff9c:8", "const:4:8"]]
+ 0086ff9c ["CALL", null, ["local:b0:8"]]
- 0086d7ac bytes f8ffff97
+ 0086ff9c bytes f8ffff97
- 0086d7b8 ["INT_ADD", "register:40f0:8", ["const:86d7b8:8", "const:4:8"]]
- 0086d7b8 ["CALL", null, ["local:b0:8"]]
+ 0086ffa8 ["INT_ADD", "register:40f0:8", ["const:86ffa8:8", "const:4:8"]]
+ 0086ffa8 ["CALL", null, ["local:b0:8"]]
- 0086d7b8 bytes f5ffff97
+ 0086ffa8 bytes f5ffff97
~~~


<a id="compare-9d61e8364ee5d3513026943449ef8a83"></a>

### [`0086d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md) → [`00870074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md) FUN_00870074

採用 · 移動量 `+0x27f0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0086d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md) · 呼出先 2件 [`0086d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00870074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md) · 呼出先 2件 [`00870074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0086d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md#insn-0086d8a0) · [`0086d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md#insn-0086d8ac) · [`0086d8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d884.md#insn-0086d8cc)
- 新版 [`00870090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md#insn-00870090) · [`0087009c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md#insn-0087009c) · [`008700bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00870/00870074.md#insn-008700bc)

~~~diff
- 0086d8a0 ["INT_ADD", "register:40f0:8", ["const:86d8a0:8", "const:4:8"]]
- 0086d8a0 ["CALL", null, ["local:b0:8"]]
+ 00870090 ["INT_ADD", "register:40f0:8", ["const:870090:8", "const:4:8"]]
+ 00870090 ["CALL", null, ["local:b0:8"]]
- 0086d8a0 bytes f9ffff97
+ 00870090 bytes f9ffff97
- 0086d8ac ["INT_ADD", "register:40f0:8", ["const:86d8ac:8", "const:4:8"]]
- 0086d8ac ["CALL", null, ["local:b0:8"]]
+ 0087009c ["INT_ADD", "register:40f0:8", ["const:87009c:8", "const:4:8"]]
+ 0087009c ["CALL", null, ["local:b0:8"]]
- 0086d8ac bytes f6ffff97
+ 0087009c bytes f6ffff97
- 0086d8cc ["INT_ADD", "register:40f0:8", ["const:86d8cc:8", "const:4:8"]]
- 0086d8cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 008700bc ["INT_ADD", "register:40f0:8", ["const:8700bc:8", "const:4:8"]]
+ 008700bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0086d8cc bytes 45ae0f94
+ 008700bc bytes 91b20f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


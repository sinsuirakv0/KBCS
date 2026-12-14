# v16.0.4 → v16.1.0 · 要調査の変更候補 (16)

[一覧の目次](README.md)

<a id="compare-ec10a4777eae5d83122f27204ffab408"></a>

### [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) → [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) FUN_005c3dc8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 155件 [`005bbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bbaf8.md) [`005bc918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc918.md) [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 155件 [`005bdd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bdd24.md) [`005beb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005beb44.md) [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
    "new": null,
    "old": {
      "definition_site": "005c1bc4",
      "incomplete_value": true,
      "site": "005c1bc8",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`005c1bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md#insn-005c1bc8) · [`005c1bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md#insn-005c1bbc)
- 新版 [`005c3df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md#insn-005c3df4) · [`005c3de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md#insn-005c3de8)

~~~diff
- 005c1bc8 ["INT_ADD", "register:40f0:8", ["const:5c1bc8:8", "const:4:8"]]
- 005c1bc8 ["CALL", null, ["local:b0:8"]]
+ 005c3df4 ["INT_ADD", "register:40f0:8", ["const:5c3df4:8", "const:4:8"]]
+ 005c3df4 ["CALL", null, ["local:b0:8"]]
- 005c1bc8 bytes f5ffff97
+ 005c3df4 bytes f5ffff97
- 005c1bbc ["INT_ADD", "register:40f0:8", ["const:5c1bbc:8", "const:4:8"]]
- 005c1bbc ["CALL", null, ["local:b0:8"]]
+ 005c3de8 ["INT_ADD", "register:40f0:8", ["const:5c3de8:8", "const:4:8"]]
+ 005c3de8 ["CALL", null, ["local:b0:8"]]
- 005c1bbc bytes f8ffff97
+ 005c3de8 bytes f8ffff97
~~~


<a id="compare-a4b0f809d9c5462425c68dffd9cde66b"></a>

### [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) → [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) FUN_005c3e0c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 15件 [`005bb784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb784.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 15件 [`005bd9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd9b0.md) [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) · 呼出先 3件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`005c3e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c1c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c00) · [`005c1c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c0c) · [`005c1c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c18)
- 新版 [`005c3e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md#insn-005c3e2c) · [`005c3e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md#insn-005c3e38) · [`005c3e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3e0c.md#insn-005c3e44)

~~~diff
- 005c1c00 ["INT_ADD", "register:40f0:8", ["const:5c1c00:8", "const:4:8"]]
- 005c1c00 ["CALL", null, ["local:b0:8"]]
+ 005c3e2c ["INT_ADD", "register:40f0:8", ["const:5c3e2c:8", "const:4:8"]]
+ 005c3e2c ["CALL", null, ["local:b0:8"]]
- 005c1c00 bytes f8ffff97
+ 005c3e2c bytes f8ffff97
- 005c1c0c ["INT_ADD", "register:40f0:8", ["const:5c1c0c:8", "const:4:8"]]
- 005c1c0c ["CALL", null, ["local:b0:8"]]
+ 005c3e38 ["INT_ADD", "register:40f0:8", ["const:5c3e38:8", "const:4:8"]]
+ 005c3e38 ["CALL", null, ["local:b0:8"]]
- 005c1c0c bytes f5ffff97
+ 005c3e38 bytes f5ffff97
- 005c1c18 ["INT_ADD", "register:40f0:8", ["const:5c1c18:8", "const:4:8"]]
- 005c1c18 ["CALL", null, ["callee:005c3dc8:8"]]
+ 005c3e44 ["INT_ADD", "register:40f0:8", ["const:5c3e44:8", "const:4:8"]]
+ 005c3e44 ["CALL", null, ["callee:005c3dc8:8"]]
- 005c1c18 bytes e1ffff97
+ 005c3e44 bytes e1ffff97
~~~


<a id="compare-81ce475ea744c9b1ac9d14d204e4f7d4"></a>

### [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) → [`005c421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md) FUN_005c421c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00675f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f48.md) [`00675f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f94.md) [`007346b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/007346b4.md) · 呼出先 2件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 19件 [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`005c421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md) [`00677f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/00677f8c.md) [`00677fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/00677fd8.md) [`007367cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00736/007367cc.md) · 呼出先 2件 [`005c421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md#insn-005c2010) · [`005c201c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md#insn-005c201c)
- 新版 [`005c423c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md#insn-005c423c) · [`005c4248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c421c.md#insn-005c4248)

~~~diff
- 005c2010 ["INT_ADD", "register:40f0:8", ["const:5c2010:8", "const:4:8"]]
- 005c2010 ["CALL", null, ["local:b0:8"]]
+ 005c423c ["INT_ADD", "register:40f0:8", ["const:5c423c:8", "const:4:8"]]
+ 005c423c ["CALL", null, ["local:b0:8"]]
- 005c2010 bytes f8ffff97
+ 005c423c bytes f8ffff97
- 005c201c ["INT_ADD", "register:40f0:8", ["const:5c201c:8", "const:4:8"]]
- 005c201c ["CALL", null, ["local:b0:8"]]
+ 005c4248 ["INT_ADD", "register:40f0:8", ["const:5c4248:8", "const:4:8"]]
+ 005c4248 ["CALL", null, ["local:b0:8"]]
- 005c201c bytes f5ffff97
+ 005c4248 bytes f5ffff97
~~~


<a id="compare-f8042218230e555fa35de1509f0b89a2"></a>

### [`005c2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md) → [`005c4f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c4f38.md) FUN_005c4f38

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) [`005c2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md) · 呼出先 1件 [`005c2990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2990.md)
- 新版 呼出元 2件 [`005c431c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c431c.md) [`005c4ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c4ce0.md) · 呼出先 1件 [`005c4bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c4bbc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md#insn-005c2d2c)
- 新版 [`005c4f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c4/005c4f38.md#insn-005c4f58)

~~~diff
- 005c2d2c ["INT_ADD", "register:40f0:8", ["const:5c2d2c:8", "const:4:8"]]
- 005c2d2c ["CALL", null, ["callee:005c4bbc:8"]]
+ 005c4f58 ["INT_ADD", "register:40f0:8", ["const:5c4f58:8", "const:4:8"]]
+ 005c4f58 ["CALL", null, ["callee:005c4bbc:8"]]
- 005c2d2c bytes 19ffff97
+ 005c4f58 bytes 19ffff97
~~~


<a id="compare-c603696e7f0768c2b80d001ae8a1c3f1"></a>

### [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) → [`005c507c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c5/005c507c.md) FUN_005c507c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) · 呼出先 2件 [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`005c507c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c5/005c507c.md) · 呼出先 2件 [`005c507c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c5/005c507c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005c5098",
      "incomplete_value": true,
      "site": "005c509c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "live",
            "register:4008:8"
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

- 旧版 [`005c2e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md#insn-005c2e70) · [`005c2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md#insn-005c2e7c)
- 新版 [`005c509c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c5/005c507c.md#insn-005c509c) · [`005c50a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c5/005c507c.md#insn-005c50a8)

~~~diff
- 005c2e70 ["INT_ADD", "register:40f0:8", ["const:5c2e70:8", "const:4:8"]]
- 005c2e70 ["CALL", null, ["local:b0:8"]]
+ 005c509c ["INT_ADD", "register:40f0:8", ["const:5c509c:8", "const:4:8"]]
+ 005c509c ["CALL", null, ["local:b0:8"]]
- 005c2e70 bytes f8ffff97
+ 005c509c bytes f8ffff97
- 005c2e7c ["INT_ADD", "register:40f0:8", ["const:5c2e7c:8", "const:4:8"]]
- 005c2e7c ["CALL", null, ["local:b0:8"]]
+ 005c50a8 ["INT_ADD", "register:40f0:8", ["const:5c50a8:8", "const:4:8"]]
+ 005c50a8 ["CALL", null, ["local:b0:8"]]
- 005c2e7c bytes f5ffff97
+ 005c50a8 bytes f5ffff97
~~~


<a id="compare-d3ef41d57eb41d5b3363dd705c7d8ce3"></a>

### [`005cdb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md) → [`005cfd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cfd94.md) FUN_005cfd94

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005cda60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cda60.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005cfc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cfc8c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md#insn-005cdb84) · [`005cdba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md#insn-005cdba4)
- 新版 [`005cfdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cfd94.md#insn-005cfdb0) · [`005cfdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cfd94.md#insn-005cfdd0)

~~~diff
- 005cdb84 ["INT_ADD", "register:40f0:8", ["const:5cdb84:8", "const:4:8"]]
- 005cdb84 ["CALL", null, ["callee:00c58950:8"]]
+ 005cfdb0 ["INT_ADD", "register:40f0:8", ["const:5cfdb0:8", "const:4:8"]]
+ 005cfdb0 ["CALL", null, ["callee:00c58950:8"]]
- 005cdb84 bytes 271d1a94
+ 005cfdb0 bytes e8221a94
- 005cdba4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005cdba4 ["INT_ADD", "register:40f0:8", ["const:5cdba4:8", "const:4:8"]]
- 005cdba4 ["CALLIND", null, ["register:0:8"]]
+ 005cfdd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005cfdd0 ["INT_ADD", "register:40f0:8", ["const:5cfdd0:8", "const:4:8"]]
+ 005cfdd0 ["CALLIND", null, ["register:0:8"]]
- 005cdba4 bytes 00013fd6
+ 005cfdd0 bytes 00013fd6
~~~


<a id="compare-99688338218ced6b5aba46c383e489ae"></a>

### [`005ce7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce7cc.md) → [`005d09f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d09f8.md) FUN_005d09f8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ce7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce7cc.md#insn-005ce7dc)
- 新版 [`005d0a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d09f8.md#insn-005d0a08)

~~~diff
- 005ce7dc ["INT_ADD", "register:40f0:8", ["const:5ce7dc:8", "const:4:8"]]
- 005ce7dc ["CALL", null, ["callee:00c5caf0:8"]]
+ 005d0a08 ["INT_ADD", "register:40f0:8", ["const:5d0a08:8", "const:4:8"]]
+ 005d0a08 ["CALL", null, ["callee:00c5caf0:8"]]
- 005ce7dc bytes 7d2a1a94
+ 005d0a08 bytes 3a301a94
~~~


<a id="compare-6464641b82adf59af364e111d23f5df0"></a>

### [`005cf01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md) → [`005d1248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1248.md) FUN_005d1248

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005ce8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md) [`005ce96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce96c.md) [`005d5c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c6c.md) · 呼出先 3件 [`005d4f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4f48.md) [`005d5088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5088.md) [`005d50d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d50d4.md)
- 新版 呼出元 3件 [`005d0af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0af8.md) [`005d0b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0b98.md) [`005d7e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7e98.md) · 呼出先 3件 [`005d7174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7174.md) [`005d72b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d72b4.md) [`005d7300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cf360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf360) · [`005cf374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf374) · [`005cf378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf378)
- 新版 [`005d158c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1248.md#insn-005d158c) · [`005d15a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1248.md#insn-005d15a0) · [`005d15a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1248.md#insn-005d15a4)

~~~diff
- 005cf360 ["INT_ADD", "register:40f0:8", ["const:5cf360:8", "const:4:8"]]
- 005cf360 ["CALL", null, ["callee:005d7174:8"]]
+ 005d158c ["INT_ADD", "register:40f0:8", ["const:5d158c:8", "const:4:8"]]
+ 005d158c ["CALL", null, ["callee:005d7174:8"]]
- 005cf360 bytes fa160094
+ 005d158c bytes fa160094
- 005cf374 ["INT_ADD", "register:40f0:8", ["const:5cf374:8", "const:4:8"]]
- 005cf374 ["CALL", null, ["callee:005d72b4:8"]]
+ 005d15a0 ["INT_ADD", "register:40f0:8", ["const:5d15a0:8", "const:4:8"]]
+ 005d15a0 ["CALL", null, ["callee:005d72b4:8"]]
- 005cf374 bytes 45170094
+ 005d15a0 bytes 45170094
- 005cf378 ["INT_ADD", "register:40f0:8", ["const:5cf378:8", "const:4:8"]]
- 005cf378 ["CALL", null, ["callee:005d7300:8"]]
+ 005d15a4 ["INT_ADD", "register:40f0:8", ["const:5d15a4:8", "const:4:8"]]
+ 005d15a4 ["CALL", null, ["callee:005d7300:8"]]
- 005cf378 bytes 57170094
+ 005d15a4 bytes 57170094
~~~


<a id="compare-e6a60381bae818b00470cf6952cd0095"></a>

### [`005cf908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md) → [`005d1b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1b34.md) FUN_005d1b34

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005cff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d2160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2160.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cf970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cf970) · [`005cf9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cf9c0) · [`005cfa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cfa64)
- 新版 [`005d1b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1b34.md#insn-005d1b9c) · [`005d1bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1b34.md#insn-005d1bec) · [`005d1c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1b34.md#insn-005d1c90)

~~~diff
- 005cf970 ["INT_ADD", "register:40f0:8", ["const:5cf970:8", "const:4:8"]]
- 005cf970 ["CALL", null, ["callee:005d2160:8"]]
+ 005d1b9c ["INT_ADD", "register:40f0:8", ["const:5d1b9c:8", "const:4:8"]]
+ 005d1b9c ["CALL", null, ["callee:005d2160:8"]]
- 005cf970 bytes 71010094
+ 005d1b9c bytes 71010094
- 005cf9c0 ["INT_ADD", "register:40f0:8", ["const:5cf9c0:8", "const:4:8"]]
- 005cf9c0 ["CALL", null, ["callee:005d1cec:8"]]
+ 005d1bec ["INT_ADD", "register:40f0:8", ["const:5d1bec:8", "const:4:8"]]
+ 005d1bec ["CALL", null, ["callee:005d1cec:8"]]
- 005cf9c0 bytes 40000094
+ 005d1bec bytes 40000094
- 005cfa64 ["INT_ADD", "register:40f0:8", ["const:5cfa64:8", "const:4:8"]]
- 005cfa64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d1c90 ["INT_ADD", "register:40f0:8", ["const:5d1c90:8", "const:4:8"]]
+ 005d1c90 ["CALL", null, ["callee:00c5cb00:8"]]
- 005cfa64 bytes df251a94
+ 005d1c90 bytes 9c2b1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dbac549231dc10bc8bd7df99a8696c3"></a>

### [`005d0110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md) → [`005d233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d233c.md) FUN_005d233c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md#insn-005d012c)
- 新版 [`005d2358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d233c.md#insn-005d2358)

~~~diff
- 005d012c ["INT_ADD", "register:40f0:8", ["const:5d012c:8", "const:4:8"]]
- 005d012c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d2358 ["INT_ADD", "register:40f0:8", ["const:5d2358:8", "const:4:8"]]
+ 005d2358 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d012c bytes 2d241a94
+ 005d2358 bytes ea291a94
~~~


<a id="compare-d4bb0cc5a93f16b1c1fe32b2858f3b16"></a>

### [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) → [`005d23cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d23cc.md) FUN_005d23cc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`005d00fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d00fc.md) [`005d0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a3c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d873c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d873c.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 6件 [`005d2328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2328.md) [`005d2c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c68.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0208) · [`005d0244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0244) · [`005d0270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0270)
- 新版 [`005d2434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d23cc.md#insn-005d2434) · [`005d2470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d23cc.md#insn-005d2470) · [`005d249c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d23cc.md#insn-005d249c)

~~~diff
- 005d0208 ["INT_ADD", "register:40f0:8", ["const:5d0208:8", "const:4:8"]]
- 005d0208 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d2434 ["INT_ADD", "register:40f0:8", ["const:5d2434:8", "const:4:8"]]
+ 005d2434 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0208 bytes ee231a94
+ 005d2434 bytes ab291a94
- 005d0244 ["INT_ADD", "register:40f0:8", ["const:5d0244:8", "const:4:8"]]
- 005d0244 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d2470 ["INT_ADD", "register:40f0:8", ["const:5d2470:8", "const:4:8"]]
+ 005d2470 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d0244 bytes 3b241a94
+ 005d2470 bytes f8291a94
- 005d0270 ["INT_ADD", "register:40f0:8", ["const:5d0270:8", "const:4:8"]]
- 005d0270 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d249c ["INT_ADD", "register:40f0:8", ["const:5d249c:8", "const:4:8"]]
+ 005d249c ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0270 bytes d4231a94
+ 005d249c bytes 91291a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19521c968a57fce73d11d67fb6397bfb"></a>

### [`005d0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md) → [`005d2590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2590.md) FUN_005d2590

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d03ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md#insn-005d03ac) · [`005d03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md#insn-005d03bc)
- 新版 [`005d25d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2590.md#insn-005d25d8) · [`005d25e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2590.md#insn-005d25e8)

~~~diff
- 005d03ac ["INT_ADD", "register:40f0:8", ["const:5d03ac:8", "const:4:8"]]
- 005d03ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d25d8 ["INT_ADD", "register:40f0:8", ["const:5d25d8:8", "const:4:8"]]
+ 005d25d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d03ac bytes 8d231a94
+ 005d25d8 bytes 4a291a94
- 005d03bc ["INT_ADD", "register:40f0:8", ["const:5d03bc:8", "const:4:8"]]
- 005d03bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d25e8 ["INT_ADD", "register:40f0:8", ["const:5d25e8:8", "const:4:8"]]
+ 005d25e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d03bc bytes 89231a94
+ 005d25e8 bytes 46291a94
~~~


<a id="compare-bfef7a0307432eae75a1d8210e442a14"></a>

### [`005d03ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md) → [`005d2618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2618.md) FUN_005d2618

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d05d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md) [`005d0770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0770.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d27fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d27fc.md) [`005d299c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d299c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d048c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d048c) · [`005d04fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d04fc) · [`005d052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d052c)
- 新版 [`005d26b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2618.md#insn-005d26b8) · [`005d2728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2618.md#insn-005d2728) · [`005d2758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2618.md#insn-005d2758)

~~~diff
- 005d048c ["INT_ADD", "register:40f0:8", ["const:5d048c:8", "const:4:8"]]
- 005d048c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d26b8 ["INT_ADD", "register:40f0:8", ["const:5d26b8:8", "const:4:8"]]
+ 005d26b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d048c bytes 4d231a94
+ 005d26b8 bytes 0a291a94
- 005d04fc ["INT_ADD", "register:40f0:8", ["const:5d04fc:8", "const:4:8"]]
- 005d04fc ["CALL", null, ["callee:005d27fc:8"]]
+ 005d2728 ["INT_ADD", "register:40f0:8", ["const:5d2728:8", "const:4:8"]]
+ 005d2728 ["CALL", null, ["callee:005d27fc:8"]]
- 005d04fc bytes 35000094
+ 005d2728 bytes 35000094
- 005d052c ["INT_ADD", "register:40f0:8", ["const:5d052c:8", "const:4:8"]]
- 005d052c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d2758 ["INT_ADD", "register:40f0:8", ["const:5d2758:8", "const:4:8"]]
+ 005d2758 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d052c bytes 2d231a94
+ 005d2758 bytes ea281a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17da17af722d2cc2561a2492b6458dd2"></a>

### [`005d05d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md) → [`005d27fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d27fc.md) FUN_005d27fc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d03ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d2618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2618.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md#insn-005d0690) · [`005d06a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md#insn-005d06a0)
- 新版 [`005d28bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d27fc.md#insn-005d28bc) · [`005d28cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d27fc.md#insn-005d28cc)

~~~diff
- 005d0690 ["INT_ADD", "register:40f0:8", ["const:5d0690:8", "const:4:8"]]
- 005d0690 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d28bc ["INT_ADD", "register:40f0:8", ["const:5d28bc:8", "const:4:8"]]
+ 005d28bc ["CALL", null, ["callee:00c5cb00:8"]]
- 005d0690 bytes d4221a94
+ 005d28bc bytes 91281a94
- 005d06a0 ["INT_ADD", "register:40f0:8", ["const:5d06a0:8", "const:4:8"]]
- 005d06a0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d28cc ["INT_ADD", "register:40f0:8", ["const:5d28cc:8", "const:4:8"]]
+ 005d28cc ["CALL", null, ["callee:00c5cb00:8"]]
- 005d06a0 bytes d0221a94
+ 005d28cc bytes 8d281a94
~~~


<a id="compare-ec95a92246ece41bd90475def84c54a3"></a>

### [`005d06f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md) → [`005d2920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2920.md) FUN_005d2920

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md#insn-005d0730) · [`005d0740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md#insn-005d0740)
- 新版 [`005d295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2920.md#insn-005d295c) · [`005d296c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2920.md#insn-005d296c)

~~~diff
- 005d0730 ["INT_ADD", "register:40f0:8", ["const:5d0730:8", "const:4:8"]]
- 005d0730 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d295c ["INT_ADD", "register:40f0:8", ["const:5d295c:8", "const:4:8"]]
+ 005d295c ["CALL", null, ["callee:00c5cb00:8"]]
- 005d0730 bytes ac221a94
+ 005d295c bytes 69281a94
- 005d0740 ["INT_ADD", "register:40f0:8", ["const:5d0740:8", "const:4:8"]]
- 005d0740 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d296c ["INT_ADD", "register:40f0:8", ["const:5d296c:8", "const:4:8"]]
+ 005d296c ["CALL", null, ["callee:00c5cb00:8"]]
- 005d0740 bytes a8221a94
+ 005d296c bytes 65281a94
~~~


<a id="compare-b2d0022c2b0872343ffc244ae8b678bb"></a>

### [`005d0784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md) → [`005d29b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d29b0.md) FUN_005d29b0

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d00fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d00fc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d2328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2328.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d082c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d082c) · [`005d08c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d08c8) · [`005d0908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d0908)
- 新版 [`005d2a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d29b0.md#insn-005d2a58) · [`005d2af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d29b0.md#insn-005d2af4) · [`005d2b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d29b0.md#insn-005d2b34)

~~~diff
- 005d082c ["INT_ADD", "register:40f0:8", ["const:5d082c:8", "const:4:8"]]
- 005d082c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d2a58 ["INT_ADD", "register:40f0:8", ["const:5d2a58:8", "const:4:8"]]
+ 005d2a58 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d082c bytes 65221a94
+ 005d2a58 bytes 22281a94
- 005d08c8 ["INT_ADD", "register:40f0:8", ["const:5d08c8:8", "const:4:8"]]
- 005d08c8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d2af4 ["INT_ADD", "register:40f0:8", ["const:5d2af4:8", "const:4:8"]]
+ 005d2af4 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d08c8 bytes 9a221a94
+ 005d2af4 bytes 57281a94
- 005d0908 ["INT_ADD", "register:40f0:8", ["const:5d0908:8", "const:4:8"]]
- 005d0908 ["CALL", null, ["callee:005d2328:8"]]
+ 005d2b34 ["INT_ADD", "register:40f0:8", ["const:5d2b34:8", "const:4:8"]]
+ 005d2b34 ["CALL", null, ["callee:005d2328:8"]]
- 005d0908 bytes fdfdff97
+ 005d2b34 bytes fdfdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a6373db68bff1ba8842e6f33eeb5edf"></a>

### [`005d0910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md) → [`005d2b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2b3c.md) FUN_005d2b3c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d873c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d873c.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d2c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c68.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d0988) · [`005d09ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d09ac) · [`005d09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d09d8)
- 新版 [`005d2bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2b3c.md#insn-005d2bb4) · [`005d2bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2b3c.md#insn-005d2bd8) · [`005d2c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2b3c.md#insn-005d2c04)

~~~diff
- 005d0988 ["INT_ADD", "register:40f0:8", ["const:5d0988:8", "const:4:8"]]
- 005d0988 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d2bb4 ["INT_ADD", "register:40f0:8", ["const:5d2bb4:8", "const:4:8"]]
+ 005d2bb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0988 bytes 0e221a94
+ 005d2bb4 bytes cb271a94
- 005d09ac ["INT_ADD", "register:40f0:8", ["const:5d09ac:8", "const:4:8"]]
- 005d09ac ["CALL", null, ["callee:00c5cce0:8"]]
+ 005d2bd8 ["INT_ADD", "register:40f0:8", ["const:5d2bd8:8", "const:4:8"]]
+ 005d2bd8 ["CALL", null, ["callee:00c5cce0:8"]]
- 005d09ac bytes 85221a94
+ 005d2bd8 bytes 42281a94
- 005d09d8 ["INT_ADD", "register:40f0:8", ["const:5d09d8:8", "const:4:8"]]
- 005d09d8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 005d2c04 ["INT_ADD", "register:40f0:8", ["const:5d2c04:8", "const:4:8"]]
+ 005d2c04 ["CALL", null, ["callee:00c5cce0:8"]]
- 005d09d8 bytes 7a221a94
+ 005d2c04 bytes 37281a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22c6276d2532d03aa1f408a40d54e0f9"></a>

### [`005d0a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md) → [`005d2c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c7c.md) FUN_005d2c7c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) [`005d5a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5a48.md) [`005d5e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5e68.md) · 呼出先 7件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d1d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1d00.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 3件 [`005d0f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0f90.md) [`005d7c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7c74.md) [`005d8094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d8094.md) · 呼出先 7件 [`005d3dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3dd0.md) [`005d3f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3f2c.md) [`005d51e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d51e4.md) [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0aa4) · [`005d0ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0ac8) · [`005d0b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0b04)
- 新版 [`005d2cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c7c.md#insn-005d2cd0) · [`005d2cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c7c.md#insn-005d2cf4) · [`005d2d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c7c.md#insn-005d2d30)

~~~diff
- 005d0aa4 ["INT_ADD", "register:40f0:8", ["const:5d0aa4:8", "const:4:8"]]
- 005d0aa4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d2cd0 ["INT_ADD", "register:40f0:8", ["const:5d2cd0:8", "const:4:8"]]
+ 005d2cd0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0aa4 bytes c7211a94
+ 005d2cd0 bytes 84271a94
- 005d0ac8 ["INT_ADD", "register:40f0:8", ["const:5d0ac8:8", "const:4:8"]]
- 005d0ac8 ["CALL", null, ["callee:005d3f2c:8"]]
+ 005d2cf4 ["INT_ADD", "register:40f0:8", ["const:5d2cf4:8", "const:4:8"]]
+ 005d2cf4 ["CALL", null, ["callee:005d3f2c:8"]]
- 005d0ac8 bytes 8e040094
+ 005d2cf4 bytes 8e040094
- 005d0b04 ["INT_ADD", "register:40f0:8", ["const:5d0b04:8", "const:4:8"]]
- 005d0b04 ["CALL", null, ["callee:005d3dd0:8"]]
+ 005d2d30 ["INT_ADD", "register:40f0:8", ["const:5d2d30:8", "const:4:8"]]
+ 005d2d30 ["CALL", null, ["callee:005d3dd0:8"]]
- 005d0b04 bytes 28040094
+ 005d2d30 bytes 28040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17a58bd792548bc2e3581953dcb34d34"></a>

### [`005d0bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0bf0.md) → [`005d2e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2e1c.md) FUN_005d2e1c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 1件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md)
- 新版 呼出元 1件 [`005d0f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0f90.md) · 呼出先 1件 [`005d34e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d34e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0bf0.md#insn-005d0c40)
- 新版 [`005d2e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2e1c.md#insn-005d2e6c)

~~~diff
- 005d0c40 ["INT_ADD", "register:40f0:8", ["const:5d0c40:8", "const:4:8"]]
- 005d0c40 ["CALL", null, ["callee:005d34e4:8"]]
+ 005d2e6c ["INT_ADD", "register:40f0:8", ["const:5d2e6c:8", "const:4:8"]]
+ 005d2e6c ["CALL", null, ["callee:005d34e4:8"]]
- 005d0c40 bytes 9e010094
+ 005d2e6c bytes 9e010094
~~~


<a id="compare-4ecc283d381e7e3d29887c0ae4d42f53"></a>

### [`005d0cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md) → [`005d2f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2f18.md) FUN_005d2f18

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 3件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`005d13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d13f8.md) [`005d1444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1444.md)
- 新版 呼出元 1件 [`005d0f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0f90.md) · 呼出先 3件 [`005d34e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d34e4.md) [`005d3624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3624.md) [`005d3670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0d10) · [`005d0d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0d9c) · [`005d0db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0db0)
- 新版 [`005d2f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2f18.md#insn-005d2f3c) · [`005d2fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2f18.md#insn-005d2fc8) · [`005d2fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2f18.md#insn-005d2fdc)

~~~diff
- 005d0d10 ["INT_ADD", "register:40f0:8", ["const:5d0d10:8", "const:4:8"]]
- 005d0d10 ["CALL", null, ["callee:005d34e4:8"]]
+ 005d2f3c ["INT_ADD", "register:40f0:8", ["const:5d2f3c:8", "const:4:8"]]
+ 005d2f3c ["CALL", null, ["callee:005d34e4:8"]]
- 005d0d10 bytes 6a010094
+ 005d2f3c bytes 6a010094
- 005d0d9c ["INT_ADD", "register:40f0:8", ["const:5d0d9c:8", "const:4:8"]]
- 005d0d9c ["CALL", null, ["callee:005d3670:8"]]
+ 005d2fc8 ["INT_ADD", "register:40f0:8", ["const:5d2fc8:8", "const:4:8"]]
+ 005d2fc8 ["CALL", null, ["callee:005d3670:8"]]
- 005d0d9c bytes aa010094
+ 005d2fc8 bytes aa010094
- 005d0db0 ["INT_ADD", "register:40f0:8", ["const:5d0db0:8", "const:4:8"]]
- 005d0db0 ["CALL", null, ["callee:005d3624:8"]]
+ 005d2fdc ["INT_ADD", "register:40f0:8", ["const:5d2fdc:8", "const:4:8"]]
+ 005d2fdc ["CALL", null, ["callee:005d3624:8"]]
- 005d0db0 bytes 92010094
+ 005d2fdc bytes 92010094
~~~


<a id="compare-63d2a864960ec1e3eab68c64363bb293"></a>

### [`005d0db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md) → [`005d2fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2fe0.md) FUN_005d2fe0

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 3件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d1d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1d00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005d0f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d0f90.md) · 呼出先 3件 [`005d3dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3dd0.md) [`005d3f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3f2c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0dfc) · [`005d0e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0e20) · [`005d0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0e44)
- 新版 [`005d3028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2fe0.md#insn-005d3028) · [`005d304c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2fe0.md#insn-005d304c) · [`005d3070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2fe0.md#insn-005d3070)

~~~diff
- 005d0dfc ["INT_ADD", "register:40f0:8", ["const:5d0dfc:8", "const:4:8"]]
- 005d0dfc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d3028 ["INT_ADD", "register:40f0:8", ["const:5d3028:8", "const:4:8"]]
+ 005d3028 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0dfc bytes f1201a94
+ 005d3028 bytes ae261a94
- 005d0e20 ["INT_ADD", "register:40f0:8", ["const:5d0e20:8", "const:4:8"]]
- 005d0e20 ["CALL", null, ["callee:005d3f2c:8"]]
+ 005d304c ["INT_ADD", "register:40f0:8", ["const:5d304c:8", "const:4:8"]]
+ 005d304c ["CALL", null, ["callee:005d3f2c:8"]]
- 005d0e20 bytes b8030094
+ 005d304c bytes b8030094
- 005d0e44 ["INT_ADD", "register:40f0:8", ["const:5d0e44:8", "const:4:8"]]
- 005d0e44 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d3070 ["INT_ADD", "register:40f0:8", ["const:5d3070:8", "const:4:8"]]
+ 005d3070 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d0e44 bytes df201a94
+ 005d3070 bytes 9c261a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d63a87dc4ee7226a9268bcd7a80631c"></a>

### [`005d1878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md) → [`005d3aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3aa4.md) FUN_005d3aa4

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d18f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md#insn-005d18f8) · [`005d1918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md#insn-005d1918)
- 新版 [`005d3b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3aa4.md#insn-005d3b24) · [`005d3b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3aa4.md#insn-005d3b44)

~~~diff
- 005d18f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d18f8 ["INT_ADD", "register:40f0:8", ["const:5d18f8:8", "const:4:8"]]
- 005d18f8 ["CALLIND", null, ["register:0:8"]]
+ 005d3b24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d3b24 ["INT_ADD", "register:40f0:8", ["const:5d3b24:8", "const:4:8"]]
+ 005d3b24 ["CALLIND", null, ["register:0:8"]]
- 005d18f8 bytes 20013fd6
+ 005d3b24 bytes 20013fd6
- 005d1918 ["COPY", "register:0:8", ["register:4050:8"]]
- 005d1918 ["INT_ADD", "register:40f0:8", ["const:5d1918:8", "const:4:8"]]
- 005d1918 ["CALLIND", null, ["register:0:8"]]
+ 005d3b44 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005d3b44 ["INT_ADD", "register:40f0:8", ["const:5d3b44:8", "const:4:8"]]
+ 005d3b44 ["CALLIND", null, ["register:0:8"]]
- 005d1918 bytes 40013fd6
+ 005d3b44 bytes 40013fd6
~~~


<a id="compare-bdc97a7e3319028dea3c026ee1b84769"></a>

### [`005d2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md) → [`005d4c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4c3c.md) FUN_005d4c3c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005d42dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d42dc.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2a94) · [`005d2abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2abc) · [`005d2af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2af8)
- 新版 [`005d4cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4c3c.md#insn-005d4cc0) · [`005d4ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4c3c.md#insn-005d4ce8) · [`005d4d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4c3c.md#insn-005d4d24)

~~~diff
- 005d2a94 ["INT_ADD", "register:40f0:8", ["const:5d2a94:8", "const:4:8"]]
- 005d2a94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d4cc0 ["INT_ADD", "register:40f0:8", ["const:5d4cc0:8", "const:4:8"]]
+ 005d4cc0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d2a94 bytes cb191a94
+ 005d4cc0 bytes 881f1a94
- 005d2abc ["INT_ADD", "register:40f0:8", ["const:5d2abc:8", "const:4:8"]]
- 005d2abc ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d4ce8 ["INT_ADD", "register:40f0:8", ["const:5d4ce8:8", "const:4:8"]]
+ 005d4ce8 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d2abc bytes 1d1a1a94
+ 005d4ce8 bytes da1f1a94
- 005d2af8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d2af8 ["INT_ADD", "register:40f0:8", ["const:5d2af8:8", "const:4:8"]]
- 005d2af8 ["CALLIND", null, ["register:0:8"]]
+ 005d4d24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d4d24 ["INT_ADD", "register:40f0:8", ["const:5d4d24:8", "const:4:8"]]
+ 005d4d24 ["CALLIND", null, ["register:0:8"]]
- 005d2af8 bytes 20013fd6
+ 005d4d24 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4a3da0411a043ff0874483982cca8ba"></a>

### [`005d2b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md) → [`005d4dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4dac.md) FUN_005d4dac

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005d42dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d42dc.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c04) · [`005d2c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c2c) · [`005d2c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c6c)
- 新版 [`005d4e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4dac.md#insn-005d4e30) · [`005d4e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4dac.md#insn-005d4e58) · [`005d4e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d4dac.md#insn-005d4e98)

~~~diff
- 005d2c04 ["INT_ADD", "register:40f0:8", ["const:5d2c04:8", "const:4:8"]]
- 005d2c04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d4e30 ["INT_ADD", "register:40f0:8", ["const:5d4e30:8", "const:4:8"]]
+ 005d4e30 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d2c04 bytes 6f191a94
+ 005d4e30 bytes 2c1f1a94
- 005d2c2c ["INT_ADD", "register:40f0:8", ["const:5d2c2c:8", "const:4:8"]]
- 005d2c2c ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d4e58 ["INT_ADD", "register:40f0:8", ["const:5d4e58:8", "const:4:8"]]
+ 005d4e58 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d2c2c bytes c1191a94
+ 005d4e58 bytes 7e1f1a94
- 005d2c6c ["INT_ADD", "register:40f0:8", ["const:5d2c6c:8", "const:4:8"]]
- 005d2c6c ["CALL", null, ["callee:00c5f450:8"]]
+ 005d4e98 ["INT_ADD", "register:40f0:8", ["const:5d4e98:8", "const:4:8"]]
+ 005d4e98 ["CALL", null, ["callee:00c5f450:8"]]
- 005d2c6c bytes b1231a94
+ 005d4e98 bytes 6e291a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fca344370bcc214573c42a522fa9b1ed"></a>

### [`005d2de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md) → [`005d5010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5010.md) FUN_005d5010

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005d42dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d4/005d42dc.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2e68) · [`005d2e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2e90) · [`005d2ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2ecc)
- 新版 [`005d5094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5010.md#insn-005d5094) · [`005d50bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5010.md#insn-005d50bc) · [`005d50f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5010.md#insn-005d50f8)

~~~diff
- 005d2e68 ["INT_ADD", "register:40f0:8", ["const:5d2e68:8", "const:4:8"]]
- 005d2e68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d5094 ["INT_ADD", "register:40f0:8", ["const:5d5094:8", "const:4:8"]]
+ 005d5094 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d2e68 bytes d6181a94
+ 005d5094 bytes 931e1a94
- 005d2e90 ["INT_ADD", "register:40f0:8", ["const:5d2e90:8", "const:4:8"]]
- 005d2e90 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d50bc ["INT_ADD", "register:40f0:8", ["const:5d50bc:8", "const:4:8"]]
+ 005d50bc ["CALL", null, ["callee:00c5cc50:8"]]
- 005d2e90 bytes 28191a94
+ 005d50bc bytes e51e1a94
- 005d2ecc ["COPY", "register:0:8", ["register:4048:8"]]
- 005d2ecc ["INT_ADD", "register:40f0:8", ["const:5d2ecc:8", "const:4:8"]]
- 005d2ecc ["CALLIND", null, ["register:0:8"]]
+ 005d50f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d50f8 ["INT_ADD", "register:40f0:8", ["const:5d50f8:8", "const:4:8"]]
+ 005d50f8 ["CALLIND", null, ["register:0:8"]]
- 005d2ecc bytes 20013fd6
+ 005d50f8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5acb3e491aea72fb1efb54614ae7d130"></a>

### [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) → [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) FUN_005d5230

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d0a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md) · 呼出先 14件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md)
- 新版 呼出元 1件 [`005d2c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2c7c.md) · 呼出先 14件 [`005d3dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3dd0.md) [`005d51e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d51e4.md) [`005d5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md) [`005d598c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md) [`005d5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d30a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d30a0) · [`005d310c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d310c) · [`005d316c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d316c)
- 新版 [`005d52cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md#insn-005d52cc) · [`005d5338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md#insn-005d5338) · [`005d5398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md#insn-005d5398)

~~~diff
- 005d30a0 ["INT_ADD", "register:40f0:8", ["const:5d30a0:8", "const:4:8"]]
- 005d30a0 ["CALL", null, ["callee:005d5700:8"]]
+ 005d52cc ["INT_ADD", "register:40f0:8", ["const:5d52cc:8", "const:4:8"]]
+ 005d52cc ["CALL", null, ["callee:005d5700:8"]]
- 005d30a0 bytes 0d010094
+ 005d52cc bytes 0d010094
- 005d310c ["INT_ADD", "register:40f0:8", ["const:5d310c:8", "const:4:8"]]
- 005d310c ["CALL", null, ["callee:005d598c:8"]]
+ 005d5338 ["INT_ADD", "register:40f0:8", ["const:5d5338:8", "const:4:8"]]
+ 005d5338 ["CALL", null, ["callee:005d598c:8"]]
- 005d310c bytes 95010094
+ 005d5338 bytes 95010094
- 005d316c ["INT_ADD", "register:40f0:8", ["const:5d316c:8", "const:4:8"]]
- 005d316c ["CALL", null, ["callee:005d5bcc:8"]]
+ 005d5398 ["INT_ADD", "register:40f0:8", ["const:5d5398:8", "const:4:8"]]
+ 005d5398 ["CALL", null, ["callee:005d5bcc:8"]]
- 005d316c bytes 0d020094
+ 005d5398 bytes 0d020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb37b364c67e200f3c537c3cf01bb250"></a>

### [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) → [`005d5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md) FUN_005d5700

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md)
- 新版 呼出元 1件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`005d3dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3dd0.md) [`005d51e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d51e4.md) [`005d6284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6284.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d3564) · [`005d359c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d359c) · [`005d3618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d3618)
- 新版 [`005d5790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md#insn-005d5790) · [`005d57c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md#insn-005d57c8) · [`005d5844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md#insn-005d5844)

~~~diff
- 005d3564 ["INT_ADD", "register:40f0:8", ["const:5d3564:8", "const:4:8"]]
- 005d3564 ["CALL", null, ["callee:005d64dc:8"]]
+ 005d5790 ["INT_ADD", "register:40f0:8", ["const:5d5790:8", "const:4:8"]]
+ 005d5790 ["CALL", null, ["callee:005d64dc:8"]]
- 005d3564 bytes 53030094
+ 005d5790 bytes 53030094
- 005d359c ["INT_ADD", "register:40f0:8", ["const:5d359c:8", "const:4:8"]]
- 005d359c ["CALL", null, ["callee:005d6740:8"]]
+ 005d57c8 ["INT_ADD", "register:40f0:8", ["const:5d57c8:8", "const:4:8"]]
+ 005d57c8 ["CALL", null, ["callee:005d6740:8"]]
- 005d359c bytes de030094
+ 005d57c8 bytes de030094
- 005d3618 ["INT_ADD", "register:40f0:8", ["const:5d3618:8", "const:4:8"]]
- 005d3618 ["CALL", null, ["callee:005d3dd0:8"]]
+ 005d5844 ["INT_ADD", "register:40f0:8", ["const:5d5844:8", "const:4:8"]]
+ 005d5844 ["CALL", null, ["callee:005d3dd0:8"]]
- 005d3618 bytes 63f9ff97
+ 005d5844 bytes 63f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dbb4ba30ea3e6233abba2d134cce238"></a>

### [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) → [`005d598c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md) FUN_005d598c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 5件 [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4264.md) [`005d42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) · 呼出先 5件 [`005d51e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d51e4.md) [`005d6490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6490.md) [`005d64dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d64dc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d37e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d37e0) · [`005d37f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d37f0) · [`005d3860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d3860)
- 新版 [`005d5a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md#insn-005d5a0c) · [`005d5a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md#insn-005d5a1c) · [`005d5a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md#insn-005d5a8c)

~~~diff
- 005d37e0 ["INT_ADD", "register:40f0:8", ["const:5d37e0:8", "const:4:8"]]
- 005d37e0 ["CALL", null, ["callee:005d64dc:8"]]
+ 005d5a0c ["INT_ADD", "register:40f0:8", ["const:5d5a0c:8", "const:4:8"]]
+ 005d5a0c ["CALL", null, ["callee:005d64dc:8"]]
- 005d37e0 bytes b4020094
+ 005d5a0c bytes b4020094
- 005d37f0 ["INT_ADD", "register:40f0:8", ["const:5d37f0:8", "const:4:8"]]
- 005d37f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d5a1c ["INT_ADD", "register:40f0:8", ["const:5d5a1c:8", "const:4:8"]]
+ 005d5a1c ["CALL", null, ["callee:00c5cb00:8"]]
- 005d37f0 bytes 7c161a94
+ 005d5a1c bytes 391c1a94
- 005d3860 ["INT_ADD", "register:40f0:8", ["const:5d3860:8", "const:4:8"]]
- 005d3860 ["CALL", null, ["callee:005d51e4:8"]]
+ 005d5a8c ["INT_ADD", "register:40f0:8", ["const:5d5a8c:8", "const:4:8"]]
+ 005d5a8c ["CALL", null, ["callee:005d51e4:8"]]
- 005d3860 bytes d6fdff97
+ 005d5a8c bytes d6fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b817306128ca90a9f23d9693c3ea487"></a>

### [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) → [`005d5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md) FUN_005d5aa8

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 5件 [`005d0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0ca0.md) [`005d0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md) [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md) [`00c5bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb10.md)
- 新版 呼出元 1件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) · 呼出先 5件 [`005d2ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2ecc.md) [`005d31e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d31e4.md) [`005d3dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3dd0.md) [`005d6b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6b48.md) [`00c5f430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d390c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d390c) · [`005d3938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d3938) · [`005d3948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d3948)
- 新版 [`005d5b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md#insn-005d5b38) · [`005d5b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md#insn-005d5b64) · [`005d5b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md#insn-005d5b74)

~~~diff
- 005d390c ["INT_ADD", "register:40f0:8", ["const:5d390c:8", "const:4:8"]]
- 005d390c ["CALL", null, ["callee:005d6b48:8"]]
+ 005d5b38 ["INT_ADD", "register:40f0:8", ["const:5d5b38:8", "const:4:8"]]
+ 005d5b38 ["CALL", null, ["callee:005d6b48:8"]]
- 005d390c bytes 04040094
+ 005d5b38 bytes 04040094
- 005d3938 ["INT_ADD", "register:40f0:8", ["const:5d3938:8", "const:4:8"]]
- 005d3938 ["CALL", null, ["callee:005d3dd0:8"]]
+ 005d5b64 ["INT_ADD", "register:40f0:8", ["const:5d5b64:8", "const:4:8"]]
+ 005d5b64 ["CALL", null, ["callee:005d3dd0:8"]]
- 005d3938 bytes 9bf8ff97
+ 005d5b64 bytes 9bf8ff97
- 005d3948 ["INT_ADD", "register:40f0:8", ["const:5d3948:8", "const:4:8"]]
- 005d3948 ["CALL", null, ["callee:00c5f430:8"]]
+ 005d5b74 ["INT_ADD", "register:40f0:8", ["const:5d5b74:8", "const:4:8"]]
+ 005d5b74 ["CALL", null, ["callee:00c5f430:8"]]
- 005d3948 bytes 72201a94
+ 005d5b74 bytes 2f261a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e8fb37e87a1391d8d9877a3c346f85e"></a>

### [`005d39a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md) → [`005d5bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5bcc.md) FUN_005d5bcc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) · 呼出先 3件 [`005d0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0ca0.md) [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`00c5bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb10.md)
- 新版 呼出元 2件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) [`005d81bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d81bc.md) · 呼出先 3件 [`005d2ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2ecc.md) [`005d34e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d34e4.md) [`00c5f430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3a9c) · [`005d3b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3b48) · [`005d3b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3b60)
- 新版 [`005d5cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5bcc.md#insn-005d5cc8) · [`005d5d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5bcc.md#insn-005d5d74) · [`005d5d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5bcc.md#insn-005d5d8c)

~~~diff
- 005d3a9c ["INT_ADD", "register:40f0:8", ["const:5d3a9c:8", "const:4:8"]]
- 005d3a9c ["CALL", null, ["callee:00c5f430:8"]]
+ 005d5cc8 ["INT_ADD", "register:40f0:8", ["const:5d5cc8:8", "const:4:8"]]
+ 005d5cc8 ["CALL", null, ["callee:00c5f430:8"]]
- 005d3a9c bytes 1d201a94
+ 005d5cc8 bytes da251a94
- 005d3b48 ["INT_ADD", "register:40f0:8", ["const:5d3b48:8", "const:4:8"]]
- 005d3b48 ["CALL", null, ["callee:005d34e4:8"]]
+ 005d5d74 ["INT_ADD", "register:40f0:8", ["const:5d5d74:8", "const:4:8"]]
+ 005d5d74 ["CALL", null, ["callee:005d34e4:8"]]
- 005d3b48 bytes dcf5ff97
+ 005d5d74 bytes dcf5ff97
- 005d3b60 ["INT_ADD", "register:40f0:8", ["const:5d3b60:8", "const:4:8"]]
- 005d3b60 ["CALL", null, ["callee:00c5f430:8"]]
+ 005d5d8c ["INT_ADD", "register:40f0:8", ["const:5d5d8c:8", "const:4:8"]]
+ 005d5d8c ["CALL", null, ["callee:00c5f430:8"]]
- 005d3b60 bytes ec1f1a94
+ 005d5d8c bytes a9251a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12fe222b61646968267f55a17d35e498"></a>

### [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) → [`005d5db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md) FUN_005d5db4

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 7件 [`004ec5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md) [`005d4a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md) [`005d4c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c3c.md) [`005d4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) · 呼出先 7件 [`004ee7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee7f8.md) [`005d6ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6ca4.md) [`005d6e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6e68.md) [`005d6eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6eb4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3c08) · [`005d3c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3c84) · [`005d3d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3d20)
- 新版 [`005d5e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md#insn-005d5e34) · [`005d5eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md#insn-005d5eb0) · [`005d5f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md#insn-005d5f4c)

~~~diff
- 005d3c08 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3c08 ["INT_ADD", "register:40f0:8", ["const:5d3c08:8", "const:4:8"]]
- 005d3c08 ["CALLIND", null, ["register:0:8"]]
+ 005d5e34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d5e34 ["INT_ADD", "register:40f0:8", ["const:5d5e34:8", "const:4:8"]]
+ 005d5e34 ["CALLIND", null, ["register:0:8"]]
- 005d3c08 bytes 00013fd6
+ 005d5e34 bytes 00013fd6
- 005d3c84 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3c84 ["INT_ADD", "register:40f0:8", ["const:5d3c84:8", "const:4:8"]]
- 005d3c84 ["CALLIND", null, ["register:0:8"]]
+ 005d5eb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d5eb0 ["INT_ADD", "register:40f0:8", ["const:5d5eb0:8", "const:4:8"]]
+ 005d5eb0 ["CALLIND", null, ["register:0:8"]]
- 005d3c84 bytes 00013fd6
+ 005d5eb0 bytes 00013fd6
- 005d3d20 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3d20 ["INT_ADD", "register:40f0:8", ["const:5d3d20:8", "const:4:8"]]
- 005d3d20 ["CALLIND", null, ["register:0:8"]]
+ 005d5f4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d5f4c ["INT_ADD", "register:40f0:8", ["const:5d5f4c:8", "const:4:8"]]
+ 005d5f4c ["CALLIND", null, ["register:0:8"]]
- 005d3d20 bytes 00013fd6
+ 005d5f4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88e41db3af694b6baee02b403b747820"></a>

### [`005d4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md) → [`005d6284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6284.md) FUN_005d6284

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d4e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4e3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) [`005d5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d7068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7068.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d408c) · [`005d40a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d40a8) · [`005d4160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d4160)
- 新版 [`005d62b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6284.md#insn-005d62b8) · [`005d62d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6284.md#insn-005d62d4) · [`005d638c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6284.md#insn-005d638c)

~~~diff
- 005d408c ["COPY", "register:0:8", ["register:4040:8"]]
- 005d408c ["INT_ADD", "register:40f0:8", ["const:5d408c:8", "const:4:8"]]
- 005d408c ["CALLIND", null, ["register:0:8"]]
+ 005d62b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d62b8 ["INT_ADD", "register:40f0:8", ["const:5d62b8:8", "const:4:8"]]
+ 005d62b8 ["CALLIND", null, ["register:0:8"]]
- 005d408c bytes 00013fd6
+ 005d62b8 bytes 00013fd6
- 005d40a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d40a8 ["INT_ADD", "register:40f0:8", ["const:5d40a8:8", "const:4:8"]]
- 005d40a8 ["CALLIND", null, ["register:0:8"]]
+ 005d62d4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d62d4 ["INT_ADD", "register:40f0:8", ["const:5d62d4:8", "const:4:8"]]
+ 005d62d4 ["CALLIND", null, ["register:0:8"]]
- 005d40a8 bytes 20013fd6
+ 005d62d4 bytes 20013fd6
- 005d4160 ["INT_ADD", "register:40f0:8", ["const:5d4160:8", "const:4:8"]]
- 005d4160 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d638c ["INT_ADD", "register:40f0:8", ["const:5d638c:8", "const:4:8"]]
+ 005d638c ["CALL", null, ["callee:00c5cae0:8"]]
- 005d4160 bytes 18141a94
+ 005d638c bytes d5191a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ca27d66e22a39c304921d8ddc0574ae"></a>

### [`005d42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md) → [`005d64dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d64dc.md) FUN_005d64dc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`005d5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md) [`005d598c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d598c.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d4334) · [`005d435c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d435c) · [`005d439c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d439c)
- 新版 [`005d6560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d64dc.md#insn-005d6560) · [`005d6588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d64dc.md#insn-005d6588) · [`005d65c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d64dc.md#insn-005d65c8)

~~~diff
- 005d4334 ["INT_ADD", "register:40f0:8", ["const:5d4334:8", "const:4:8"]]
- 005d4334 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6560 ["INT_ADD", "register:40f0:8", ["const:5d6560:8", "const:4:8"]]
+ 005d6560 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d4334 bytes a3131a94
+ 005d6560 bytes 60191a94
- 005d435c ["INT_ADD", "register:40f0:8", ["const:5d435c:8", "const:4:8"]]
- 005d435c ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d6588 ["INT_ADD", "register:40f0:8", ["const:5d6588:8", "const:4:8"]]
+ 005d6588 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d435c bytes f5131a94
+ 005d6588 bytes b2191a94
- 005d439c ["INT_ADD", "register:40f0:8", ["const:5d439c:8", "const:4:8"]]
- 005d439c ["CALL", null, ["callee:00c5f450:8"]]
+ 005d65c8 ["INT_ADD", "register:40f0:8", ["const:5d65c8:8", "const:4:8"]]
+ 005d65c8 ["CALL", null, ["callee:00c5f450:8"]]
- 005d439c bytes e51d1a94
+ 005d65c8 bytes a2231a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b67b1723f8ed8f952c38e2060730f6f"></a>

### [`005d4514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md) → [`005d6740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6740.md) FUN_005d6740

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005d5700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5700.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d45e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d45e4) · [`005d4650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d4650) · [`005d46ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d46ac)
- 新版 [`005d6810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6740.md#insn-005d6810) · [`005d687c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6740.md#insn-005d687c) · [`005d68d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6740.md#insn-005d68d8)

~~~diff
- 005d45e4 ["INT_ADD", "register:40f0:8", ["const:5d45e4:8", "const:4:8"]]
- 005d45e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6810 ["INT_ADD", "register:40f0:8", ["const:5d6810:8", "const:4:8"]]
+ 005d6810 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d45e4 bytes f7121a94
+ 005d6810 bytes b4181a94
- 005d4650 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d4650 ["INT_ADD", "register:40f0:8", ["const:5d4650:8", "const:4:8"]]
- 005d4650 ["CALLIND", null, ["register:0:8"]]
+ 005d687c ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d687c ["INT_ADD", "register:40f0:8", ["const:5d687c:8", "const:4:8"]]
+ 005d687c ["CALLIND", null, ["register:0:8"]]
- 005d4650 bytes 20013fd6
+ 005d687c bytes 20013fd6
- 005d46ac ["INT_ADD", "register:40f0:8", ["const:5d46ac:8", "const:4:8"]]
- 005d46ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d68d8 ["INT_ADD", "register:40f0:8", ["const:5d68d8:8", "const:4:8"]]
+ 005d68d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d46ac bytes cd121a94
+ 005d68d8 bytes 8a181a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c4d88b9caa23ea481ea1dda423cc23a"></a>

### [`005d4788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md) → [`005d69b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d69b4.md) FUN_005d69b4

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005d5230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5230.md) · 呼出先 6件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d480c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d480c) · [`005d4834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d4834) · [`005d486c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d486c)
- 新版 [`005d6a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d69b4.md#insn-005d6a38) · [`005d6a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d69b4.md#insn-005d6a60) · [`005d6a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d69b4.md#insn-005d6a98)

~~~diff
- 005d480c ["INT_ADD", "register:40f0:8", ["const:5d480c:8", "const:4:8"]]
- 005d480c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6a38 ["INT_ADD", "register:40f0:8", ["const:5d6a38:8", "const:4:8"]]
+ 005d6a38 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d480c bytes 6d121a94
+ 005d6a38 bytes 2a181a94
- 005d4834 ["INT_ADD", "register:40f0:8", ["const:5d4834:8", "const:4:8"]]
- 005d4834 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005d6a60 ["INT_ADD", "register:40f0:8", ["const:5d6a60:8", "const:4:8"]]
+ 005d6a60 ["CALL", null, ["callee:00c5cc50:8"]]
- 005d4834 bytes bf121a94
+ 005d6a60 bytes 7c181a94
- 005d486c ["COPY", "register:0:8", ["register:4040:8"]]
- 005d486c ["INT_ADD", "register:40f0:8", ["const:5d486c:8", "const:4:8"]]
- 005d486c ["CALLIND", null, ["register:0:8"]]
+ 005d6a98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d6a98 ["INT_ADD", "register:40f0:8", ["const:5d6a98:8", "const:4:8"]]
+ 005d6a98 ["CALLIND", null, ["register:0:8"]]
- 005d486c bytes 00013fd6
+ 005d6a98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-043483c45035fbd2cd88ced60e8d724e"></a>

### [`005d491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md) → [`005d6b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6b48.md) FUN_005d6b48

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) · 呼出先 4件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005d5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5aa8.md) · 呼出先 4件 [`0044bf58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044b/0044bf58.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d4948) · [`005d49b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d49b4) · [`005d4a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d4a00)
- 新版 [`005d6b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6b48.md#insn-005d6b74) · [`005d6be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6b48.md#insn-005d6be0) · [`005d6c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6b48.md#insn-005d6c2c)

~~~diff
- 005d4948 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d4948 ["INT_ADD", "register:40f0:8", ["const:5d4948:8", "const:4:8"]]
- 005d4948 ["CALLIND", null, ["register:0:8"]]
+ 005d6b74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d6b74 ["INT_ADD", "register:40f0:8", ["const:5d6b74:8", "const:4:8"]]
+ 005d6b74 ["CALLIND", null, ["register:0:8"]]
- 005d4948 bytes 00013fd6
+ 005d6b74 bytes 00013fd6
- 005d49b4 ["INT_ADD", "register:40f0:8", ["const:5d49b4:8", "const:4:8"]]
- 005d49b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6be0 ["INT_ADD", "register:40f0:8", ["const:5d6be0:8", "const:4:8"]]
+ 005d6be0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d49b4 bytes 03121a94
+ 005d6be0 bytes c0171a94
- 005d4a00 ["INT_ADD", "register:40f0:8", ["const:5d4a00:8", "const:4:8"]]
- 005d4a00 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6c2c ["INT_ADD", "register:40f0:8", ["const:5d6c2c:8", "const:4:8"]]
+ 005d6c2c ["CALL", null, ["callee:00c5cae0:8"]]
- 005d4a00 bytes f0111a94
+ 005d6c2c bytes ad171a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6db0410387f565df7811e7e2b1d3abc9"></a>

### [`005d4a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md) → [`005d6ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6ca4.md) FUN_005d6ca4

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005d5db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4b48) · [`005d4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4bb4) · [`005d4bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4bc4)
- 新版 [`005d6d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6ca4.md#insn-005d6d74) · [`005d6de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6ca4.md#insn-005d6de0) · [`005d6df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6ca4.md#insn-005d6df0)

~~~diff
- 005d4b48 ["INT_ADD", "register:40f0:8", ["const:5d4b48:8", "const:4:8"]]
- 005d4b48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6d74 ["INT_ADD", "register:40f0:8", ["const:5d6d74:8", "const:4:8"]]
+ 005d6d74 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d4b48 bytes 9e111a94
+ 005d6d74 bytes 5b171a94
- 005d4bb4 ["COPY", "register:0:8", ["register:4050:8"]]
- 005d4bb4 ["INT_ADD", "register:40f0:8", ["const:5d4bb4:8", "const:4:8"]]
- 005d4bb4 ["CALLIND", null, ["register:0:8"]]
+ 005d6de0 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005d6de0 ["INT_ADD", "register:40f0:8", ["const:5d6de0:8", "const:4:8"]]
+ 005d6de0 ["CALLIND", null, ["register:0:8"]]
- 005d4bb4 bytes 40013fd6
+ 005d6de0 bytes 40013fd6
- 005d4bc4 ["INT_ADD", "register:40f0:8", ["const:5d4bc4:8", "const:4:8"]]
- 005d4bc4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d6df0 ["INT_ADD", "register:40f0:8", ["const:5d6df0:8", "const:4:8"]]
+ 005d6df0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d4bc4 bytes 87111a94
+ 005d6df0 bytes 44171a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80d9187d1a4c77d8d6b61081b83f5deb"></a>

### [`005d4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md) → [`005d6eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6eb4.md) FUN_005d6eb4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d4e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4e28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d5db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d7054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7054.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4d10) · [`005d4dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4dd4) · [`005d4de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4de4)
- 新版 [`005d6f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6eb4.md#insn-005d6f3c) · [`005d7000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6eb4.md#insn-005d7000) · [`005d7010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d6/005d6eb4.md#insn-005d7010)

~~~diff
- 005d4d10 ["INT_ADD", "register:40f0:8", ["const:5d4d10:8", "const:4:8"]]
- 005d4d10 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d6f3c ["INT_ADD", "register:40f0:8", ["const:5d6f3c:8", "const:4:8"]]
+ 005d6f3c ["CALL", null, ["callee:00c5cae0:8"]]
- 005d4d10 bytes 2c111a94
+ 005d6f3c bytes e9161a94
- 005d4dd4 ["INT_ADD", "register:40f0:8", ["const:5d4dd4:8", "const:4:8"]]
- 005d4dd4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d7000 ["INT_ADD", "register:40f0:8", ["const:5d7000:8", "const:4:8"]]
+ 005d7000 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d4dd4 bytes 03111a94
+ 005d7000 bytes c0161a94
- 005d4de4 ["INT_ADD", "register:40f0:8", ["const:5d4de4:8", "const:4:8"]]
- 005d4de4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d7010 ["INT_ADD", "register:40f0:8", ["const:5d7010:8", "const:4:8"]]
+ 005d7010 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d4de4 bytes ff101a94
+ 005d7010 bytes bc161a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fac72b3f0b9ee91fb5dbfc0d0a015cd"></a>

### [`005d5808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md) → [`005d7a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7a34.md) FUN_005d7a34

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005ce100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce100.md) [`005d55fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d55fc.md) · 呼出先 3件 [`005d4f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4f48.md) [`005d5088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5088.md) [`005d50d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d50d4.md)
- 新版 呼出元 2件 [`005d032c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d0/005d032c.md) [`005d7828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7828.md) · 呼出先 3件 [`005d7174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7174.md) [`005d72b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d72b4.md) [`005d7300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5840) · [`005d5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5a24) · [`005d5a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5a3c)
- 新版 [`005d7a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7a34.md#insn-005d7a6c) · [`005d7c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7a34.md#insn-005d7c50) · [`005d7c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7a34.md#insn-005d7c68)

~~~diff
- 005d5840 ["INT_ADD", "register:40f0:8", ["const:5d5840:8", "const:4:8"]]
- 005d5840 ["CALL", null, ["callee:005d7174:8"]]
+ 005d7a6c ["INT_ADD", "register:40f0:8", ["const:5d7a6c:8", "const:4:8"]]
+ 005d7a6c ["CALL", null, ["callee:005d7174:8"]]
- 005d5840 bytes c2fdff97
+ 005d7a6c bytes c2fdff97
- 005d5a24 ["INT_ADD", "register:40f0:8", ["const:5d5a24:8", "const:4:8"]]
- 005d5a24 ["CALL", null, ["callee:005d7300:8"]]
+ 005d7c50 ["INT_ADD", "register:40f0:8", ["const:5d7c50:8", "const:4:8"]]
+ 005d7c50 ["CALL", null, ["callee:005d7300:8"]]
- 005d5a24 bytes acfdff97
+ 005d7c50 bytes acfdff97
- 005d5a3c ["INT_ADD", "register:40f0:8", ["const:5d5a3c:8", "const:4:8"]]
- 005d5a3c ["CALL", null, ["callee:005d7174:8"]]
+ 005d7c68 ["INT_ADD", "register:40f0:8", ["const:5d7c68:8", "const:4:8"]]
+ 005d7c68 ["CALL", null, ["callee:005d7174:8"]]
- 005d5a3c bytes 43fdff97
+ 005d7c68 bytes 43fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-324e2323f47dbebbb40914d99258cd27"></a>

### [`005d5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md) → [`005d7e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7e38.md) FUN_005d7e38

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) · 呼出先 2件 [`005d13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d13f8.md) [`005d1444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1444.md)
- 新版 呼出元 1件 [`005d81bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d81bc.md) · 呼出先 2件 [`005d3624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3624.md) [`005d3670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d3670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md#insn-005d5c4c) · [`005d5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md#insn-005d5c68)
- 新版 [`005d7e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7e38.md#insn-005d7e78) · [`005d7e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7e38.md#insn-005d7e94)

~~~diff
- 005d5c4c ["INT_ADD", "register:40f0:8", ["const:5d5c4c:8", "const:4:8"]]
- 005d5c4c ["CALL", null, ["callee:005d3670:8"]]
+ 005d7e78 ["INT_ADD", "register:40f0:8", ["const:5d7e78:8", "const:4:8"]]
+ 005d7e78 ["CALL", null, ["callee:005d3670:8"]]
- 005d5c4c bytes feedff97
+ 005d7e78 bytes feedff97
- 005d5c68 ["INT_ADD", "register:40f0:8", ["const:5d5c68:8", "const:4:8"]]
- 005d5c68 ["CALL", null, ["callee:005d3624:8"]]
+ 005d7e94 ["INT_ADD", "register:40f0:8", ["const:5d7e94:8", "const:4:8"]]
+ 005d7e94 ["CALL", null, ["callee:005d3624:8"]]
- 005d5c68 bytes e4edff97
+ 005d7e94 bytes e4edff97
~~~


<a id="compare-6147ec03577ca2bc38f7f9ee16802d96"></a>

### [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) → [`005d81bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d81bc.md) FUN_005d81bc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d5e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5e68.md) · 呼出先 3件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`005d39a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md) [`005d5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md)
- 新版 呼出元 1件 [`005d8094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d8094.md) · 呼出先 3件 [`005d34e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d3/005d34e4.md) [`005d5bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5bcc.md) [`005d7e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d7/005d7e38.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md#insn-005d5ffc) · [`005d6044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md#insn-005d6044)
- 新版 [`005d8228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d81bc.md#insn-005d8228) · [`005d8270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d81bc.md#insn-005d8270)

~~~diff
- 005d5ffc ["INT_ADD", "register:40f0:8", ["const:5d5ffc:8", "const:4:8"]]
- 005d5ffc ["CALL", null, ["callee:005d34e4:8"]]
+ 005d8228 ["INT_ADD", "register:40f0:8", ["const:5d8228:8", "const:4:8"]]
+ 005d8228 ["CALL", null, ["callee:005d34e4:8"]]
- 005d5ffc bytes afecff97
+ 005d8228 bytes afecff97
- 005d6044 ["INT_ADD", "register:40f0:8", ["const:5d6044:8", "const:4:8"]]
- 005d6044 ["CALL", null, ["callee:005d7e38:8"]]
+ 005d8270 ["INT_ADD", "register:40f0:8", ["const:5d8270:8", "const:4:8"]]
+ 005d8270 ["CALL", null, ["callee:005d7e38:8"]]
- 005d6044 bytes f2feff97
+ 005d8270 bytes f2feff97
~~~


<a id="compare-04ce39291bea9d691dd53ea195c9c31d"></a>

### [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) → [`005d828c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d828c.md) FUN_005d828c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 4件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005cff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md)
- 新版 呼出元 2件 [`005cf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf71c.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 4件 [`005d1cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d1/005d1cec.md) [`005d2160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2160.md) [`005d873c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d873c.md) [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d60b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d60b8) · [`005d6114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d6114) · [`005d613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d613c)
- 新版 [`005d82e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d828c.md#insn-005d82e4) · [`005d8340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d828c.md#insn-005d8340) · [`005d8368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d828c.md#insn-005d8368)

~~~diff
- 005d60b8 ["INT_ADD", "register:40f0:8", ["const:5d60b8:8", "const:4:8"]]
- 005d60b8 ["CALL", null, ["callee:005d2160:8"]]
+ 005d82e4 ["INT_ADD", "register:40f0:8", ["const:5d82e4:8", "const:4:8"]]
+ 005d82e4 ["CALL", null, ["callee:005d2160:8"]]
- 005d60b8 bytes 9fe7ff97
+ 005d82e4 bytes 9fe7ff97
- 005d6114 ["INT_ADD", "register:40f0:8", ["const:5d6114:8", "const:4:8"]]
- 005d6114 ["CALL", null, ["callee:005d901c:8"]]
+ 005d8340 ["INT_ADD", "register:40f0:8", ["const:5d8340:8", "const:4:8"]]
+ 005d8340 ["CALL", null, ["callee:005d901c:8"]]
- 005d6114 bytes 37030094
+ 005d8340 bytes 37030094
- 005d613c ["INT_ADD", "register:40f0:8", ["const:5d613c:8", "const:4:8"]]
- 005d613c ["CALL", null, ["callee:005d1cec:8"]]
+ 005d8368 ["INT_ADD", "register:40f0:8", ["const:5d8368:8", "const:4:8"]]
+ 005d8368 ["CALL", null, ["callee:005d1cec:8"]]
- 005d613c bytes 61e6ff97
+ 005d8368 bytes 61e6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cc0fc62ff1cca2ac2d4ba0c5dcfa7bd"></a>

### [`005d6354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6354.md) → [`005d8580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d8580.md) FUN_005d8580

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) · 呼出先 1件 [`005d895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d895c.md)
- 新版 呼出元 1件 [`005cf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf71c.md) · 呼出先 1件 [`005dab88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005da/005dab88.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d63b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6354.md#insn-005d63b8)
- 新版 [`005d85e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d8580.md#insn-005d85e4)

~~~diff
- 005d63b8 ["INT_ADD", "register:40f0:8", ["const:5d63b8:8", "const:4:8"]]
- 005d63b8 ["CALL", null, ["callee:005dab88:8"]]
+ 005d85e4 ["INT_ADD", "register:40f0:8", ["const:5d85e4:8", "const:4:8"]]
+ 005d85e4 ["CALL", null, ["callee:005dab88:8"]]
- 005d63b8 bytes 69090094
+ 005d85e4 bytes 69090094
~~~


<a id="compare-35d074517705042636424c8d163ccc1a"></a>

### [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) → [`005d901c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md) FUN_005d901c

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) · 呼出先 13件 [`005d0110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md) [`005d0154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0154.md) [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) [`005d0318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0318.md) [`005d0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md)
- 新版 呼出元 1件 [`005d828c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d828c.md) · 呼出先 13件 [`005d233c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d233c.md) [`005d2380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2380.md) [`005d23cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d23cc.md) [`005d2544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2544.md) [`005d2590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d2/005d2590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d6e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6e90) · [`005d6ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6ea8) · [`005d6eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6eb8)
- 新版 [`005d90bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md#insn-005d90bc) · [`005d90d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md#insn-005d90d4) · [`005d90e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d901c.md#insn-005d90e4)

~~~diff
- 005d6e90 ["INT_ADD", "register:40f0:8", ["const:5d6e90:8", "const:4:8"]]
- 005d6e90 ["CALL", null, ["callee:005d2618:8"]]
+ 005d90bc ["INT_ADD", "register:40f0:8", ["const:5d90bc:8", "const:4:8"]]
+ 005d90bc ["CALL", null, ["callee:005d2618:8"]]
- 005d6e90 bytes 57e5ff97
+ 005d90bc bytes 57e5ff97
- 005d6ea8 ["INT_ADD", "register:40f0:8", ["const:5d6ea8:8", "const:4:8"]]
- 005d6ea8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d90d4 ["INT_ADD", "register:40f0:8", ["const:5d90d4:8", "const:4:8"]]
+ 005d90d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d6ea8 bytes ce081a94
+ 005d90d4 bytes 8b0e1a94
- 005d6eb8 ["INT_ADD", "register:40f0:8", ["const:5d6eb8:8", "const:4:8"]]
- 005d6eb8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d90e4 ["INT_ADD", "register:40f0:8", ["const:5d90e4:8", "const:4:8"]]
+ 005d90e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d6eb8 bytes ca081a94
+ 005d90e4 bytes 870e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71ddd9ac5b295f796a60ef7ea53d3c6f"></a>

### [`005d73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md) → [`005d961c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d961c.md) FUN_005d961c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d976c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d976c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d7498) · [`005d74a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d74a8) · [`005d74ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d74ec)
- 新版 [`005d96c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d961c.md#insn-005d96c4) · [`005d96d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d961c.md#insn-005d96d4) · [`005d9718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d961c.md#insn-005d9718)

~~~diff
- 005d7498 ["INT_ADD", "register:40f0:8", ["const:5d7498:8", "const:4:8"]]
- 005d7498 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d96c4 ["INT_ADD", "register:40f0:8", ["const:5d96c4:8", "const:4:8"]]
+ 005d96c4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d7498 bytes 52071a94
+ 005d96c4 bytes 0f0d1a94
- 005d74a8 ["INT_ADD", "register:40f0:8", ["const:5d74a8:8", "const:4:8"]]
- 005d74a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d96d4 ["INT_ADD", "register:40f0:8", ["const:5d96d4:8", "const:4:8"]]
+ 005d96d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d74a8 bytes 4e071a94
+ 005d96d4 bytes 0b0d1a94
- 005d74ec ["INT_ADD", "register:40f0:8", ["const:5d74ec:8", "const:4:8"]]
- 005d74ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d9718 ["INT_ADD", "register:40f0:8", ["const:5d9718:8", "const:4:8"]]
+ 005d9718 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d74ec bytes 3d071a94
+ 005d9718 bytes fa0c1a94
~~~


<a id="compare-e693cc1ca721555237674ff301885287"></a>

### [`005d7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md) → [`005d976c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d976c.md) FUN_005d976c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) · 呼出先 2件 [`005d73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d873c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d873c.md) · 呼出先 2件 [`005d961c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d961c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md#insn-005d7554) · [`005d7568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md#insn-005d7568)
- 新版 [`005d9780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d976c.md#insn-005d9780) · [`005d9794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d976c.md#insn-005d9794)

~~~diff
- 005d7554 ["INT_ADD", "register:40f0:8", ["const:5d7554:8", "const:4:8"]]
- 005d7554 ["CALL", null, ["callee:005d961c:8"]]
+ 005d9780 ["INT_ADD", "register:40f0:8", ["const:5d9780:8", "const:4:8"]]
+ 005d9780 ["CALL", null, ["callee:005d961c:8"]]
- 005d7554 bytes a7ffff97
+ 005d9780 bytes a7ffff97
- 005d7568 ["INT_ADD", "register:40f0:8", ["const:5d7568:8", "const:4:8"]]
- 005d7568 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d9794 ["INT_ADD", "register:40f0:8", ["const:5d9794:8", "const:4:8"]]
+ 005d9794 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d7568 bytes 1e071a94
+ 005d9794 bytes db0c1a94
~~~


<a id="compare-08879c3b134f2f0986058a14f120fc0b"></a>

### [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) → [`005d97e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md) FUN_005d97e8

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md) [`005d7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md) [`005d7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005d873c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d8/005d873c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005d9ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9ca8.md) [`005d9e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9e30.md) [`005d9fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9fbc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d7654) · [`005d7698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d7698) · [`005d76a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d76a8)
- 新版 [`005d9880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md#insn-005d9880) · [`005d98c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md#insn-005d98c4) · [`005d98d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md#insn-005d98d4)

~~~diff
- 005d7654 ["INT_ADD", "register:40f0:8", ["const:5d7654:8", "const:4:8"]]
- 005d7654 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005d9880 ["INT_ADD", "register:40f0:8", ["const:5d9880:8", "const:4:8"]]
+ 005d9880 ["CALL", null, ["callee:00c5cb90:8"]]
- 005d7654 bytes 07071a94
+ 005d9880 bytes c40c1a94
- 005d7698 ["INT_ADD", "register:40f0:8", ["const:5d7698:8", "const:4:8"]]
- 005d7698 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d98c4 ["INT_ADD", "register:40f0:8", ["const:5d98c4:8", "const:4:8"]]
+ 005d98c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d7698 bytes ca061a94
+ 005d98c4 bytes 870c1a94
- 005d76a8 ["INT_ADD", "register:40f0:8", ["const:5d76a8:8", "const:4:8"]]
- 005d76a8 ["CALL", null, ["callee:005d9ca8:8"]]
+ 005d98d4 ["INT_ADD", "register:40f0:8", ["const:5d98d4:8", "const:4:8"]]
+ 005d98d4 ["CALL", null, ["callee:005d9ca8:8"]]
- 005d76a8 bytes f5000094
+ 005d98d4 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bb62bc5f8bf65dbbb670408b3706cb8"></a>

### [`005d7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md) → [`005d9ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9ca8.md) FUN_005d9ca8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) [`005d7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`005d97e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md) [`005da148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005da/005da148.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7ae4) · [`005d7b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7b1c) · [`005d7bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7bcc)
- 新版 [`005d9d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9ca8.md#insn-005d9d10) · [`005d9d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9ca8.md#insn-005d9d48) · [`005d9df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9ca8.md#insn-005d9df8)

~~~diff
- 005d7ae4 ["INT_ADD", "register:40f0:8", ["const:5d7ae4:8", "const:4:8"]]
- 005d7ae4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005d9d10 ["INT_ADD", "register:40f0:8", ["const:5d9d10:8", "const:4:8"]]
+ 005d9d10 ["CALL", null, ["callee:00c5cb90:8"]]
- 005d7ae4 bytes e3051a94
+ 005d9d10 bytes a00b1a94
- 005d7b1c ["INT_ADD", "register:40f0:8", ["const:5d7b1c:8", "const:4:8"]]
- 005d7b1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d9d48 ["INT_ADD", "register:40f0:8", ["const:5d9d48:8", "const:4:8"]]
+ 005d9d48 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d7b1c bytes a9051a94
+ 005d9d48 bytes 660b1a94
- 005d7bcc ["INT_ADD", "register:40f0:8", ["const:5d7bcc:8", "const:4:8"]]
- 005d7bcc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d9df8 ["INT_ADD", "register:40f0:8", ["const:5d9df8:8", "const:4:8"]]
+ 005d9df8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d7bcc bytes 85051a94
+ 005d9df8 bytes 420b1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08907575de19c527429d06b45aa2ec3f"></a>

### [`005d7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md) → [`005d9e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9e30.md) FUN_005d9e30

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) [`005d7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`005d97e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md) [`005da148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005da/005da148.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7c74) · [`005d7cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7cac) · [`005d7d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7d5c)
- 新版 [`005d9ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9e30.md#insn-005d9ea0) · [`005d9ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9e30.md#insn-005d9ed8) · [`005d9f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9e30.md#insn-005d9f88)

~~~diff
- 005d7c74 ["INT_ADD", "register:40f0:8", ["const:5d7c74:8", "const:4:8"]]
- 005d7c74 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005d9ea0 ["INT_ADD", "register:40f0:8", ["const:5d9ea0:8", "const:4:8"]]
+ 005d9ea0 ["CALL", null, ["callee:00c5cb90:8"]]
- 005d7c74 bytes 7f051a94
+ 005d9ea0 bytes 3c0b1a94
- 005d7cac ["INT_ADD", "register:40f0:8", ["const:5d7cac:8", "const:4:8"]]
- 005d7cac ["CALL", null, ["callee:00c5cae0:8"]]
+ 005d9ed8 ["INT_ADD", "register:40f0:8", ["const:5d9ed8:8", "const:4:8"]]
+ 005d9ed8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d7cac bytes 45051a94
+ 005d9ed8 bytes 020b1a94
- 005d7d5c ["INT_ADD", "register:40f0:8", ["const:5d7d5c:8", "const:4:8"]]
- 005d7d5c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005d9f88 ["INT_ADD", "register:40f0:8", ["const:5d9f88:8", "const:4:8"]]
+ 005d9f88 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d7d5c bytes 21051a94
+ 005d9f88 bytes de0a1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e58d933371ab834adf583698b3d6f617"></a>

### [`005d7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md) → [`005d9fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9fbc.md) FUN_005d9fbc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`005d97e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d97e8.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7e00) · [`005d7e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7e38) · [`005d7ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7ee8)
- 新版 [`005da02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9fbc.md#insn-005da02c) · [`005da064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9fbc.md#insn-005da064) · [`005da114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d9/005d9fbc.md#insn-005da114)

~~~diff
- 005d7e00 ["INT_ADD", "register:40f0:8", ["const:5d7e00:8", "const:4:8"]]
- 005d7e00 ["CALL", null, ["callee:00c5cb90:8"]]
+ 005da02c ["INT_ADD", "register:40f0:8", ["const:5da02c:8", "const:4:8"]]
+ 005da02c ["CALL", null, ["callee:00c5cb90:8"]]
- 005d7e00 bytes 1c051a94
+ 005da02c bytes d90a1a94
- 005d7e38 ["INT_ADD", "register:40f0:8", ["const:5d7e38:8", "const:4:8"]]
- 005d7e38 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005da064 ["INT_ADD", "register:40f0:8", ["const:5da064:8", "const:4:8"]]
+ 005da064 ["CALL", null, ["callee:00c5cae0:8"]]
- 005d7e38 bytes e2041a94
+ 005da064 bytes 9f0a1a94
- 005d7ee8 ["INT_ADD", "register:40f0:8", ["const:5d7ee8:8", "const:4:8"]]
- 005d7ee8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005da114 ["INT_ADD", "register:40f0:8", ["const:5da114:8", "const:4:8"]]
+ 005da114 ["CALL", null, ["callee:00c5cb00:8"]]
- 005d7ee8 bytes be041a94
+ 005da114 bytes 7b0a1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-423dcc64ab31254323c4a771a6f21131"></a>

### [`005d9064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9064.md) → [`005db290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db290.md) FUN_005db290

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`005d9134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9134.md) [`00847e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847e6c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`005db360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db360.md) [`0084a5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084a/0084a5b4.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d9080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9064.md#insn-005d9080) · [`005d9094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9064.md#insn-005d9094) · [`005d90a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9064.md#insn-005d90a8)
- 新版 [`005db2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db290.md#insn-005db2ac) · [`005db2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db290.md#insn-005db2c0) · [`005db2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db290.md#insn-005db2d4)

~~~diff
- 005d9080 ["INT_ADD", "register:40f0:8", ["const:5d9080:8", "const:4:8"]]
- 005d9080 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005db2ac ["INT_ADD", "register:40f0:8", ["const:5db2ac:8", "const:4:8"]]
+ 005db2ac ["CALL", null, ["callee:00c5cb00:8"]]
- 005d9080 bytes 58001a94
+ 005db2ac bytes 15061a94
- 005d9094 ["INT_ADD", "register:40f0:8", ["const:5d9094:8", "const:4:8"]]
- 005d9094 ["CALL", null, ["callee:00c58950:8"]]
+ 005db2c0 ["INT_ADD", "register:40f0:8", ["const:5db2c0:8", "const:4:8"]]
+ 005db2c0 ["CALL", null, ["callee:00c58950:8"]]
- 005d9094 bytes e3ef1994
+ 005db2c0 bytes a4f51994
- 005d90a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d90a8 ["INT_ADD", "register:40f0:8", ["const:5d90a8:8", "const:4:8"]]
- 005d90a8 ["CALLIND", null, ["register:0:8"]]
+ 005db2d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005db2d4 ["INT_ADD", "register:40f0:8", ["const:5db2d4:8", "const:4:8"]]
+ 005db2d4 ["CALLIND", null, ["register:0:8"]]
- 005d90a8 bytes 00013fd6
+ 005db2d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba7da8959bd923ce5b6ab22233db47a6"></a>

### [`005dfad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfad0.md) → [`005e1cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1cfc.md) FUN_005e1cfc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005df4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005df4d4.md) [`005dfbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfbcc.md) [`005e98f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 4件 [`005e1700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1700.md) [`005e1df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1df8.md) [`005ebb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005eb/005ebb0c.md) [`00a4c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4c/00a4c458.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00470d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d64.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005dfaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfad0.md#insn-005dfaf0) · [`005dfb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfad0.md#insn-005dfb28) · [`005dfb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfad0.md#insn-005dfb30)
- 新版 [`005e1d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1cfc.md#insn-005e1d1c) · [`005e1d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1cfc.md#insn-005e1d54) · [`005e1d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1cfc.md#insn-005e1d5c)

~~~diff
- 005dfaf0 ["INT_ADD", "register:40f0:8", ["const:5dfaf0:8", "const:4:8"]]
- 005dfaf0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005e1d1c ["INT_ADD", "register:40f0:8", ["const:5e1d1c:8", "const:4:8"]]
+ 005e1d1c ["CALL", null, ["callee:00c5cae0:8"]]
- 005dfaf0 bytes b4e51994
+ 005e1d1c bytes 71eb1994
- 005dfb28 ["INT_ADD", "register:40f0:8", ["const:5dfb28:8", "const:4:8"]]
- 005dfb28 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005e1d54 ["INT_ADD", "register:40f0:8", ["const:5e1d54:8", "const:4:8"]]
+ 005e1d54 ["CALL", null, ["callee:0043e0c0:8"]]
- 005dfb28 bytes da70f997
+ 005e1d54 bytes db70f997
- 005dfb30 ["INT_ADD", "register:40f0:8", ["const:5dfb30:8", "const:4:8"]]
- 005dfb30 ["CALL", null, ["callee:00470d64:8"]]
+ 005e1d5c ["INT_ADD", "register:40f0:8", ["const:5e1d5c:8", "const:4:8"]]
+ 005e1d5c ["CALL", null, ["callee:00470d64:8"]]
- 005dfb30 bytes 013cfa97
+ 005e1d5c bytes 023cfa97
~~~


<a id="compare-627b65ded716bfc13adc1ee29d4bfe07"></a>

### [`005dfb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfb78.md) → [`005e1da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1da4.md) FUN_005e1da4

採用 · 移動量 `+0x222c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005dfb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfb78.md#insn-005dfb9c) · [`005dfbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005df/005dfb78.md#insn-005dfbac)
- 新版 [`005e1dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1da4.md#insn-005e1dc8) · [`005e1dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e1/005e1da4.md#insn-005e1dd8)

~~~diff
- 005dfb9c ["INT_ADD", "register:40f0:8", ["const:5dfb9c:8", "const:4:8"]]
- 005dfb9c ["CALL", null, ["callee:00470e44:8"]]
+ 005e1dc8 ["INT_ADD", "register:40f0:8", ["const:5e1dc8:8", "const:4:8"]]
+ 005e1dc8 ["CALL", null, ["callee:00470e44:8"]]
- 005dfb9c bytes 1e3cfa97
+ 005e1dc8 bytes 1f3cfa97
- 005dfbac ["INT_ADD", "register:40f0:8", ["const:5dfbac:8", "const:4:8"]]
- 005dfbac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005e1dd8 ["INT_ADD", "register:40f0:8", ["const:5e1dd8:8", "const:4:8"]]
+ 005e1dd8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005dfbac bytes 8de51994
+ 005e1dd8 bytes 4aeb1994
~~~


<a id="compare-a552c604acd3aa9508e56332090f02a8"></a>

### [`005e0474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0474.md) → [`005e26a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26a0.md) FUN_005e26a0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005e048c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0474.md#insn-005e048c) · [`005e0498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0474.md#insn-005e0498) · [`005e04a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0474.md#insn-005e04a4)
- 新版 [`005e26b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26a0.md#insn-005e26b8) · [`005e26c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26a0.md#insn-005e26c4) · [`005e26d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26a0.md#insn-005e26d0)

~~~diff
- 005e048c ["INT_ADD", "register:40f0:8", ["const:5e048c:8", "const:4:8"]]
- 005e048c ["CALL", null, ["callee:00482990:8"]]
+ 005e26b8 ["INT_ADD", "register:40f0:8", ["const:5e26b8:8", "const:4:8"]]
+ 005e26b8 ["CALL", null, ["callee:00482990:8"]]
- 005e048c bytes b580fa97
+ 005e26b8 bytes b680fa97
- 005e0498 ["INT_ADD", "register:40f0:8", ["const:5e0498:8", "const:4:8"]]
- 005e0498 ["CALL", null, ["callee:00482990:8"]]
+ 005e26c4 ["INT_ADD", "register:40f0:8", ["const:5e26c4:8", "const:4:8"]]
+ 005e26c4 ["CALL", null, ["callee:00482990:8"]]
- 005e0498 bytes b280fa97
+ 005e26c4 bytes b380fa97
- 005e04a4 ["INT_ADD", "register:40f0:8", ["const:5e04a4:8", "const:4:8"]]
- 005e04a4 ["CALL", null, ["callee:00482990:8"]]
+ 005e26d0 ["INT_ADD", "register:40f0:8", ["const:5e26d0:8", "const:4:8"]]
+ 005e26d0 ["CALL", null, ["callee:00482990:8"]]
- 005e04a4 bytes af80fa97
+ 005e26d0 bytes b080fa97
~~~


<a id="compare-8067b568bb32677de5d49a39804be71b"></a>

### [`005e04b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e04b8.md) → [`005e26e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26e4.md) FUN_005e26e4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005e04d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e04b8.md#insn-005e04d0) · [`005e04dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e04b8.md#insn-005e04dc) · [`005e04e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e04b8.md#insn-005e04e8)
- 新版 [`005e26fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26e4.md#insn-005e26fc) · [`005e2708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26e4.md#insn-005e2708) · [`005e2714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e26e4.md#insn-005e2714)

~~~diff
- 005e04d0 ["INT_ADD", "register:40f0:8", ["const:5e04d0:8", "const:4:8"]]
- 005e04d0 ["CALL", null, ["callee:00482990:8"]]
+ 005e26fc ["INT_ADD", "register:40f0:8", ["const:5e26fc:8", "const:4:8"]]
+ 005e26fc ["CALL", null, ["callee:00482990:8"]]
- 005e04d0 bytes a480fa97
+ 005e26fc bytes a580fa97
- 005e04dc ["INT_ADD", "register:40f0:8", ["const:5e04dc:8", "const:4:8"]]
- 005e04dc ["CALL", null, ["callee:00482990:8"]]
+ 005e2708 ["INT_ADD", "register:40f0:8", ["const:5e2708:8", "const:4:8"]]
+ 005e2708 ["CALL", null, ["callee:00482990:8"]]
- 005e04dc bytes a180fa97
+ 005e2708 bytes a280fa97
- 005e04e8 ["INT_ADD", "register:40f0:8", ["const:5e04e8:8", "const:4:8"]]
- 005e04e8 ["CALL", null, ["callee:00482990:8"]]
+ 005e2714 ["INT_ADD", "register:40f0:8", ["const:5e2714:8", "const:4:8"]]
+ 005e2714 ["CALL", null, ["callee:00482990:8"]]
- 005e04e8 bytes 9e80fa97
+ 005e2714 bytes 9f80fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20f52c0d73dda8e20dc2fb041eb8575a"></a>

### [`005e0508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0508.md) → [`005e2734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2734.md) FUN_005e2734

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005e0528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0508.md#insn-005e0528) · [`005e0534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0508.md#insn-005e0534) · [`005e0540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0508.md#insn-005e0540)
- 新版 [`005e2754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2734.md#insn-005e2754) · [`005e2760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2734.md#insn-005e2760) · [`005e276c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2734.md#insn-005e276c)

~~~diff
- 005e0528 ["INT_ADD", "register:40f0:8", ["const:5e0528:8", "const:4:8"]]
- 005e0528 ["CALL", null, ["callee:004833c8:8"]]
+ 005e2754 ["INT_ADD", "register:40f0:8", ["const:5e2754:8", "const:4:8"]]
+ 005e2754 ["CALL", null, ["callee:004833c8:8"]]
- 005e0528 bytes 1c83fa97
+ 005e2754 bytes 1d83fa97
- 005e0534 ["INT_ADD", "register:40f0:8", ["const:5e0534:8", "const:4:8"]]
- 005e0534 ["CALL", null, ["callee:004833c8:8"]]
+ 005e2760 ["INT_ADD", "register:40f0:8", ["const:5e2760:8", "const:4:8"]]
+ 005e2760 ["CALL", null, ["callee:004833c8:8"]]
- 005e0534 bytes 1983fa97
+ 005e2760 bytes 1a83fa97
- 005e0540 ["INT_ADD", "register:40f0:8", ["const:5e0540:8", "const:4:8"]]
- 005e0540 ["CALL", null, ["callee:004833c8:8"]]
+ 005e276c ["INT_ADD", "register:40f0:8", ["const:5e276c:8", "const:4:8"]]
+ 005e276c ["CALL", null, ["callee:004833c8:8"]]
- 005e0540 bytes 1683fa97
+ 005e276c bytes 1783fa97
~~~


<a id="compare-407927e62403a7a6b6337d977a3e1e6f"></a>

### [`005e05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05a8.md) → [`005e27d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e27d4.md) FUN_005e27d4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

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
    "new": null,
    "old": {
      "definition_site": "005e05cc",
      "incomplete_value": true,
      "site": "005e05d4",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`005e05d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05a8.md#insn-005e05d4) · [`005e05c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05a8.md#insn-005e05c8)
- 新版 [`005e2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e27d4.md#insn-005e2800) · [`005e27f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e27d4.md#insn-005e27f4)

~~~diff
- 005e05d4 ["INT_ADD", "register:40f0:8", ["const:5e05d4:8", "const:4:8"]]
- 005e05d4 ["CALL", null, ["callee:004833c8:8"]]
+ 005e2800 ["INT_ADD", "register:40f0:8", ["const:5e2800:8", "const:4:8"]]
+ 005e2800 ["CALL", null, ["callee:004833c8:8"]]
- 005e05d4 bytes f182fa97
+ 005e2800 bytes f282fa97
- 005e05c8 ["INT_ADD", "register:40f0:8", ["const:5e05c8:8", "const:4:8"]]
- 005e05c8 ["CALL", null, ["callee:004833c8:8"]]
+ 005e27f4 ["INT_ADD", "register:40f0:8", ["const:5e27f4:8", "const:4:8"]]
+ 005e27f4 ["CALL", null, ["callee:004833c8:8"]]
- 005e05c8 bytes f482fa97
+ 005e27f4 bytes f582fa97
~~~


<a id="compare-aba560a1e732f5f9dc4cdcb56efb1b2c"></a>

### [`005e05fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05fc.md) → [`005e2828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2828.md) FUN_005e2828

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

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
    "new": null,
    "old": {
      "definition_site": "005e060c",
      "incomplete_value": true,
      "site": "005e0614",
      "value": [
        "live",
        "register:4008:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`005e0614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05fc.md#insn-005e0614) · [`005e0628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05fc.md#insn-005e0628) · [`005e0634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05fc.md#insn-005e0634)
- 新版 [`005e2840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2828.md#insn-005e2840) · [`005e2854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2828.md#insn-005e2854) · [`005e2860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2828.md#insn-005e2860)

~~~diff
- 005e0614 ["INT_ADD", "register:40f0:8", ["const:5e0614:8", "const:4:8"]]
- 005e0614 ["CALL", null, ["callee:00482990:8"]]
+ 005e2840 ["INT_ADD", "register:40f0:8", ["const:5e2840:8", "const:4:8"]]
+ 005e2840 ["CALL", null, ["callee:00482990:8"]]
- 005e0614 bytes 5380fa97
+ 005e2840 bytes 5480fa97
- 005e0628 ["INT_ADD", "register:40f0:8", ["const:5e0628:8", "const:4:8"]]
- 005e0628 ["CALL", null, ["callee:00482990:8"]]
+ 005e2854 ["INT_ADD", "register:40f0:8", ["const:5e2854:8", "const:4:8"]]
+ 005e2854 ["CALL", null, ["callee:00482990:8"]]
- 005e0628 bytes 4e80fa97
+ 005e2854 bytes 4f80fa97
- 005e0634 ["INT_ADD", "register:40f0:8", ["const:5e0634:8", "const:4:8"]]
- 005e0634 ["CALL", null, ["callee:00482990:8"]]
+ 005e2860 ["INT_ADD", "register:40f0:8", ["const:5e2860:8", "const:4:8"]]
+ 005e2860 ["CALL", null, ["callee:00482990:8"]]
- 005e0634 bytes 4b80fa97
+ 005e2860 bytes 4c80fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90bcf3344a6b2083c0afc51c85a20d14"></a>

### [`005e0654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0654.md) → [`005e2880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2880.md) FUN_005e2880

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005e2898",
      "incomplete_value": true,
      "site": "005e28a0",
      "value": [
        "live",
        "register:4008:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005e289c",
      "incomplete_value": true,
      "site": "005e28a0",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "live",
            "register:4040:4"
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

- 旧版 [`005e0674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0654.md#insn-005e0674) · [`005e0680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0654.md#insn-005e0680) · [`005e068c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0654.md#insn-005e068c)
- 新版 [`005e28a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2880.md#insn-005e28a0) · [`005e28ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2880.md#insn-005e28ac) · [`005e28b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e2/005e2880.md#insn-005e28b8)

~~~diff
- 005e0674 ["INT_ADD", "register:40f0:8", ["const:5e0674:8", "const:4:8"]]
- 005e0674 ["CALL", null, ["callee:004833c8:8"]]
+ 005e28a0 ["INT_ADD", "register:40f0:8", ["const:5e28a0:8", "const:4:8"]]
+ 005e28a0 ["CALL", null, ["callee:004833c8:8"]]
- 005e0674 bytes c982fa97
+ 005e28a0 bytes ca82fa97
- 005e0680 ["INT_ADD", "register:40f0:8", ["const:5e0680:8", "const:4:8"]]
- 005e0680 ["CALL", null, ["callee:004833c8:8"]]
+ 005e28ac ["INT_ADD", "register:40f0:8", ["const:5e28ac:8", "const:4:8"]]
+ 005e28ac ["CALL", null, ["callee:004833c8:8"]]
- 005e0680 bytes c682fa97
+ 005e28ac bytes c782fa97
- 005e068c ["INT_ADD", "register:40f0:8", ["const:5e068c:8", "const:4:8"]]
- 005e068c ["CALL", null, ["callee:004833c8:8"]]
+ 005e28b8 ["INT_ADD", "register:40f0:8", ["const:5e28b8:8", "const:4:8"]]
+ 005e28b8 ["CALL", null, ["callee:004833c8:8"]]
- 005e068c bytes c382fa97
+ 005e28b8 bytes c482fa97
~~~


<a id="compare-98cee9edae1bff8aaeb2609622de750f"></a>

### [`005f0fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0fd0.md) → [`005f31e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f31e8.md) FUN_005f31e8

採用 · 移動量 `+0x2218` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) [`005f0ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0ea4.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 4件 [`005f0094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f0/005f0094.md) [`005f0be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f0/005f0be8.md) [`005f1bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f1/005f1bc4.md) [`005f30bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f30bc.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005f1054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0fd0.md#insn-005f1054) · [`005f1080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0fd0.md#insn-005f1080)
- 新版 [`005f326c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f31e8.md#insn-005f326c) · [`005f3298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f31e8.md#insn-005f3298)

~~~diff
- 005f1054 ["INT_ADD", "register:40f0:8", ["const:5f1054:8", "const:4:8"]]
- 005f1054 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005f326c ["INT_ADD", "register:40f0:8", ["const:5f326c:8", "const:4:8"]]
+ 005f326c ["CALL", null, ["callee:00c5cca0:8"]]
- 005f1054 bytes cba01994
+ 005f326c bytes 8da61994
- 005f1080 ["INT_ADD", "register:40f0:8", ["const:5f1080:8", "const:4:8"]]
- 005f1080 ["CALL", null, ["callee:00c5cca0:8"]]
+ 005f3298 ["INT_ADD", "register:40f0:8", ["const:5f3298:8", "const:4:8"]]
+ 005f3298 ["CALL", null, ["callee:00c5cca0:8"]]
- 005f1080 bytes c0a01994
+ 005f3298 bytes 82a61994
~~~


<a id="compare-d51f66a1af3e985d4aa3b19361efe30a"></a>

### [`005f10d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f10d4.md) → [`005f32ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f32ec.md) FUN_005f32ec

採用 · 移動量 `+0x2218` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005f1104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f10d4.md#insn-005f1104) · [`005f1118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f10d4.md#insn-005f1118) · [`005f1120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f10d4.md#insn-005f1120)
- 新版 [`005f331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f32ec.md#insn-005f331c) · [`005f3330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f32ec.md#insn-005f3330) · [`005f3338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f32ec.md#insn-005f3338)

~~~diff
- 005f1104 ["INT_ADD", "register:40f0:8", ["const:5f1104:8", "const:4:8"]]
- 005f1104 ["CALL", null, ["callee:00c58950:8"]]
+ 005f331c ["INT_ADD", "register:40f0:8", ["const:5f331c:8", "const:4:8"]]
+ 005f331c ["CALL", null, ["callee:00c58950:8"]]
- 005f1104 bytes c78f1994
+ 005f331c bytes 8d951994
- 005f1118 ["COPY", "register:0:8", ["register:4040:8"]]
- 005f1118 ["INT_ADD", "register:40f0:8", ["const:5f1118:8", "const:4:8"]]
- 005f1118 ["CALLIND", null, ["register:0:8"]]
+ 005f3330 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005f3330 ["INT_ADD", "register:40f0:8", ["const:5f3330:8", "const:4:8"]]
+ 005f3330 ["CALLIND", null, ["register:0:8"]]
- 005f1118 bytes 00013fd6
+ 005f3330 bytes 00013fd6
- 005f1120 ["INT_ADD", "register:40f0:8", ["const:5f1120:8", "const:4:8"]]
- 005f1120 ["CALL", null, ["callee:00c5cad0:8"]]
+ 005f3338 ["INT_ADD", "register:40f0:8", ["const:5f3338:8", "const:4:8"]]
+ 005f3338 ["CALL", null, ["callee:00c5cad0:8"]]
- 005f1120 bytes 24a01994
+ 005f3338 bytes e6a51994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32dbea6e49cafe867698c437b0e54164"></a>

### [`005f12fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f12fc.md) → [`005f3514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f3514.md) FUN_005f3514

採用 · 移動量 `+0x2218` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005f1320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f12fc.md#insn-005f1320) · [`005f1330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f12fc.md#insn-005f1330)
- 新版 [`005f3538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f3514.md#insn-005f3538) · [`005f3548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f3/005f3514.md#insn-005f3548)

~~~diff
- 005f1320 ["INT_ADD", "register:40f0:8", ["const:5f1320:8", "const:4:8"]]
- 005f1320 ["CALL", null, ["callee:0047157c:8"]]
+ 005f3538 ["INT_ADD", "register:40f0:8", ["const:5f3538:8", "const:4:8"]]
+ 005f3538 ["CALL", null, ["callee:0047157c:8"]]
- 005f1320 bytes 0bf8f997
+ 005f3538 bytes 11f8f997
- 005f1330 ["INT_ADD", "register:40f0:8", ["const:5f1330:8", "const:4:8"]]
- 005f1330 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005f3548 ["INT_ADD", "register:40f0:8", ["const:5f3548:8", "const:4:8"]]
+ 005f3548 ["CALL", null, ["callee:00c5cb00:8"]]
- 005f1330 bytes ac9f1994
+ 005f3548 bytes 6ea51994
~~~


<a id="compare-6ae1ab59669bf95bae2c146eaf9ba0b2"></a>

### [`005f990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f990c.md) → [`005fbb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005fb/005fbb5c.md) FUN_005fbb5c

採用 · 移動量 `+0x2250` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005f992c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f990c.md#insn-005f992c)
- 新版 [`005fbb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005fb/005fbb5c.md#insn-005fbb7c)

~~~diff
- 005f992c ["INT_ADD", "register:40f0:8", ["const:5f992c:8", "const:4:8"]]
- 005f992c ["CALL", null, ["callee:005c3dc8:8"]]
+ 005fbb7c ["INT_ADD", "register:40f0:8", ["const:5fbb7c:8", "const:4:8"]]
+ 005fbb7c ["CALL", null, ["callee:005c3dc8:8"]]
- 005f992c bytes 9c20ff97
+ 005fbb7c bytes 9320ff97
~~~


<a id="compare-3824d5e785288a78437f412a02f8fcb9"></a>

### [`005fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md) → [`006008f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md) FUN_006008f0

採用 · 移動量 `+0x2258` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005f9ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9ab0.md) [`005fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md) [`006bfc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bfc48.md) [`00714630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714630.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`005fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`005fbd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005fb/005fbd00.md) [`006008f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md) [`006c1c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c1/006c1c68.md) [`007167f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00716/007167f0.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 2件 [`006008f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005fe6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md#insn-005fe6b8) · [`005fe6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe698.md#insn-005fe6c4)
- 新版 [`00600910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md#insn-00600910) · [`0060091c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/006008f0.md#insn-0060091c)

~~~diff
- 005fe6b8 ["INT_ADD", "register:40f0:8", ["const:5fe6b8:8", "const:4:8"]]
- 005fe6b8 ["CALL", null, ["local:b0:8"]]
+ 00600910 ["INT_ADD", "register:40f0:8", ["const:600910:8", "const:4:8"]]
+ 00600910 ["CALL", null, ["local:b0:8"]]
- 005fe6b8 bytes f8ffff97
+ 00600910 bytes f8ffff97
- 005fe6c4 ["INT_ADD", "register:40f0:8", ["const:5fe6c4:8", "const:4:8"]]
- 005fe6c4 ["CALL", null, ["local:b0:8"]]
+ 0060091c ["INT_ADD", "register:40f0:8", ["const:60091c:8", "const:4:8"]]
+ 0060091c ["CALL", null, ["local:b0:8"]]
- 005fe6c4 bytes f5ffff97
+ 0060091c bytes f5ffff97
~~~


<a id="compare-6786f44de93cd960b0dfc7ecb0a86369"></a>

### [`00605328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605328.md) → [`00607374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/00607374.md) FUN_00607374

採用 · 移動量 `+0x204c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007204a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/007204a4.md) [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) · 呼出先 1件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md)
- 新版 呼出元 2件 [`0072264c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00722/0072264c.md) [`0094c294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094c/0094c294.md) · 呼出先 1件 [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00605338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605328.md#insn-00605338)
- 新版 [`00607384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/00607374.md#insn-00607384)

~~~diff
- 00605338 ["INT_ADD", "register:40f0:8", ["const:605338:8", "const:4:8"]]
- 00605338 ["CALL", null, ["callee:00c5f480:8"]]
+ 00607384 ["INT_ADD", "register:40f0:8", ["const:607384:8", "const:4:8"]]
+ 00607384 ["CALL", null, ["callee:00c5f480:8"]]
- 00605338 bytes 0a5a1994
+ 00607384 bytes 3f601994
~~~


<a id="compare-72acd9581dbc2fb79737d7b534284821"></a>

### [`00615f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615f84.md) → [`00617fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00617/00617fd0.md) FUN_00617fd0

採用 · 移動量 `+0x204c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 1件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md)
- 新版 呼出元 2件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 1件 [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00615f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615f84.md#insn-00615f90)
- 新版 [`00617fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00617/00617fd0.md#insn-00617fdc)

~~~diff
- 00615f90 ["INT_ADD", "register:40f0:8", ["const:615f90:8", "const:4:8"]]
- 00615f90 ["CALL", null, ["callee:00c5f480:8"]]
+ 00617fdc ["INT_ADD", "register:40f0:8", ["const:617fdc:8", "const:4:8"]]
+ 00617fdc ["CALL", null, ["callee:00c5f480:8"]]
- 00615f90 bytes f4161994
+ 00617fdc bytes 291d1994
~~~


<a id="compare-6b4c5c199cad151f507f501150b84dc1"></a>

### [`0061bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md) → [`0061dde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061d/0061dde8.md) FUN_0061dde8

採用 · 移動量 `+0x204c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0061a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a240.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0061bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0061c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061c/0061c28c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0061e01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061e/0061e01c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0061bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061bdfc) · [`0061be28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061be28) · [`0061be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md#insn-0061be54)
- 新版 [`0061de48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061d/0061dde8.md#insn-0061de48) · [`0061de74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061d/0061dde8.md#insn-0061de74) · [`0061dea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061d/0061dde8.md#insn-0061dea0)

~~~diff
- 0061bdfc ["INT_ADD", "register:40f0:8", ["const:61bdfc:8", "const:4:8"]]
- 0061bdfc ["CALL", null, ["callee:0043e0c0:8"]]
+ 0061de48 ["INT_ADD", "register:40f0:8", ["const:61de48:8", "const:4:8"]]
+ 0061de48 ["CALL", null, ["callee:0043e0c0:8"]]
- 0061bdfc bytes 2580f897
+ 0061de48 bytes 9e80f897
- 0061be28 ["INT_ADD", "register:40f0:8", ["const:61be28:8", "const:4:8"]]
- 0061be28 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0061de74 ["INT_ADD", "register:40f0:8", ["const:61de74:8", "const:4:8"]]
+ 0061de74 ["CALL", null, ["callee:0043e0c0:8"]]
- 0061be28 bytes 1a80f897
+ 0061de74 bytes 9380f897
- 0061be54 ["INT_ADD", "register:40f0:8", ["const:61be54:8", "const:4:8"]]
- 0061be54 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0061dea0 ["INT_ADD", "register:40f0:8", ["const:61dea0:8", "const:4:8"]]
+ 0061dea0 ["CALL", null, ["callee:0043e0c0:8"]]
- 0061be54 bytes 0f80f897
+ 0061dea0 bytes 8880f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7527fbee1e27534a95a42ea3c04c20c"></a>

### [`00634e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md) → [`00636e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00636/00636e58.md) FUN_00636e58

採用 · 移動量 `+0x2048` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00634e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md#insn-00634e2c) · [`00634e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00634/00634e10.md#insn-00634e3c)
- 新版 [`00636e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00636/00636e58.md#insn-00636e74) · [`00636e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00636/00636e58.md#insn-00636e84)

~~~diff
- 00634e2c ["INT_ADD", "register:40f0:8", ["const:634e2c:8", "const:4:8"]]
- 00634e2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00636e74 ["INT_ADD", "register:40f0:8", ["const:636e74:8", "const:4:8"]]
+ 00636e74 ["CALL", null, ["callee:00c5cb00:8"]]
- 00634e2c bytes ed901894
+ 00636e74 bytes 23971894
- 00634e3c ["INT_ADD", "register:40f0:8", ["const:634e3c:8", "const:4:8"]]
- 00634e3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00636e84 ["INT_ADD", "register:40f0:8", ["const:636e84:8", "const:4:8"]]
+ 00636e84 ["CALL", null, ["callee:00c5cb00:8"]]
- 00634e3c bytes e9901894
+ 00636e84 bytes 1f971894
~~~


<a id="compare-db3abe72c35c302c8cd8be0e62b9b453"></a>

### [`00635a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md) → [`00637a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637a64.md) FUN_00637a64

採用 · 移動量 `+0x2048` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md#insn-00635a54) · [`00635a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635a1c.md#insn-00635a64)
- 新版 [`00637a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637a64.md#insn-00637a9c) · [`00637aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637a64.md#insn-00637aac)

~~~diff
- 00635a54 ["INT_ADD", "register:40f0:8", ["const:635a54:8", "const:4:8"]]
- 00635a54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637a9c ["INT_ADD", "register:40f0:8", ["const:637a9c:8", "const:4:8"]]
+ 00637a9c ["CALL", null, ["callee:00c5cb00:8"]]
- 00635a54 bytes e38d1894
+ 00637a9c bytes 19941894
- 00635a64 ["INT_ADD", "register:40f0:8", ["const:635a64:8", "const:4:8"]]
- 00635a64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637aac ["INT_ADD", "register:40f0:8", ["const:637aac:8", "const:4:8"]]
+ 00637aac ["CALL", null, ["callee:00c5cb00:8"]]
- 00635a64 bytes df8d1894
+ 00637aac bytes 15941894
~~~


<a id="compare-da9e0bcc00c140fd3a9be181e1026b17"></a>

### [`00635c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md) → [`00637c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637c78.md) FUN_00637c78

採用 · 移動量 `+0x2048` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md#insn-00635c68) · [`00635c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c30.md#insn-00635c78)
- 新版 [`00637cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637c78.md#insn-00637cb0) · [`00637cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637c78.md#insn-00637cc0)

~~~diff
- 00635c68 ["INT_ADD", "register:40f0:8", ["const:635c68:8", "const:4:8"]]
- 00635c68 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637cb0 ["INT_ADD", "register:40f0:8", ["const:637cb0:8", "const:4:8"]]
+ 00637cb0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00635c68 bytes 5e8d1894
+ 00637cb0 bytes 94931894
- 00635c78 ["INT_ADD", "register:40f0:8", ["const:635c78:8", "const:4:8"]]
- 00635c78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637cc0 ["INT_ADD", "register:40f0:8", ["const:637cc0:8", "const:4:8"]]
+ 00637cc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00635c78 bytes 5a8d1894
+ 00637cc0 bytes 90931894
~~~


<a id="compare-c54a65c2cbdd5c6e6aaaab69bbb9e2bd"></a>

### [`00635c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md) → [`00637cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637cd8.md) FUN_00637cd8

採用 · 移動量 `+0x2048` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635cb8) · [`00635cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635cd0) · [`00635ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c90.md#insn-00635ce0)
- 新版 [`00637d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637cd8.md#insn-00637d00) · [`00637d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637cd8.md#insn-00637d18) · [`00637d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637cd8.md#insn-00637d28)

~~~diff
- 00635cb8 ["INT_ADD", "register:40f0:8", ["const:635cb8:8", "const:4:8"]]
- 00635cb8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00637d00 ["INT_ADD", "register:40f0:8", ["const:637d00:8", "const:4:8"]]
+ 00637d00 ["CALL", null, ["callee:00c5cad0:8"]]
- 00635cb8 bytes 3e8d1894
+ 00637d00 bytes 74931894
- 00635cd0 ["INT_ADD", "register:40f0:8", ["const:635cd0:8", "const:4:8"]]
- 00635cd0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637d18 ["INT_ADD", "register:40f0:8", ["const:637d18:8", "const:4:8"]]
+ 00637d18 ["CALL", null, ["callee:00c5cb00:8"]]
- 00635cd0 bytes 448d1894
+ 00637d18 bytes 7a931894
- 00635ce0 ["INT_ADD", "register:40f0:8", ["const:635ce0:8", "const:4:8"]]
- 00635ce0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00637d28 ["INT_ADD", "register:40f0:8", ["const:637d28:8", "const:4:8"]]
+ 00637d28 ["CALL", null, ["callee:00c5cb00:8"]]
- 00635ce0 bytes 408d1894
+ 00637d28 bytes 76931894
~~~


<a id="compare-1018edf9ff614101ba1d33efd7b8c27a"></a>

### [`00635d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md) → [`00637d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637d68.md) FUN_00637d68

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md#insn-00635d70) · [`00635d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635d20.md#insn-00635d9c)
- 新版 [`00637db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637d68.md#insn-00637db8) · [`00637de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637d68.md#insn-00637de4)

~~~diff
- 00635d70 ["INT_ADD", "register:40f0:8", ["const:635d70:8", "const:4:8"]]
- 00635d70 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00637db8 ["INT_ADD", "register:40f0:8", ["const:637db8:8", "const:4:8"]]
+ 00637db8 ["CALL", null, ["callee:0043e0c0:8"]]
- 00635d70 bytes 4818f897
+ 00637db8 bytes c218f897
- 00635d9c ["INT_ADD", "register:40f0:8", ["const:635d9c:8", "const:4:8"]]
- 00635d9c ["CALL", null, ["callee:0043e0c0:8"]]
+ 00637de4 ["INT_ADD", "register:40f0:8", ["const:637de4:8", "const:4:8"]]
+ 00637de4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00635d9c bytes 3d18f897
+ 00637de4 bytes b718f897
~~~


<a id="compare-b3c2305d203cee2aaf5035134f7960ae"></a>

### [`00635e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md) → [`00637e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637e48.md) FUN_00637e48

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00635bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635bc4.md) [`00635c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635c18.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 2件 [`00637c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637c0c.md) [`00637c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637c60.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00635e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e28) · [`00635e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e54) · [`00635e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635e00.md#insn-00635e80)
- 新版 [`00637e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637e48.md#insn-00637e70) · [`00637e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637e48.md#insn-00637e9c) · [`00637ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00637/00637e48.md#insn-00637ec8)

~~~diff
- 00635e28 ["INT_ADD", "register:40f0:8", ["const:635e28:8", "const:4:8"]]
- 00635e28 ["CALL", null, ["callee:00c58920:8"]]
+ 00637e70 ["INT_ADD", "register:40f0:8", ["const:637e70:8", "const:4:8"]]
+ 00637e70 ["CALL", null, ["callee:00c58920:8"]]
- 00635e28 bytes 727c1894
+ 00637e70 bytes ac821894
- 00635e54 ["INT_ADD", "register:40f0:8", ["const:635e54:8", "const:4:8"]]
- 00635e54 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00637e9c ["INT_ADD", "register:40f0:8", ["const:637e9c:8", "const:4:8"]]
+ 00637e9c ["CALL", null, ["callee:0043e0c0:8"]]
- 00635e54 bytes 0f18f897
+ 00637e9c bytes 8918f897
- 00635e80 ["INT_ADD", "register:40f0:8", ["const:635e80:8", "const:4:8"]]
- 00635e80 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00637ec8 ["INT_ADD", "register:40f0:8", ["const:637ec8:8", "const:4:8"]]
+ 00637ec8 ["CALL", null, ["callee:0043e0c0:8"]]
- 00635e80 bytes 0418f897
+ 00637ec8 bytes 7e18f897
~~~


<a id="compare-ea21846edce66ecde01a8ac5afbeefa7"></a>

### [`00639740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md) → [`0063b788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b788.md) FUN_0063b788

採用 · 移動量 `+0x2048` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063975c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md#insn-0063975c) · [`0063977c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639740.md#insn-0063977c)
- 新版 [`0063b7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b788.md#insn-0063b7a4) · [`0063b7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b788.md#insn-0063b7c4)

~~~diff
- 0063975c ["INT_ADD", "register:40f0:8", ["const:63975c:8", "const:4:8"]]
- 0063975c ["CALL", null, ["callee:00c58950:8"]]
+ 0063b7a4 ["INT_ADD", "register:40f0:8", ["const:63b7a4:8", "const:4:8"]]
+ 0063b7a4 ["CALL", null, ["callee:00c58950:8"]]
- 0063975c bytes 316e1894
+ 0063b7a4 bytes 6b741894
- 0063977c ["COPY", "register:0:8", ["register:4040:8"]]
- 0063977c ["INT_ADD", "register:40f0:8", ["const:63977c:8", "const:4:8"]]
- 0063977c ["CALLIND", null, ["register:0:8"]]
+ 0063b7c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063b7c4 ["INT_ADD", "register:40f0:8", ["const:63b7c4:8", "const:4:8"]]
+ 0063b7c4 ["CALLIND", null, ["register:0:8"]]
- 0063977c bytes 00013fd6
+ 0063b7c4 bytes 00013fd6
~~~


<a id="compare-80be103ae7e45f3945943319f21faf8a"></a>

### [`0063a528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md) → [`0063c570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c570.md) FUN_0063c570

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a548) · [`0063a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a570) · [`0063a578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a528.md#insn-0063a578)
- 新版 [`0063c590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c570.md#insn-0063c590) · [`0063c5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c570.md#insn-0063c5b8) · [`0063c5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c570.md#insn-0063c5c0)

~~~diff
- 0063a548 ["INT_ADD", "register:40f0:8", ["const:63a548:8", "const:4:8"]]
- 0063a548 ["CALL", null, ["callee:00c58950:8"]]
+ 0063c590 ["INT_ADD", "register:40f0:8", ["const:63c590:8", "const:4:8"]]
+ 0063c590 ["CALL", null, ["callee:00c58950:8"]]
- 0063a548 bytes b66a1894
+ 0063c590 bytes f0701894
- 0063a570 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a570 ["INT_ADD", "register:40f0:8", ["const:63a570:8", "const:4:8"]]
- 0063a570 ["CALLIND", null, ["register:0:8"]]
+ 0063c5b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063c5b8 ["INT_ADD", "register:40f0:8", ["const:63c5b8:8", "const:4:8"]]
+ 0063c5b8 ["CALLIND", null, ["register:0:8"]]
- 0063a570 bytes 00013fd6
+ 0063c5b8 bytes 00013fd6
- 0063a578 ["INT_ADD", "register:40f0:8", ["const:63a578:8", "const:4:8"]]
- 0063a578 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0063c5c0 ["INT_ADD", "register:40f0:8", ["const:63c5c0:8", "const:4:8"]]
+ 0063c5c0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0063a578 bytes 0e7b1894
+ 0063c5c0 bytes 44811894
~~~


<a id="compare-991b00dc2b24d28406063263a595a9d2"></a>

### [`0063a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md) → [`0063c5dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c5dc.md) FUN_0063c5dc

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006391ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006391ec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0063b234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b234.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0063a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5b4) · [`0063a5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5c8) · [`0063a5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063a/0063a594.md#insn-0063a5e8)
- 新版 [`0063c5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c5dc.md#insn-0063c5fc) · [`0063c610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c5dc.md#insn-0063c610) · [`0063c630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063c/0063c5dc.md#insn-0063c630)

~~~diff
- 0063a5b4 ["INT_ADD", "register:40f0:8", ["const:63a5b4:8", "const:4:8"]]
- 0063a5b4 ["CALL", null, ["callee:00c58950:8"]]
+ 0063c5fc ["INT_ADD", "register:40f0:8", ["const:63c5fc:8", "const:4:8"]]
+ 0063c5fc ["CALL", null, ["callee:00c58950:8"]]
- 0063a5b4 bytes 9b6a1894
+ 0063c5fc bytes d5701894
- 0063a5c8 ["INT_ADD", "register:40f0:8", ["const:63a5c8:8", "const:4:8"]]
- 0063a5c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0063c610 ["INT_ADD", "register:40f0:8", ["const:63c610:8", "const:4:8"]]
+ 0063c610 ["CALL", null, ["callee:00c5cb00:8"]]
- 0063a5c8 bytes 067b1894
+ 0063c610 bytes 3c811894
- 0063a5e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0063a5e8 ["INT_ADD", "register:40f0:8", ["const:63a5e8:8", "const:4:8"]]
- 0063a5e8 ["CALLIND", null, ["register:0:8"]]
+ 0063c630 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0063c630 ["INT_ADD", "register:40f0:8", ["const:63c630:8", "const:4:8"]]
+ 0063c630 ["CALLIND", null, ["register:0:8"]]
- 0063a5e8 bytes 00013fd6
+ 0063c630 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28b7d917728314b836fa0dde0b0cb4ca"></a>

### [`0064192c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md) → [`00643980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643980.md) FUN_00643980

採用 · 移動量 `+0x2054` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00641994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md#insn-00641994) · [`006419d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/0064192c.md#insn-006419d0)
- 新版 [`006439e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643980.md#insn-006439e8) · [`00643a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643980.md#insn-00643a24)

~~~diff
- 00641994 ["INT_ADD", "register:40f0:8", ["const:641994:8", "const:4:8"]]
- 00641994 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006439e8 ["INT_ADD", "register:40f0:8", ["const:6439e8:8", "const:4:8"]]
+ 006439e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00641994 bytes 0b5e1894
+ 006439e8 bytes 3e641894
- 006419d0 ["INT_ADD", "register:40f0:8", ["const:6419d0:8", "const:4:8"]]
- 006419d0 ["CALL", null, ["callee:0043e144:8"]]
+ 00643a24 ["INT_ADD", "register:40f0:8", ["const:643a24:8", "const:4:8"]]
+ 00643a24 ["CALL", null, ["callee:0043e144:8"]]
- 006419d0 bytes 51e9f797
+ 00643a24 bytes c8e9f797
~~~


<a id="compare-94dbb3ad2ff74b32375a66f7803f8791"></a>

### [`00641a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641a04.md) → [`00643a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643a58.md) FUN_00643a58

採用 · 移動量 `+0x2054` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`006434f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00643/006434f0.md) · 呼出先 4件 [`0063dd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063dd14.md) [`00641aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00645544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00645/00645544.md) · 呼出先 4件 [`0063fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063f/0063fd70.md) [`00643b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00641a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641a04.md#insn-00641a8c) · [`00641a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641a04.md#insn-00641a9c) · [`00641ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641a04.md#insn-00641ab0)
- 新版 [`00643ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643a58.md#insn-00643ae0) · [`00643af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643a58.md#insn-00643af0) · [`00643b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643a58.md#insn-00643b04)

~~~diff
- 00641a8c ["INT_ADD", "register:40f0:8", ["const:641a8c:8", "const:4:8"]]
- 00641a8c ["CALL", null, ["callee:00643b40:8"]]
+ 00643ae0 ["INT_ADD", "register:40f0:8", ["const:643ae0:8", "const:4:8"]]
+ 00643ae0 ["CALL", null, ["callee:00643b40:8"]]
- 00641a8c bytes 18000094
+ 00643ae0 bytes 18000094
- 00641a9c ["INT_ADD", "register:40f0:8", ["const:641a9c:8", "const:4:8"]]
- 00641a9c ["CALL", null, ["callee:0063fd70:8"]]
+ 00643af0 ["INT_ADD", "register:40f0:8", ["const:643af0:8", "const:4:8"]]
+ 00643af0 ["CALL", null, ["callee:0063fd70:8"]]
- 00641a9c bytes 9ef0ff97
+ 00643af0 bytes a0f0ff97
- 00641ab0 ["INT_ADD", "register:40f0:8", ["const:641ab0:8", "const:4:8"]]
- 00641ab0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00643b04 ["INT_ADD", "register:40f0:8", ["const:643b04:8", "const:4:8"]]
+ 00643b04 ["CALL", null, ["callee:00c5cb00:8"]]
- 00641ab0 bytes cc5d1894
+ 00643b04 bytes ff631894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdddfdd638c9fce7bbc413f6c3303728"></a>

### [`00641aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md) → [`00643b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md) FUN_00643b40

採用 · 移動量 `+0x2054` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00641a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641a04.md) [`00641d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641d04.md) [`006421dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00642/006421dc.md) [`00645694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00645/00645694.md) [`006463e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00646/006463e4.md) · 呼出先 2件 [`00470d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md) [`00641f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641f60.md)
- 新版 呼出元 9件 [`00643a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643a58.md) [`00643d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643d58.md) [`00644230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00644/00644230.md) [`006476e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00647/006476e8.md) [`00648438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00648/00648438.md) · 呼出先 2件 [`00472f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md) [`00643fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643fb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00641bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md#insn-00641bec) · [`00641c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md#insn-00641c18) · [`00641c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md#insn-00641c34)
- 新版 [`00643c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md#insn-00643c40) · [`00643c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md#insn-00643c6c) · [`00643c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md#insn-00643c88)

~~~diff
- 00641bec ["INT_ADD", "register:40f0:8", ["const:641bec:8", "const:4:8"]]
- 00641bec ["CALL", null, ["callee:00643fb4:8"]]
+ 00643c40 ["INT_ADD", "register:40f0:8", ["const:643c40:8", "const:4:8"]]
+ 00643c40 ["CALL", null, ["callee:00643fb4:8"]]
- 00641bec bytes dd000094
+ 00643c40 bytes dd000094
- 00641c18 ["INT_ADD", "register:40f0:8", ["const:641c18:8", "const:4:8"]]
- 00641c18 ["CALL", null, ["callee:00472f34:8"]]
+ 00643c6c ["INT_ADD", "register:40f0:8", ["const:643c6c:8", "const:4:8"]]
+ 00643c6c ["CALL", null, ["callee:00472f34:8"]]
- 00641c18 bytes 3bbcf897
+ 00643c6c bytes b2bcf897
- 00641c34 ["INT_ADD", "register:40f0:8", ["const:641c34:8", "const:4:8"]]
- 00641c34 ["CALL", null, ["callee:00643fb4:8"]]
+ 00643c88 ["INT_ADD", "register:40f0:8", ["const:643c88:8", "const:4:8"]]
+ 00643c88 ["CALL", null, ["callee:00643fb4:8"]]
- 00641c34 bytes cb000094
+ 00643c88 bytes cb000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b063fb0d373f0ffd41311e723295ce8e"></a>

### [`00651978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651978.md) → [`006539c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/006539c4.md) FUN_006539c4

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 2件 [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0065199c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651978.md#insn-0065199c) · [`006519e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651978.md#insn-006519e4) · [`00651a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651978.md#insn-00651a04)
- 新版 [`006539e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/006539c4.md#insn-006539e8) · [`00653a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/006539c4.md#insn-00653a30) · [`00653a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/006539c4.md#insn-00653a50)

~~~diff
- 0065199c ["INT_ADD", "register:40f0:8", ["const:65199c:8", "const:4:8"]]
- 0065199c ["CALL", null, ["callee:00c5cc30:8"]]
+ 006539e8 ["INT_ADD", "register:40f0:8", ["const:6539e8:8", "const:4:8"]]
+ 006539e8 ["CALL", null, ["callee:00c5cc30:8"]]
- 0065199c bytes 5d1e1894
+ 006539e8 bytes 92241894
- 006519e4 ["INT_ADD", "register:40f0:8", ["const:6519e4:8", "const:4:8"]]
- 006519e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00653a30 ["INT_ADD", "register:40f0:8", ["const:653a30:8", "const:4:8"]]
+ 00653a30 ["CALL", null, ["callee:00c5cae0:8"]]
- 006519e4 bytes f71d1894
+ 00653a30 bytes 2c241894
- 00651a04 ["INT_ADD", "register:40f0:8", ["const:651a04:8", "const:4:8"]]
- 00651a04 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00653a50 ["INT_ADD", "register:40f0:8", ["const:653a50:8", "const:4:8"]]
+ 00653a50 ["CALL", null, ["callee:00c5cb90:8"]]
- 00651a04 bytes 1b1e1894
+ 00653a50 bytes 50241894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-602d76ac88f1ff12f9fca60ec9533d2b"></a>

### [`00651a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651a40.md) → [`00653a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653a8c.md) FUN_00653a8c

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00651aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651a40.md#insn-00651aa8) · [`00651ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651a40.md#insn-00651ae4)
- 新版 [`00653af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653a8c.md#insn-00653af4) · [`00653b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653a8c.md#insn-00653b30)

~~~diff
- 00651aa8 ["INT_ADD", "register:40f0:8", ["const:651aa8:8", "const:4:8"]]
- 00651aa8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00653af4 ["INT_ADD", "register:40f0:8", ["const:653af4:8", "const:4:8"]]
+ 00653af4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00651aa8 bytes c61d1894
+ 00653af4 bytes fb231894
- 00651ae4 ["INT_ADD", "register:40f0:8", ["const:651ae4:8", "const:4:8"]]
- 00651ae4 ["CALL", null, ["callee:0043e144:8"]]
+ 00653b30 ["INT_ADD", "register:40f0:8", ["const:653b30:8", "const:4:8"]]
+ 00653b30 ["CALL", null, ["callee:0043e144:8"]]
- 00651ae4 bytes 0ca9f797
+ 00653b30 bytes 85a9f797
~~~


<a id="compare-a976b97923dc816b9013f8c6fd28398a"></a>

### [`00651b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651b0c.md) → [`00653b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653b58.md) FUN_00653b58

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006539a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/006539a0.md) [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00651104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00651/00651104.md) [`006559ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006559ec.md) [`006b0380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0380.md) [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00651b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651b0c.md#insn-00651b44) · [`00651b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00651/00651b0c.md#insn-00651b54)
- 新版 [`00653b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653b58.md#insn-00653b90) · [`00653ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00653/00653b58.md#insn-00653ba0)

~~~diff
- 00651b44 ["INT_ADD", "register:40f0:8", ["const:651b44:8", "const:4:8"]]
- 00651b44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00653b90 ["INT_ADD", "register:40f0:8", ["const:653b90:8", "const:4:8"]]
+ 00653b90 ["CALL", null, ["callee:00c5cb00:8"]]
- 00651b44 bytes a71d1894
+ 00653b90 bytes dc231894
- 00651b54 ["INT_ADD", "register:40f0:8", ["const:651b54:8", "const:4:8"]]
- 00651b54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00653ba0 ["INT_ADD", "register:40f0:8", ["const:653ba0:8", "const:4:8"]]
+ 00653ba0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00651b54 bytes a31d1894
+ 00653ba0 bytes d8231894
~~~


<a id="compare-fcb5aa10c1d7b673b1c8d5f433c40823"></a>

### [`00652fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/00652fec.md) → [`00655038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/00655038.md) FUN_00655038

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00653018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/00652fec.md#insn-00653018)
- 新版 [`00655064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/00655038.md#insn-00655064)

~~~diff
- 00653018 ["INT_ADD", "register:40f0:8", ["const:653018:8", "const:4:8"]]
- 00653018 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00655064 ["INT_ADD", "register:40f0:8", ["const:655064:8", "const:4:8"]]
+ 00655064 ["CALL", null, ["callee:00c5cb00:8"]]
- 00653018 bytes 72181894
+ 00655064 bytes a71e1894
~~~


<a id="compare-9574993876a0a7041c47a03e225bd970"></a>

### [`00653088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/00653088.md) → [`006550d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006550d4.md) FUN_006550d4

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 3件 [`0063e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063e/0063e110.md) [`00653088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/00653088.md) [`008680b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008680b4.md) · 呼出先 2件 [`00653088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/00653088.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0064016c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00640/0064016c.md) [`006550d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006550d4.md) [`0086a8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086a/0086a8a4.md) · 呼出先 2件 [`006550d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006550d4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "006550f8",
      "incomplete_value": true,
      "site": "00655100",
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
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006530b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/00653088.md#insn-006530b4) · [`006530a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/00653088.md#insn-006530a8)
- 新版 [`00655100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006550d4.md#insn-00655100) · [`006550f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/006550d4.md#insn-006550f4)

~~~diff
- 006530b4 ["INT_ADD", "register:40f0:8", ["const:6530b4:8", "const:4:8"]]
- 006530b4 ["CALL", null, ["local:b0:8"]]
+ 00655100 ["INT_ADD", "register:40f0:8", ["const:655100:8", "const:4:8"]]
+ 00655100 ["CALL", null, ["local:b0:8"]]
- 006530b4 bytes f5ffff97
+ 00655100 bytes f5ffff97
- 006530a8 ["INT_ADD", "register:40f0:8", ["const:6530a8:8", "const:4:8"]]
- 006530a8 ["CALL", null, ["local:b0:8"]]
+ 006550f4 ["INT_ADD", "register:40f0:8", ["const:6550f4:8", "const:4:8"]]
+ 006550f4 ["CALL", null, ["local:b0:8"]]
- 006530a8 bytes f8ffff97
+ 006550f4 bytes f8ffff97
~~~


<a id="compare-2bb04071dd3d2add64e0942b7b054d70"></a>

### [`0065e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065e/0065e57c.md) → [`006605c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00660/006605c8.md) FUN_006605c8

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006591ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00659/006591ac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0065b1f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065b/0065b1f8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0065e5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065e/0065e57c.md#insn-0065e5b8)
- 新版 [`00660604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00660/006605c8.md#insn-00660604)

~~~diff
- 0065e5b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0065e5b8 ["INT_ADD", "register:40f0:8", ["const:65e5b8:8", "const:4:8"]]
- 0065e5b8 ["CALLIND", null, ["register:0:8"]]
+ 00660604 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00660604 ["INT_ADD", "register:40f0:8", ["const:660604:8", "const:4:8"]]
+ 00660604 ["CALLIND", null, ["register:0:8"]]
- 0065e5b8 bytes 00013fd6
+ 00660604 bytes 00013fd6
~~~


<a id="compare-fbd5e569fe22beffc4bf0860e31c7c78"></a>

### [`0065f284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065f/0065f284.md) → [`006612d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00661/006612d0.md) FUN_006612d0

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0065b140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065b/0065b140.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0065d18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065d/0065d18c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0065f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065f/0065f284.md#insn-0065f2c0)
- 新版 [`0066130c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00661/006612d0.md#insn-0066130c)

~~~diff
- 0065f2c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0065f2c0 ["INT_ADD", "register:40f0:8", ["const:65f2c0:8", "const:4:8"]]
- 0065f2c0 ["CALLIND", null, ["register:0:8"]]
+ 0066130c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0066130c ["INT_ADD", "register:40f0:8", ["const:66130c:8", "const:4:8"]]
+ 0066130c ["CALLIND", null, ["register:0:8"]]
- 0065f2c0 bytes 00013fd6
+ 0066130c bytes 00013fd6
~~~


<a id="compare-8d5c37e8d8517b05285fd575b4e0a3d7"></a>

### [`00660074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00660/00660074.md) → [`006620c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00662/006620c0.md) FUN_006620c0

採用 · 移動量 `+0x204c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00658888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/00658888.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`0066019c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00660/0066019c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0065a8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065a/0065a8d4.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`006621e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00662/006621e8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006600ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00660/00660074.md#insn-006600ac) · [`006600cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00660/00660074.md#insn-006600cc) · [`00660104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00660/00660074.md#insn-00660104)
- 新版 [`006620f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00662/006620c0.md#insn-006620f8) · [`00662118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00662/006620c0.md#insn-00662118) · [`00662150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00662/006620c0.md#insn-00662150)

~~~diff
- 006600ac ["INT_ADD", "register:40f0:8", ["const:6600ac:8", "const:4:8"]]
- 006600ac ["CALL", null, ["callee:006621e8:8"]]
+ 006620f8 ["INT_ADD", "register:40f0:8", ["const:6620f8:8", "const:4:8"]]
+ 006620f8 ["CALL", null, ["callee:006621e8:8"]]
- 006600ac bytes 3c000094
+ 006620f8 bytes 3c000094
- 006600cc ["INT_ADD", "register:40f0:8", ["const:6600cc:8", "const:4:8"]]
- 006600cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00662118 ["INT_ADD", "register:40f0:8", ["const:662118:8", "const:4:8"]]
+ 00662118 ["CALL", null, ["callee:00c5cae0:8"]]
- 006600cc bytes 3de41794
+ 00662118 bytes 72ea1794
- 00660104 ["INT_ADD", "register:40f0:8", ["const:660104:8", "const:4:8"]]
- 00660104 ["CALL", null, ["callee:00542cfc:8"]]
+ 00662150 ["INT_ADD", "register:40f0:8", ["const:662150:8", "const:4:8"]]
+ 00662150 ["CALL", null, ["callee:00542cfc:8"]]
- 00660104 bytes 7282fb97
+ 00662150 bytes eb82fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8024a9aefc47da5c5abdb996996ac77"></a>

### [`00662dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md) → [`00664e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md) FUN_00664e38

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00662d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662d9c.md) [`00662dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md) · 呼出先 2件 [`00662dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00664de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664de8.md) [`00664e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md) · 呼出先 2件 [`00664e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00662e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md#insn-00662e08) · [`00662e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md#insn-00662e14) · [`00662e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662dec.md#insn-00662e24)
- 新版 [`00664e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md#insn-00664e54) · [`00664e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md#insn-00664e60) · [`00664e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664e38.md#insn-00664e70)

~~~diff
- 00662e08 ["INT_ADD", "register:40f0:8", ["const:662e08:8", "const:4:8"]]
- 00662e08 ["CALL", null, ["local:b0:8"]]
+ 00664e54 ["INT_ADD", "register:40f0:8", ["const:664e54:8", "const:4:8"]]
+ 00664e54 ["CALL", null, ["local:b0:8"]]
- 00662e08 bytes f9ffff97
+ 00664e54 bytes f9ffff97
- 00662e14 ["INT_ADD", "register:40f0:8", ["const:662e14:8", "const:4:8"]]
- 00662e14 ["CALL", null, ["local:b0:8"]]
+ 00664e60 ["INT_ADD", "register:40f0:8", ["const:664e60:8", "const:4:8"]]
+ 00664e60 ["CALL", null, ["local:b0:8"]]
- 00662e14 bytes f6ffff97
+ 00664e60 bytes f6ffff97
- 00662e24 ["INT_ADD", "register:40f0:8", ["const:662e24:8", "const:4:8"]]
- 00662e24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00664e70 ["INT_ADD", "register:40f0:8", ["const:664e70:8", "const:4:8"]]
+ 00664e70 ["CALL", null, ["callee:00c5cb00:8"]]
- 00662e24 bytes efd81794
+ 00664e70 bytes 24df1794
~~~


<a id="compare-b738cf1f786bd217c1b63769df8c75a9"></a>

### [`00665790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665790.md) → [`006677dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/006677dc.md) FUN_006677dc

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) · 呼出先 2件 [`00663f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00663/00663f90.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 3件 [`0094c294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094c/0094c294.md) [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) [`0099b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0099b/0099b4e8.md) · 呼出先 2件 [`00665fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00665/00665fdc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006657a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665790.md#insn-006657a0) · [`006657ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665790.md#insn-006657ac)
- 新版 [`006677ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/006677dc.md#insn-006677ec) · [`006677f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/006677dc.md#insn-006677f8)

~~~diff
- 006657a0 ["INT_ADD", "register:40f0:8", ["const:6657a0:8", "const:4:8"]]
- 006657a0 ["CALL", null, ["callee:00854db4:8"]]
+ 006677ec ["INT_ADD", "register:40f0:8", ["const:6677ec:8", "const:4:8"]]
+ 006677ec ["CALL", null, ["callee:00854db4:8"]]
- 006657a0 bytes adb30794
+ 006677ec bytes 72b50794
- 006657ac ["INT_ADD", "register:40f0:8", ["const:6657ac:8", "const:4:8"]]
- 006657ac ["CALL", null, ["callee:00665fdc:8"]]
+ 006677f8 ["INT_ADD", "register:40f0:8", ["const:6677f8:8", "const:4:8"]]
+ 006677f8 ["CALL", null, ["callee:00665fdc:8"]]
- 006657ac bytes f9f9ff97
+ 006677f8 bytes f9f9ff97
~~~


<a id="compare-ef622782da72f20d0bd9b7b9af9e08ee"></a>

### [`006665ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/006665ec.md) → [`00668638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668638.md) FUN_00668638

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00666164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666164.md) [`00666720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666720.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00667a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/00667a20.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`006681b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/006681b0.md) [`0066876c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/0066876c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00669a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00666648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/006665ec.md#insn-00666648) · [`00666658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/006665ec.md#insn-00666658) · [`0066668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/006665ec.md#insn-0066668c)
- 新版 [`00668694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668638.md#insn-00668694) · [`006686a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668638.md#insn-006686a4) · [`006686d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668638.md#insn-006686d8)

~~~diff
- 00666648 ["INT_ADD", "register:40f0:8", ["const:666648:8", "const:4:8"]]
- 00666648 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00668694 ["INT_ADD", "register:40f0:8", ["const:668694:8", "const:4:8"]]
+ 00668694 ["CALL", null, ["callee:0043e0c0:8"]]
- 00666648 bytes 1256f797
+ 00668694 bytes 8b56f797
- 00666658 ["INT_ADD", "register:40f0:8", ["const:666658:8", "const:4:8"]]
- 00666658 ["CALL", null, ["callee:0043e0c0:8"]]
+ 006686a4 ["INT_ADD", "register:40f0:8", ["const:6686a4:8", "const:4:8"]]
+ 006686a4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00666658 bytes 0e56f797
+ 006686a4 bytes 8756f797
- 0066668c ["INT_ADD", "register:40f0:8", ["const:66668c:8", "const:4:8"]]
- 0066668c ["CALL", null, ["callee:00669a6c:8"]]
+ 006686d8 ["INT_ADD", "register:40f0:8", ["const:6686d8:8", "const:4:8"]]
+ 006686d8 ["CALL", null, ["callee:00669a6c:8"]]
- 0066668c bytes e5040094
+ 006686d8 bytes e5040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-440c978dbe9a2264e5591e6b5ebc3e58"></a>

### [`006679dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/006679dc.md) → [`00669a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a28.md) FUN_00669a28

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0066580c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/0066580c.md) [`006679dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/006679dc.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 2件 [`006679dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/006679dc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`00667858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/00667858.md) [`00669a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a28.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0098995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00989/0098995c.md) [`0099210c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00992/0099210c.md) · 呼出先 2件 [`00669a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a28.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`006679fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/006679dc.md#insn-006679fc) · [`00667a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00667/006679dc.md#insn-00667a08)
- 新版 [`00669a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a28.md#insn-00669a48) · [`00669a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00669/00669a28.md#insn-00669a54)

~~~diff
- 006679fc ["INT_ADD", "register:40f0:8", ["const:6679fc:8", "const:4:8"]]
- 006679fc ["CALL", null, ["local:b0:8"]]
+ 00669a48 ["INT_ADD", "register:40f0:8", ["const:669a48:8", "const:4:8"]]
+ 00669a48 ["CALL", null, ["local:b0:8"]]
- 006679fc bytes f8ffff97
+ 00669a48 bytes f8ffff97
- 00667a08 ["INT_ADD", "register:40f0:8", ["const:667a08:8", "const:4:8"]]
- 00667a08 ["CALL", null, ["local:b0:8"]]
+ 00669a54 ["INT_ADD", "register:40f0:8", ["const:669a54:8", "const:4:8"]]
+ 00669a54 ["CALL", null, ["local:b0:8"]]
- 00667a08 bytes f5ffff97
+ 00669a54 bytes f5ffff97
~~~


<a id="compare-36e9a628fdc782149b36222dff04f45e"></a>

### [`00668720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668720.md) → [`0066a76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066a76c.md) FUN_0066a76c

採用 · 移動量 `+0x204c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00668864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668864.md) · 呼出先 4件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0066a8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066a8b0.md) · 呼出先 4件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00668760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668720.md#insn-00668760) · [`00668770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668720.md#insn-00668770) · [`00668780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668720.md#insn-00668780)
- 新版 [`0066a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066a76c.md#insn-0066a7ac) · [`0066a7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066a76c.md#insn-0066a7bc) · [`0066a7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066a76c.md#insn-0066a7cc)

~~~diff
- 00668760 ["INT_ADD", "register:40f0:8", ["const:668760:8", "const:4:8"]]
- 00668760 ["CALL", null, ["callee:00489edc:8"]]
+ 0066a7ac ["INT_ADD", "register:40f0:8", ["const:66a7ac:8", "const:4:8"]]
+ 0066a7ac ["CALL", null, ["callee:00489edc:8"]]
- 00668760 bytes 537df897
+ 0066a7ac bytes cc7df897
- 00668770 ["INT_ADD", "register:40f0:8", ["const:668770:8", "const:4:8"]]
- 00668770 ["CALL", null, ["callee:00489edc:8"]]
+ 0066a7bc ["INT_ADD", "register:40f0:8", ["const:66a7bc:8", "const:4:8"]]
+ 0066a7bc ["CALL", null, ["callee:00489edc:8"]]
- 00668770 bytes 4f7df897
+ 0066a7bc bytes c87df897
- 00668780 ["INT_ADD", "register:40f0:8", ["const:668780:8", "const:4:8"]]
- 00668780 ["CALL", null, ["callee:00489edc:8"]]
+ 0066a7cc ["INT_ADD", "register:40f0:8", ["const:66a7cc:8", "const:4:8"]]
+ 0066a7cc ["CALL", null, ["callee:00489edc:8"]]
- 00668780 bytes 4b7df897
+ 0066a7cc bytes c47df897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49d8c39512c0d4fe91daa89c97708740"></a>

### [`00668ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668ba4.md) → [`0066abf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066abf0.md) FUN_0066abf0

採用 · 移動量 `+0x204c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00668cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668cec.md) [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`007c9dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c9/007c9dec.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 4件 [`0066ad38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066ad38.md) [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) [`007ccc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cc/007ccc58.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00668c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668ba4.md#insn-00668c3c) · [`00668c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668ba4.md#insn-00668c80)
- 新版 [`0066ac88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066abf0.md#insn-0066ac88) · [`0066accc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066abf0.md#insn-0066accc)

~~~diff
- 00668c3c ["INT_ADD", "register:40f0:8", ["const:668c3c:8", "const:4:8"]]
- 00668c3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0066ac88 ["INT_ADD", "register:40f0:8", ["const:66ac88:8", "const:4:8"]]
+ 0066ac88 ["CALL", null, ["callee:00c5cae0:8"]]
- 00668c3c bytes 61c11794
+ 0066ac88 bytes 96c71794
- 00668c80 ["INT_ADD", "register:40f0:8", ["const:668c80:8", "const:4:8"]]
- 00668c80 ["CALL", null, ["callee:0043e144:8"]]
+ 0066accc ["INT_ADD", "register:40f0:8", ["const:66accc:8", "const:4:8"]]
+ 0066accc ["CALL", null, ["callee:0043e144:8"]]
- 00668c80 bytes a54cf797
+ 0066accc bytes 1e4df797
~~~


<a id="compare-f70d6682f46f89352196a322796342eb"></a>

### [`00668cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668cec.md) → [`0066ad38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066ad38.md) FUN_0066ad38

採用 · 移動量 `+0x204c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`006c07c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c0/006c07c0.md) [`007c9dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c9/007c9dec.md) [`007f3008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f3/007f3008.md) [`007f3470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f3/007f3470.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00668ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668ba4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 5件 [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) [`006c27e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c2/006c27e0.md) [`007ccc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cc/007ccc58.md) [`007f5678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f5/007f5678.md) [`007f5ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f5/007f5ae0.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0066abf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066abf0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00668d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668cec.md#insn-00668d0c) · [`00668d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668cec.md#insn-00668d5c) · [`00668da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00668/00668cec.md#insn-00668da0)
- 新版 [`0066ad58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066ad38.md#insn-0066ad58) · [`0066ada8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066ad38.md#insn-0066ada8) · [`0066adec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066a/0066ad38.md#insn-0066adec)

~~~diff
- 00668d0c ["INT_ADD", "register:40f0:8", ["const:668d0c:8", "const:4:8"]]
- 00668d0c ["CALL", null, ["callee:0066abf0:8"]]
+ 0066ad58 ["INT_ADD", "register:40f0:8", ["const:66ad58:8", "const:4:8"]]
+ 0066ad58 ["CALL", null, ["callee:0066abf0:8"]]
- 00668d0c bytes a6ffff97
+ 0066ad58 bytes a6ffff97
- 00668d5c ["INT_ADD", "register:40f0:8", ["const:668d5c:8", "const:4:8"]]
- 00668d5c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0066ada8 ["INT_ADD", "register:40f0:8", ["const:66ada8:8", "const:4:8"]]
+ 0066ada8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00668d5c bytes 19c11794
+ 0066ada8 bytes 4ec71794
- 00668da0 ["INT_ADD", "register:40f0:8", ["const:668da0:8", "const:4:8"]]
- 00668da0 ["CALL", null, ["callee:0043e144:8"]]
+ 0066adec ["INT_ADD", "register:40f0:8", ["const:66adec:8", "const:4:8"]]
+ 0066adec ["CALL", null, ["callee:0043e144:8"]]
- 00668da0 bytes 5d4cf797
+ 0066adec bytes d64cf797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d5a3a88369117e986d034d6c8286cea"></a>

### [`0066bda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bda4.md) → [`0066ddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066ddf0.md) FUN_0066ddf0

採用 · 移動量 `+0x204c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f918.md) · 呼出先 1件 [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)
- 新版 呼出元 1件 [`00a32ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32ac4.md) · 呼出先 1件 [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0066bdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bda4.md#insn-0066bdc4)
- 新版 [`0066de10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066ddf0.md#insn-0066de10)

~~~diff
- 0066bdc4 ["INT_ADD", "register:40f0:8", ["const:66bdc4:8", "const:4:8"]]
- 0066bdc4 ["CALL", null, ["callee:00483188:8"]]
+ 0066de10 ["INT_ADD", "register:40f0:8", ["const:66de10:8", "const:4:8"]]
+ 0066de10 ["CALL", null, ["callee:00483188:8"]]
- 0066bdc4 bytes 6554f897
+ 0066de10 bytes de54f897
~~~


<a id="compare-dae37dd9cf25ae83e5a9179f95f8563c"></a>

### [`0067cb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067c/0067cb6c.md) → [`0067ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0067e/0067ebb4.md) FUN_0067ebb4

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) · 呼出先 1件 [`0067cc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067c/0067cc28.md)
- 新版 呼出元 1件 [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) · 呼出先 1件 [`0067ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0067e/0067ec70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0067cb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067c/0067cb6c.md#insn-0067cb9c)
- 新版 [`0067ebe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0067e/0067ebb4.md#insn-0067ebe4)

~~~diff
- 0067cb9c ["INT_ADD", "register:40f0:8", ["const:67cb9c:8", "const:4:8"]]
- 0067cb9c ["CALL", null, ["callee:0067ec70:8"]]
+ 0067ebe4 ["INT_ADD", "register:40f0:8", ["const:67ebe4:8", "const:4:8"]]
+ 0067ebe4 ["CALL", null, ["callee:0067ec70:8"]]
- 0067cb9c bytes 23000094
+ 0067ebe4 bytes 23000094
~~~


<a id="compare-7982c932f1125759a4db41eacb440231"></a>

### [`0067e90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e90c.md) → [`00680954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680954.md) FUN_00680954

採用 · 移動量 `+0x2048` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0067e920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e90c.md#insn-0067e920) · [`0067e928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e90c.md#insn-0067e928) · [`0067e930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e90c.md#insn-0067e930)
- 新版 [`00680968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680954.md#insn-00680968) · [`00680970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680954.md#insn-00680970) · [`00680978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680954.md#insn-00680978)

~~~diff
- 0067e920 ["INT_ADD", "register:40f0:8", ["const:67e920:8", "const:4:8"]]
- 0067e920 ["CALL", null, ["callee:0047157c:8"]]
+ 00680968 ["INT_ADD", "register:40f0:8", ["const:680968:8", "const:4:8"]]
+ 00680968 ["CALL", null, ["callee:0047157c:8"]]
- 0067e920 bytes 8bc2f797
+ 00680968 bytes 05c3f797
- 0067e928 ["INT_ADD", "register:40f0:8", ["const:67e928:8", "const:4:8"]]
- 0067e928 ["CALL", null, ["callee:0047157c:8"]]
+ 00680970 ["INT_ADD", "register:40f0:8", ["const:680970:8", "const:4:8"]]
+ 00680970 ["CALL", null, ["callee:0047157c:8"]]
- 0067e928 bytes 89c2f797
+ 00680970 bytes 03c3f797
- 0067e930 ["INT_ADD", "register:40f0:8", ["const:67e930:8", "const:4:8"]]
- 0067e930 ["CALL", null, ["callee:0047157c:8"]]
+ 00680978 ["INT_ADD", "register:40f0:8", ["const:680978:8", "const:4:8"]]
+ 00680978 ["CALL", null, ["callee:0047157c:8"]]
- 0067e930 bytes 87c2f797
+ 00680978 bytes 01c3f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37387e6caa6be1f0a408d3b7445921c1"></a>

### [`00685284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/00685284.md) → [`006872bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00687/006872bc.md) FUN_006872bc

採用 · 移動量 `+0x2038` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d9384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9384.md) [`00965340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965340.md) · 呼出先 2件 [`0069226c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/0069226c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 2件 [`005db5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db5b0.md) [`00968510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00968/00968510.md) · 呼出先 2件 [`006942a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/006942a4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00685294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/00685284.md#insn-00685294) · [`006852d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00685/00685284.md#insn-006852d4)
- 新版 [`006872cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00687/006872bc.md#insn-006872cc) · [`0068730c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00687/006872bc.md#insn-0068730c)

~~~diff
- 00685294 ["INT_ADD", "register:40f0:8", ["const:685294:8", "const:4:8"]]
- 00685294 ["CALL", null, ["callee:00854db4:8"]]
+ 006872cc ["INT_ADD", "register:40f0:8", ["const:6872cc:8", "const:4:8"]]
+ 006872cc ["CALL", null, ["callee:00854db4:8"]]
- 00685294 bytes f0340794
+ 006872cc bytes ba360794
- 006852d4 ["INT_ADD", "register:40f0:8", ["const:6852d4:8", "const:4:8"]]
- 006852d4 ["CALL", null, ["callee:006942a4:8"]]
+ 0068730c ["INT_ADD", "register:40f0:8", ["const:68730c:8", "const:4:8"]]
+ 0068730c ["CALL", null, ["callee:006942a4:8"]]
- 006852d4 bytes e6330094
+ 0068730c bytes e6330094
~~~


<a id="compare-787272cfe7ee2caa376ec859a3725f63"></a>

### [`00687a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00687/00687a28.md) → [`00689a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00689/00689a60.md) FUN_00689a60

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 22件 [`005c465c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c465c.md) [`005c49a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c49a0.md) [`005c4d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c4d58.md) [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) · 呼出先 1件 [`00692244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00692/00692244.md)
- 新版 呼出元 22件 [`005c6888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6888.md) [`005c6bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6bcc.md) [`005c6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6f84.md) [`005c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c8fa4.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) · 呼出先 1件 [`0069427c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00694/0069427c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00687a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00687/00687a28.md#insn-00687a4c)
- 新版 [`00689a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00689/00689a60.md#insn-00689a84)

~~~diff
- 00687a4c ["INT_ADD", "register:40f0:8", ["const:687a4c:8", "const:4:8"]]
- 00687a4c ["CALL", null, ["callee:0069427c:8"]]
+ 00689a84 ["INT_ADD", "register:40f0:8", ["const:689a84:8", "const:4:8"]]
+ 00689a84 ["CALL", null, ["callee:0069427c:8"]]
- 00687a4c bytes fe290094
+ 00689a84 bytes fe290094
~~~


<a id="compare-b3d47d5cd4275aa1fd0c20533e833cbf"></a>

### [`00688260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688260.md) → [`0068a298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068a/0068a298.md) FUN_0068a298

採用 · 移動量 `+0x2038` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005c4d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c4d58.md) [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) · 呼出先 2件 [`00664fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664fcc.md) [`00688190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688190.md)
- 新版 呼出元 3件 [`005c6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6f84.md) [`005c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c8fa4.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) · 呼出先 2件 [`00667018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00667/00667018.md) [`0068a1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068a/0068a1c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00688270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688260.md#insn-00688270) · [`00688280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688260.md#insn-00688280)
- 新版 [`0068a2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068a/0068a298.md#insn-0068a2a8) · [`0068a2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068a/0068a298.md#insn-0068a2b8)

~~~diff
- 00688270 ["INT_ADD", "register:40f0:8", ["const:688270:8", "const:4:8"]]
- 00688270 ["CALL", null, ["callee:0068a1c8:8"]]
+ 0068a2a8 ["INT_ADD", "register:40f0:8", ["const:68a2a8:8", "const:4:8"]]
+ 0068a2a8 ["CALL", null, ["callee:0068a1c8:8"]]
- 00688270 bytes c8ffff97
+ 0068a2a8 bytes c8ffff97
- 00688280 ["INT_ADD", "register:40f0:8", ["const:688280:8", "const:4:8"]]
- 00688280 ["CALL", null, ["callee:00667018:8"]]
+ 0068a2b8 ["INT_ADD", "register:40f0:8", ["const:68a2b8:8", "const:4:8"]]
+ 0068a2b8 ["CALL", null, ["callee:00667018:8"]]
- 00688280 bytes 5373ff97
+ 0068a2b8 bytes 5873ff97
~~~



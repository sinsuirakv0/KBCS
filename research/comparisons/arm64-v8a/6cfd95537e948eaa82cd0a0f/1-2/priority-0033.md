# v16.0.4 → v16.1.0 · 最優先の変更候補 (33)

[一覧の目次](README.md)

<a id="compare-78517d335627b74161532651c24dcb13"></a>

### [`006fa6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md) → [`006fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fc7b0.md) FUN_006fc7b0

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006e4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4264.md) [`006fa6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md) [`006fabb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md) · 呼出先 4件 [`006fa6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md) [`006fa9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa9ec.md) [`006fabb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md) [`006fae7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fae7c.md)
- 新版 呼出元 3件 [`006e6348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6348.md) [`006fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fc7b0.md) [`006fcc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcc7c.md) · 呼出先 4件 [`006fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fc7b0.md) [`006fcab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcab4.md) [`006fcc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcc7c.md) [`006fcf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcf44.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 69.95% / 新版 69.95%

CFGの説明率　旧版 32.50% / 新版 35.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 1件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fa7b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fa8d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fa93c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:006fa704",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fc7e8"
      ]
    ],
    [
      "unmatched:006fa734",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fa9ec"
      ]
    ],
    [
      "unmatched:006fa7a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fa9ec"
      ]
    ]
  ],
  "added": [
    [
      "006fc7cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fc7e8"
      ]
    ],
    [
      "006fc7fc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fcab4"
      ]
    ],
    [
      "006fc868",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fcab4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fa704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md#insn-006fa704) · [`006fa7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md#insn-006fa7b8) · [`006fa7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md#insn-006fa7bc)

~~~diff
- 006fa704 ["CBRANCH", null, ["local:b3:8", "register:102:1"]]
- 006fa704 bytes e2000054
- 006fa7b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4:8"]]
- 006fa7b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 006fa7b8 bytes 090500b9
- 006fa7bc ["INT_EQUAL", "tmp:0:1", ["register:40c0:8", "const:0:8"]]
- 006fa7bc ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 006fa7bc bytes f8fdffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d58b7dce8f9e9174fcf11da5eed50df"></a>

### [`006fabb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md) → [`006fcc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcc7c.md) FUN_006fcc7c

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006fa6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md) · 呼出先 2件 [`006fa6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa6e8.md) [`006fa9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa9ec.md)
- 新版 呼出元 1件 [`006fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fc7b0.md) · 呼出先 2件 [`006fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fc7b0.md) [`006fcab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcab4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.96% / 新版 85.96%

CFGの説明率　旧版 54.55% / 新版 51.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 3件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fac70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fad5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006fcd38"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fccc0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fa9ec"
      ]
    ],
    [
      "unmatched:006fac50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fcce0"
      ]
    ],
    [
      "unmatched:006fac74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fcce0"
      ]
    ]
  ],
  "added": [
    [
      "006fccc0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006fcab4"
      ]
    ],
    [
      "006fcd18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fcce0"
      ]
    ],
    [
      "006fcd3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fcce0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fabf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md#insn-006fabf8) · [`006fac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md#insn-006fac50) · [`006fac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fabb4.md#insn-006fac70)
- 新版 [`006fccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fc/006fcc7c.md#insn-006fccc0)

~~~diff
- 006fabf8 ["INT_ADD", "register:40f0:8", ["const:6fabf8:8", "const:4:8"]]
- 006fabf8 ["CALL", null, ["ram:6fa9ec:8"]]
+ 006fccc0 ["INT_ADD", "register:40f0:8", ["const:6fccc0:8", "const:4:8"]]
+ 006fccc0 ["CALL", null, ["ram:6fcab4:8"]]
- 006fabf8 bytes 7dffff97
+ 006fccc0 bytes 7dffff97
- 006fac50 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 006fac50 bytes 40feff54
- 006fac70 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 006fac70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 006fac70 bytes 080300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc185d598fce811d779245ed4683a9cc"></a>

### [`006fb4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb4fc.md) → [`006fd5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd5c4.md) FUN_006fd5c4

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006fd5d8",
      "incomplete_value": false,
      "site": "006fd5dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fb510",
      "incomplete_value": false,
      "site": "006fb514",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fd5dc",
      "DATA",
      [
        "storage",
        "00c77d48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006fd5dc",
      "DATA",
      [
        "storage",
        "00c7b668",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fb508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb4fc.md#insn-006fb508) · [`006fb50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb4fc.md#insn-006fb50c) · [`006fb510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb4fc.md#insn-006fb510)
- 新版 [`006fd5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd5c4.md#insn-006fd5d0) · [`006fd5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd5c4.md#insn-006fd5d4) · [`006fd5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd5c4.md#insn-006fd5d8)

~~~diff
- 006fb508 ["INT_ADD", "register:40f0:8", ["const:6fb508:8", "const:4:8"]]
- 006fb508 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006fd5d0 ["INT_ADD", "register:40f0:8", ["const:6fd5d0:8", "const:4:8"]]
+ 006fd5d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fb508 bytes 2e771594
+ 006fd5d0 bytes 447d1594
- 006fb50c ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006fd5d4 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fb50c bytes e82b0090
+ 006fd5d4 bytes e82b00d0
- 006fb510 ["COPY", "tmp:0:8", ["const:d48:8"]]
- 006fb510 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fb510 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fb510 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006fd5d8 ["COPY", "tmp:0:8", ["const:668:8"]]
+ 006fd5d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006fd5d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006fd5d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fb510 bytes 08213591
+ 006fd5d8 bytes 08a11991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-039eb5093fa6ace5577bea0416b31838"></a>

### [`006fb5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb5a0.md) → [`006fd668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd668.md) FUN_006fd668

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006fd68c",
      "incomplete_value": false,
      "site": "006fd690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fb5c4",
      "incomplete_value": false,
      "site": "006fb5c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fd690",
      "DATA",
      [
        "storage",
        "00c77dc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006fd690",
      "DATA",
      [
        "storage",
        "00c7b6e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fb5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb5a0.md#insn-006fb5b4) · [`006fb5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb5a0.md#insn-006fb5c0) · [`006fb5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fb5a0.md#insn-006fb5c4)
- 新版 [`006fd67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd668.md#insn-006fd67c) · [`006fd688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd668.md#insn-006fd688) · [`006fd68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fd668.md#insn-006fd68c)

~~~diff
- 006fb5b4 ["INT_ADD", "register:40f0:8", ["const:6fb5b4:8", "const:4:8"]]
- 006fb5b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006fd67c ["INT_ADD", "register:40f0:8", ["const:6fd67c:8", "const:4:8"]]
+ 006fd67c ["CALL", null, ["callee:00c5cae0:8"]]
- 006fb5b4 bytes 03771594
+ 006fd67c bytes 197d1594
- 006fb5c0 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006fd688 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fb5c0 bytes e82b0090
+ 006fd688 bytes e82b00d0
- 006fb5c4 ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 006fb5c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fb5c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fb5c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006fd68c ["COPY", "tmp:0:8", ["const:6e8:8"]]
+ 006fd68c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006fd68c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006fd68c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fb5c4 bytes 08213791
+ 006fd68c bytes 08a11b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5579c85680d38f9ff1592cefe064ba33"></a>

### [`006fbcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbcd4.md) → [`006fdd9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdd9c.md) FUN_006fdd9c

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006fddc0",
      "incomplete_value": false,
      "site": "006fddc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:758:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fbcf8",
      "incomplete_value": false,
      "site": "006fbcf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:e38:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fddc0",
      "DATA",
      [
        "storage",
        "00c77e38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006fddc0",
      "DATA",
      [
        "storage",
        "00c7b758",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fbce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbcd4.md#insn-006fbce8) · [`006fbcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbcd4.md#insn-006fbcf0) · [`006fbcf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbcd4.md#insn-006fbcf4)
- 新版 [`006fddb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdd9c.md#insn-006fddb0) · [`006fddb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdd9c.md#insn-006fddb8) · [`006fddbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdd9c.md#insn-006fddbc)

~~~diff
- 006fbce8 ["INT_ADD", "register:40f0:8", ["const:6fbce8:8", "const:4:8"]]
- 006fbce8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006fddb0 ["INT_ADD", "register:40f0:8", ["const:6fddb0:8", "const:4:8"]]
+ 006fddb0 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fbce8 bytes 36751594
+ 006fddb0 bytes 4c7b1594
- 006fbcf0 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006fddb8 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fbcf0 bytes e82b0090
+ 006fddb8 bytes e82b00d0
- 006fbcf4 ["COPY", "tmp:0:8", ["const:e38:8"]]
- 006fbcf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fbcf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fbcf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006fddbc ["COPY", "tmp:0:8", ["const:758:8"]]
+ 006fddbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006fddbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006fddbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fbcf4 bytes 08e13891
+ 006fddbc bytes 08611d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-268179663e1fa46d46d90fde8617aae8"></a>

### [`006fbe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbe4c.md) → [`006fdf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdf14.md) FUN_006fdf14

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006fdf34",
      "incomplete_value": false,
      "site": "006fdf38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fbe6c",
      "incomplete_value": false,
      "site": "006fbe70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fdf38",
      "DATA",
      [
        "storage",
        "00c77ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006fdf38",
      "DATA",
      [
        "storage",
        "00c7b7e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fbe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbe4c.md#insn-006fbe60) · [`006fbe68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbe4c.md#insn-006fbe68) · [`006fbe6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fb/006fbe4c.md#insn-006fbe6c)
- 新版 [`006fdf28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdf14.md#insn-006fdf28) · [`006fdf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdf14.md#insn-006fdf30) · [`006fdf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fd/006fdf14.md#insn-006fdf34)

~~~diff
- 006fbe60 ["INT_ADD", "register:40f0:8", ["const:6fbe60:8", "const:4:8"]]
- 006fbe60 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006fdf28 ["INT_ADD", "register:40f0:8", ["const:6fdf28:8", "const:4:8"]]
+ 006fdf28 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fbe60 bytes d8741594
+ 006fdf28 bytes ee7a1594
- 006fbe68 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006fdf30 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fbe68 bytes e82b0090
+ 006fdf30 bytes e82b00d0
- 006fbe6c ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 006fbe6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fbe6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fbe6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006fdf34 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 006fdf34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006fdf34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006fdf34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fbe6c bytes 08213b91
+ 006fdf34 bytes 08a11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eea53a0b5879de38aa56c32649e218ba"></a>

### [`006fc070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc070.md) → [`006fe138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe138.md) FUN_006fe138

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006fe15c",
      "incomplete_value": false,
      "site": "006fe15c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fc094",
      "incomplete_value": false,
      "site": "006fc094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:f48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fe15c",
      "DATA",
      [
        "storage",
        "00c77f48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006fe15c",
      "DATA",
      [
        "storage",
        "00c7b868",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fc084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc070.md#insn-006fc084) · [`006fc08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc070.md#insn-006fc08c) · [`006fc090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc070.md#insn-006fc090)
- 新版 [`006fe14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe138.md#insn-006fe14c) · [`006fe154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe138.md#insn-006fe154) · [`006fe158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe138.md#insn-006fe158)

~~~diff
- 006fc084 ["INT_ADD", "register:40f0:8", ["const:6fc084:8", "const:4:8"]]
- 006fc084 ["CALL", null, ["callee:00c5cae0:8"]]
+ 006fe14c ["INT_ADD", "register:40f0:8", ["const:6fe14c:8", "const:4:8"]]
+ 006fe14c ["CALL", null, ["callee:00c5cae0:8"]]
- 006fc084 bytes 4f741594
+ 006fe14c bytes 657a1594
- 006fc08c ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006fe154 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fc08c bytes c82b00f0
+ 006fe154 bytes e82b00b0
- 006fc090 ["COPY", "tmp:0:8", ["const:f48:8"]]
- 006fc090 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fc090 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fc090 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006fe158 ["COPY", "tmp:0:8", ["const:868:8"]]
+ 006fe158 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006fe158 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006fe158 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fc090 bytes 08213d91
+ 006fe158 bytes 08a12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f4f0b8b2f46d7e3bc1d12d06913a465"></a>

### [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) → [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) FUN_006fe2ac

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`006e57e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e5/006e57e8.md) [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) [`006fc570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md) · 呼出先 5件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) [`006fc570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md) [`006fc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 3件 [`006e78cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e7/006e78cc.md) [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) [`006fe638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe638.md) · 呼出先 5件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) [`006fe638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe638.md) [`006fe988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 91.63% / 新版 91.63%

CFGの説明率　旧版 84.85% / 新版 88.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 8件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fc4c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fc4c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006fe588"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fe304",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006fe318",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006fe394",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ]
  ],
  "added": [
    [
      "006fe304",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fe318",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fe394",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fc23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md#insn-006fc23c) · [`006fc250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md#insn-006fc250) · [`006fc2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md#insn-006fc2cc)
- 新版 [`006fe304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md#insn-006fe304) · [`006fe318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md#insn-006fe318) · [`006fe394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md#insn-006fe394)

~~~diff
- 006fc23c ["INT_ADD", "register:40f0:8", ["const:6fc23c:8", "const:4:8"]]
- 006fc23c ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe304 ["INT_ADD", "register:40f0:8", ["const:6fe304:8", "const:4:8"]]
+ 006fe304 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc23c bytes 27a3ff97
+ 006fe304 bytes 2ea3ff97
- 006fc250 ["INT_ADD", "register:40f0:8", ["const:6fc250:8", "const:4:8"]]
- 006fc250 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe318 ["INT_ADD", "register:40f0:8", ["const:6fe318:8", "const:4:8"]]
+ 006fe318 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc250 bytes 22a3ff97
+ 006fe318 bytes 29a3ff97
- 006fc2cc ["INT_ADD", "register:40f0:8", ["const:6fc2cc:8", "const:4:8"]]
- 006fc2cc ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe394 ["INT_ADD", "register:40f0:8", ["const:6fe394:8", "const:4:8"]]
+ 006fe394 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc2cc bytes 03a3ff97
+ 006fe394 bytes 0aa3ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67d4dad7c25b967825c1feab14d7ddc4"></a>

### [`006fc570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md) → [`006fe638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe638.md) FUN_006fe638

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) · 呼出先 3件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) · 呼出先 3件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 92.45% / 新版 92.45%

CFGの説明率　旧版 63.24% / 新版 61.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fc80c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fc80c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "006fe8d4"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fe688",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006fe69c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "unmatched:006fc650",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fe6bc"
      ]
    ]
  ],
  "added": [
    [
      "006fe688",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fe69c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fe718",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "006fe6bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fc5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md#insn-006fc5c0) · [`006fc5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md#insn-006fc5d4) · [`006fc650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc570.md#insn-006fc650)
- 新版 [`006fe688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe638.md#insn-006fe688) · [`006fe69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe638.md#insn-006fe69c)

~~~diff
- 006fc5c0 ["INT_ADD", "register:40f0:8", ["const:6fc5c0:8", "const:4:8"]]
- 006fc5c0 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe688 ["INT_ADD", "register:40f0:8", ["const:6fe688:8", "const:4:8"]]
+ 006fe688 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc5c0 bytes 46a2ff97
+ 006fe688 bytes 4da2ff97
- 006fc5d4 ["INT_ADD", "register:40f0:8", ["const:6fc5d4:8", "const:4:8"]]
- 006fc5d4 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe69c ["INT_ADD", "register:40f0:8", ["const:6fe69c:8", "const:4:8"]]
+ 006fe69c ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc5d4 bytes 41a2ff97
+ 006fe69c bytes 48a2ff97
- 006fc650 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 006fc650 bytes 20fdff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55c8999a5403a4db9a12f19e6b5b3598"></a>

### [`006fc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md) → [`006fe988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md) FUN_006fe988

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`006fc1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc1e4.md) [`006fc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md) · 呼出先 4件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fc8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`006fe2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe2ac.md) [`006fe988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md) · 呼出先 4件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006fe988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fe9f4",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fc92c",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fea08",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fc940",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fea8c",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fc9c4",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006fe9f4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006fea08",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006fea8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ]
  ],
  "added": [
    [
      "006fe9f4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fea08",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006fea8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fc92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md#insn-006fc92c) · [`006fc940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md#insn-006fc940) · [`006fc9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fc8c0.md#insn-006fc9c4)
- 新版 [`006fe9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md#insn-006fe9f4) · [`006fea08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md#insn-006fea08) · [`006fea8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006fe/006fe988.md#insn-006fea8c)

~~~diff
- 006fc92c ["INT_ADD", "register:40f0:8", ["const:6fc92c:8", "const:4:8"]]
- 006fc92c ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fe9f4 ["INT_ADD", "register:40f0:8", ["const:6fe9f4:8", "const:4:8"]]
+ 006fe9f4 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc92c bytes 6ba1ff97
+ 006fe9f4 bytes 72a1ff97
- 006fc940 ["INT_ADD", "register:40f0:8", ["const:6fc940:8", "const:4:8"]]
- 006fc940 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fea08 ["INT_ADD", "register:40f0:8", ["const:6fea08:8", "const:4:8"]]
+ 006fea08 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc940 bytes 66a1ff97
+ 006fea08 bytes 6da1ff97
- 006fc9c4 ["INT_ADD", "register:40f0:8", ["const:6fc9c4:8", "const:4:8"]]
- 006fc9c4 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006fea8c ["INT_ADD", "register:40f0:8", ["const:6fea8c:8", "const:4:8"]]
+ 006fea8c ["CALL", null, ["ram:6e6fbc:8"]]
- 006fc9c4 bytes 45a1ff97
+ 006fea8c bytes 4ca1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffe2151d38d8ddef842406ec4931adc8"></a>

### [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) → [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) FUN_006ff050

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`006e57e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e5/006e57e8.md) [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) [`006fd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md) · 呼出先 5件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) [`006fd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md) [`006fd664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 3件 [`006e78cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e7/006e78cc.md) [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) [`006ff3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md) · 呼出先 5件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) [`006ff3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md) [`006ff72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.48% / 新版 96.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff0a8",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fcfe0",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff0bc",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fcff4",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff138",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd070",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ff0a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff0bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff138",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ]
  ],
  "added": [
    [
      "006ff0a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff0bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff138",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fcfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md#insn-006fcfe0) · [`006fcff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md#insn-006fcff4) · [`006fd070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md#insn-006fd070)
- 新版 [`006ff0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md#insn-006ff0a8) · [`006ff0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md#insn-006ff0bc) · [`006ff138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md#insn-006ff138)

~~~diff
- 006fcfe0 ["INT_ADD", "register:40f0:8", ["const:6fcfe0:8", "const:4:8"]]
- 006fcfe0 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff0a8 ["INT_ADD", "register:40f0:8", ["const:6ff0a8:8", "const:4:8"]]
+ 006ff0a8 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fcfe0 bytes be9fff97
+ 006ff0a8 bytes c59fff97
- 006fcff4 ["INT_ADD", "register:40f0:8", ["const:6fcff4:8", "const:4:8"]]
- 006fcff4 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff0bc ["INT_ADD", "register:40f0:8", ["const:6ff0bc:8", "const:4:8"]]
+ 006ff0bc ["CALL", null, ["ram:6e6fbc:8"]]
- 006fcff4 bytes b99fff97
+ 006ff0bc bytes c09fff97
- 006fd070 ["INT_ADD", "register:40f0:8", ["const:6fd070:8", "const:4:8"]]
- 006fd070 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff138 ["INT_ADD", "register:40f0:8", ["const:6ff138:8", "const:4:8"]]
+ 006ff138 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd070 bytes 9a9fff97
+ 006ff138 bytes a19fff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab75fe6c94a2bd56db6c1ae117481143"></a>

### [`006fd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md) → [`006ff3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md) FUN_006ff3dc

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) · 呼出先 3件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) · 呼出先 3件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff42c",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd364",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff440",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd378",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff4d8",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd410",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ff42c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff440",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff4d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ]
  ],
  "added": [
    [
      "006ff42c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff440",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff4d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fd364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md#insn-006fd364) · [`006fd378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md#insn-006fd378) · [`006fd410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd314.md#insn-006fd410)
- 新版 [`006ff42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md#insn-006ff42c) · [`006ff440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md#insn-006ff440) · [`006ff4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff3dc.md#insn-006ff4d8)

~~~diff
- 006fd364 ["INT_ADD", "register:40f0:8", ["const:6fd364:8", "const:4:8"]]
- 006fd364 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff42c ["INT_ADD", "register:40f0:8", ["const:6ff42c:8", "const:4:8"]]
+ 006ff42c ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd364 bytes dd9eff97
+ 006ff42c bytes e49eff97
- 006fd378 ["INT_ADD", "register:40f0:8", ["const:6fd378:8", "const:4:8"]]
- 006fd378 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff440 ["INT_ADD", "register:40f0:8", ["const:6ff440:8", "const:4:8"]]
+ 006ff440 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd378 bytes d89eff97
+ 006ff440 bytes df9eff97
- 006fd410 ["INT_ADD", "register:40f0:8", ["const:6fd410:8", "const:4:8"]]
- 006fd410 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff4d8 ["INT_ADD", "register:40f0:8", ["const:6ff4d8:8", "const:4:8"]]
+ 006ff4d8 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd410 bytes b29eff97
+ 006ff4d8 bytes b99eff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b938db1032efbe24bcf92e3a301ea7b0"></a>

### [`006fd664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md) → [`006ff72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md) FUN_006ff72c

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`006fcf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fc/006fcf88.md) [`006fd664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md) · 呼出先 4件 [`006e4ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e4/006e4ed8.md) [`006fd664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`006ff050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff050.md) [`006ff72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md) · 呼出先 4件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) [`006ff72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff798",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd6d0",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff7ac",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd6e4",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff830",
      "value": [
        "leaf",
        "ram:6e6fbc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fd768",
      "value": [
        "leaf",
        "ram:6e4ed8:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ff798",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff7ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ],
    [
      "006ff830",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e4ed8"
      ]
    ]
  ],
  "added": [
    [
      "006ff798",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff7ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ],
    [
      "006ff830",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006e6fbc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fd6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md#insn-006fd6d0) · [`006fd6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md#insn-006fd6e4) · [`006fd768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fd664.md#insn-006fd768)
- 新版 [`006ff798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md#insn-006ff798) · [`006ff7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md#insn-006ff7ac) · [`006ff830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ff72c.md#insn-006ff830)

~~~diff
- 006fd6d0 ["INT_ADD", "register:40f0:8", ["const:6fd6d0:8", "const:4:8"]]
- 006fd6d0 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff798 ["INT_ADD", "register:40f0:8", ["const:6ff798:8", "const:4:8"]]
+ 006ff798 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd6d0 bytes 029eff97
+ 006ff798 bytes 099eff97
- 006fd6e4 ["INT_ADD", "register:40f0:8", ["const:6fd6e4:8", "const:4:8"]]
- 006fd6e4 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff7ac ["INT_ADD", "register:40f0:8", ["const:6ff7ac:8", "const:4:8"]]
+ 006ff7ac ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd6e4 bytes fd9dff97
+ 006ff7ac bytes 049eff97
- 006fd768 ["INT_ADD", "register:40f0:8", ["const:6fd768:8", "const:4:8"]]
- 006fd768 ["CALL", null, ["ram:6e4ed8:8"]]
+ 006ff830 ["INT_ADD", "register:40f0:8", ["const:6ff830:8", "const:4:8"]]
+ 006ff830 ["CALL", null, ["ram:6e6fbc:8"]]
- 006fd768 bytes dc9dff97
+ 006ff830 bytes e39dff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b79a8817334fa97b4c0d6e70c43b52e9"></a>

### [`006fdd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd30.md) → [`006ffdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffdf8.md) FUN_006ffdf8

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006ffe0c",
      "incomplete_value": false,
      "site": "006ffe10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:8e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fdd44",
      "incomplete_value": false,
      "site": "006fdd48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c77000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ffe10",
      "DATA",
      [
        "storage",
        "00c77fc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006ffe10",
      "DATA",
      [
        "storage",
        "00c7b8e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fdd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd30.md#insn-006fdd3c) · [`006fdd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd30.md#insn-006fdd40) · [`006fdd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd30.md#insn-006fdd44)
- 新版 [`006ffe04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffdf8.md#insn-006ffe04) · [`006ffe08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffdf8.md#insn-006ffe08) · [`006ffe0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffdf8.md#insn-006ffe0c)

~~~diff
- 006fdd3c ["INT_ADD", "register:40f0:8", ["const:6fdd3c:8", "const:4:8"]]
- 006fdd3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 006ffe04 ["INT_ADD", "register:40f0:8", ["const:6ffe04:8", "const:4:8"]]
+ 006ffe04 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fdd3c bytes 216d1594
+ 006ffe04 bytes 37731594
- 006fdd40 ["COPY", "register:4040:8", ["const:c77000:8"]]
+ 006ffe08 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fdd40 bytes c82b00d0
+ 006ffe08 bytes e82b0090
- 006fdd44 ["COPY", "tmp:0:8", ["const:fc8:8"]]
- 006fdd44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fdd44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fdd44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006ffe0c ["COPY", "tmp:0:8", ["const:8e8:8"]]
+ 006ffe0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006ffe0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006ffe0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fdd44 bytes 08213f91
+ 006ffe0c bytes 08a12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92ba32f006bc157aa730197c33b676f2"></a>

### [`006fdd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd6c.md) → [`006ffe34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffe34.md) FUN_006ffe34

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ffe50",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fdd88",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ffe50",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "006ffe50",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fdd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd6c.md#insn-006fdd88) · [`006fdd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fdd6c.md#insn-006fdd94)
- 新版 [`006ffe50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffe34.md#insn-006ffe50) · [`006ffe5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffe34.md#insn-006ffe5c)

~~~diff
- 006fdd88 ["INT_ADD", "register:40f0:8", ["const:6fdd88:8", "const:4:8"]]
- 006fdd88 ["CALL", null, ["ram:47b064:8"]]
+ 006ffe50 ["INT_ADD", "register:40f0:8", ["const:6ffe50:8", "const:4:8"]]
+ 006ffe50 ["CALL", null, ["ram:47d294:8"]]
- 006fdd88 bytes b7f4f597
+ 006ffe50 bytes 11f5f597
- 006fdd94 ["INT_ADD", "register:40f0:8", ["const:6fdd94:8", "const:4:8"]]
- 006fdd94 ["CALL", null, ["callee:0047f374:8"]]
+ 006ffe5c ["INT_ADD", "register:40f0:8", ["const:6ffe5c:8", "const:4:8"]]
+ 006ffe5c ["CALL", null, ["callee:0047f374:8"]]
- 006fdd94 bytes ecfcf597
+ 006ffe5c bytes 46fdf597
~~~


<a id="compare-b80b4bd7847dbc2b8113946b368037fb"></a>

### [`006fddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fddd8.md) → [`006ffea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffea0.md) FUN_006ffea0

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006ffec4",
      "incomplete_value": false,
      "site": "006ffec8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fddfc",
      "incomplete_value": false,
      "site": "006fde00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006ffec8",
      "DATA",
      [
        "storage",
        "00c78048",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006ffec8",
      "DATA",
      [
        "storage",
        "00c7b968",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fddec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fddd8.md#insn-006fddec) · [`006fddf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fddd8.md#insn-006fddf8) · [`006fddfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fd/006fddd8.md#insn-006fddfc)
- 新版 [`006ffeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffea0.md#insn-006ffeb4) · [`006ffec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffea0.md#insn-006ffec0) · [`006ffec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006ff/006ffea0.md#insn-006ffec4)

~~~diff
- 006fddec ["INT_ADD", "register:40f0:8", ["const:6fddec:8", "const:4:8"]]
- 006fddec ["CALL", null, ["callee:00c5cae0:8"]]
+ 006ffeb4 ["INT_ADD", "register:40f0:8", ["const:6ffeb4:8", "const:4:8"]]
+ 006ffeb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fddec bytes f56c1594
+ 006ffeb4 bytes 0b731594
- 006fddf8 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 006ffec0 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fddf8 bytes c82b00f0
+ 006ffec0 bytes e82b0090
- 006fddfc ["COPY", "tmp:0:8", ["const:48:8"]]
- 006fddfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fddfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fddfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006ffec4 ["COPY", "tmp:0:8", ["const:968:8"]]
+ 006ffec4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006ffec4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006ffec4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fddfc bytes 08210191
+ 006ffec4 bytes 08a12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abf01bbeeb12c31fde33543572fbcccd"></a>

### [`006fe54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe54c.md) → [`00700614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700614.md) FUN_00700614

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00700634",
      "incomplete_value": false,
      "site": "00700638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fe56c",
      "incomplete_value": false,
      "site": "006fe570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:b8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00700638",
      "DATA",
      [
        "storage",
        "00c780b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00700638",
      "DATA",
      [
        "storage",
        "00c7b9d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fe560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe54c.md#insn-006fe560) · [`006fe568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe54c.md#insn-006fe568) · [`006fe56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe54c.md#insn-006fe56c)
- 新版 [`00700628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700614.md#insn-00700628) · [`00700630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700614.md#insn-00700630) · [`00700634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700614.md#insn-00700634)

~~~diff
- 006fe560 ["INT_ADD", "register:40f0:8", ["const:6fe560:8", "const:4:8"]]
- 006fe560 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00700628 ["INT_ADD", "register:40f0:8", ["const:700628:8", "const:4:8"]]
+ 00700628 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fe560 bytes 186b1594
+ 00700628 bytes 2e711594
- 006fe568 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00700630 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fe568 bytes c82b00d0
+ 00700630 bytes c82b00f0
- 006fe56c ["COPY", "tmp:0:8", ["const:b8:8"]]
- 006fe56c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fe56c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fe56c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00700634 ["COPY", "tmp:0:8", ["const:9d8:8"]]
+ 00700634 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00700634 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00700634 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fe56c bytes 08e10291
+ 00700634 bytes 08612791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9619c45d92f8a641926280e317b74951"></a>

### [`006fe684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe684.md) → [`0070074c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/0070074c.md) FUN_0070074c

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0070076c",
      "incomplete_value": false,
      "site": "00700770",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fe6a4",
      "incomplete_value": false,
      "site": "006fe6a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:148:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00700770",
      "DATA",
      [
        "storage",
        "00c78148",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00700770",
      "DATA",
      [
        "storage",
        "00c7ba68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fe698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe684.md#insn-006fe698) · [`006fe6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe684.md#insn-006fe6a0) · [`006fe6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe684.md#insn-006fe6a4)
- 新版 [`00700760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/0070074c.md#insn-00700760) · [`00700768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/0070074c.md#insn-00700768) · [`0070076c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/0070074c.md#insn-0070076c)

~~~diff
- 006fe698 ["INT_ADD", "register:40f0:8", ["const:6fe698:8", "const:4:8"]]
- 006fe698 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00700760 ["INT_ADD", "register:40f0:8", ["const:700760:8", "const:4:8"]]
+ 00700760 ["CALL", null, ["callee:00c5cae0:8"]]
- 006fe698 bytes ca6a1594
+ 00700760 bytes e0701594
- 006fe6a0 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00700768 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fe6a0 bytes c82b00d0
+ 00700768 bytes c82b00f0
- 006fe6a4 ["COPY", "tmp:0:8", ["const:148:8"]]
- 006fe6a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fe6a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fe6a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0070076c ["COPY", "tmp:0:8", ["const:a68:8"]]
+ 0070076c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0070076c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0070076c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fe6a4 bytes 08210591
+ 0070076c bytes 08a12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31a7ac78a5d2f8613a4d7811e3cc8555"></a>

### [`006fe9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe9c0.md) → [`00700a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700a88.md) FUN_00700a88

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00700aa8",
      "incomplete_value": false,
      "site": "00700aac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006fe9e0",
      "incomplete_value": false,
      "site": "006fe9e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00700aac",
      "DATA",
      [
        "storage",
        "00c78248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00700aac",
      "DATA",
      [
        "storage",
        "00c7bb68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fe9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe9c0.md#insn-006fe9d4) · [`006fe9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe9c0.md#insn-006fe9dc) · [`006fe9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fe9c0.md#insn-006fe9e0)
- 新版 [`00700a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700a88.md#insn-00700a9c) · [`00700aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700a88.md#insn-00700aa4) · [`00700aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700a88.md#insn-00700aa8)

~~~diff
- 006fe9d4 ["INT_ADD", "register:40f0:8", ["const:6fe9d4:8", "const:4:8"]]
- 006fe9d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00700a9c ["INT_ADD", "register:40f0:8", ["const:700a9c:8", "const:4:8"]]
+ 00700a9c ["CALL", null, ["callee:00c5cae0:8"]]
- 006fe9d4 bytes fb691594
+ 00700a9c bytes 11701594
- 006fe9dc ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00700aa4 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006fe9dc bytes c82b00d0
+ 00700aa4 bytes c82b00f0
- 006fe9e0 ["COPY", "tmp:0:8", ["const:248:8"]]
- 006fe9e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006fe9e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006fe9e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00700aa8 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00700aa8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00700aa8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00700aa8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006fe9e0 bytes 08210991
+ 00700aa8 bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8af9033fff5a138d7f7eb20aedc6a0bf"></a>

### [`006fece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fece4.md) → [`00700dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700dac.md) FUN_00700dac

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00700dc8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006fed00",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00700dc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00700dc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fed00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fece4.md#insn-006fed00) · [`006fed0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006fece4.md#insn-006fed0c)
- 新版 [`00700dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700dac.md#insn-00700dc8) · [`00700dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700dac.md#insn-00700dd4)

~~~diff
- 006fed00 ["INT_ADD", "register:40f0:8", ["const:6fed00:8", "const:4:8"]]
- 006fed00 ["CALL", null, ["ram:47b064:8"]]
+ 00700dc8 ["INT_ADD", "register:40f0:8", ["const:700dc8:8", "const:4:8"]]
+ 00700dc8 ["CALL", null, ["ram:47d294:8"]]
- 006fed00 bytes d9f0f597
+ 00700dc8 bytes 33f1f597
- 006fed0c ["INT_ADD", "register:40f0:8", ["const:6fed0c:8", "const:4:8"]]
- 006fed0c ["CALL", null, ["callee:0047f374:8"]]
+ 00700dd4 ["INT_ADD", "register:40f0:8", ["const:700dd4:8", "const:4:8"]]
+ 00700dd4 ["CALL", null, ["callee:0047f374:8"]]
- 006fed0c bytes 0ef9f597
+ 00700dd4 bytes 68f9f597
~~~


<a id="compare-edeb9c7f4e51714088795b2b0405a051"></a>

### [`006feda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006feda8.md) → [`00700e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700e70.md) FUN_00700e70

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 13件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md)
- 新版 呼出元 0件  · 呼出先 13件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.87% / 新版 79.87%

CFGの説明率　旧版 55.10% / 新版 57.45%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fee60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006fee9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006feeac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00700ea4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006fee00"
      ]
    ],
    [
      "00700eac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:006fee00",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00700ea4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00700ec8"
      ]
    ],
    [
      "00700eac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00700ec8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006fede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006feda8.md#insn-006fede4) · [`006fee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006feda8.md#insn-006fee00) · [`006fee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fe/006feda8.md#insn-006fee10)
- 新版 [`00700eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00700/00700e70.md#insn-00700eac)

~~~diff
- 006fede4 ["INT_ADD", "register:40f0:8", ["const:6fede4:8", "const:4:8"]]
- 006fede4 ["CALL", null, ["ram:47b064:8"]]
+ 00700eac ["INT_ADD", "register:40f0:8", ["const:700eac:8", "const:4:8"]]
+ 00700eac ["CALL", null, ["ram:47d294:8"]]
- 006fede4 bytes a0f0f597
+ 00700eac bytes faf0f597
- 006fee00 ["INT_ADD", "register:40f0:8", ["const:6fee00:8", "const:4:8"]]
- 006fee00 ["CALL", null, ["ram:47b064:8"]]
- 006fee00 bytes 99f0f597
- 006fee10 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 006fee10 ["CBRANCH", null, ["local:b33:8", "tmp:0:1"]]
- 006fee10 bytes e1140054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52048925cd98c9957893f4dc4ae314e9"></a>

### [`006ff120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff120.md) → [`007011e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007011e8.md) FUN_007011e8

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0070120c",
      "incomplete_value": false,
      "site": "0070120c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff144",
      "incomplete_value": false,
      "site": "006ff144",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0070120c",
      "DATA",
      [
        "storage",
        "00c783b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0070120c",
      "DATA",
      [
        "storage",
        "00c7bcd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff120.md#insn-006ff134) · [`006ff13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff120.md#insn-006ff13c) · [`006ff140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff120.md#insn-006ff140)
- 新版 [`007011fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007011e8.md#insn-007011fc) · [`00701204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007011e8.md#insn-00701204) · [`00701208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007011e8.md#insn-00701208)

~~~diff
- 006ff134 ["INT_ADD", "register:40f0:8", ["const:6ff134:8", "const:4:8"]]
- 006ff134 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007011fc ["INT_ADD", "register:40f0:8", ["const:7011fc:8", "const:4:8"]]
+ 007011fc ["CALL", null, ["callee:00c5cae0:8"]]
- 006ff134 bytes 23681594
+ 007011fc bytes 396e1594
- 006ff13c ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00701204 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006ff13c bytes c82b00b0
+ 00701204 bytes c82b00d0
- 006ff140 ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 006ff140 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ff140 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ff140 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00701208 ["COPY", "tmp:0:8", ["const:cd8:8"]]
+ 00701208 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00701208 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00701208 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ff140 bytes 08e10e91
+ 00701208 bytes 08613391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8220792856fd84775966c8a9fd7e1e6"></a>

### [`006ff154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff154.md) → [`0070121c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070121c.md) FUN_0070121c

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701228",
      "incomplete_value": false,
      "site": "00701228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff160",
      "incomplete_value": false,
      "site": "006ff160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701228",
      "DATA",
      [
        "storage",
        "00c783b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00701228",
      "DATA",
      [
        "storage",
        "00c7bcd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff154.md#insn-006ff158) · [`006ff15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff154.md#insn-006ff15c)
- 新版 [`00701220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070121c.md#insn-00701220) · [`00701224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070121c.md#insn-00701224)

~~~diff
- 006ff158 ["COPY", "register:4048:8", ["const:c78000:8"]]
+ 00701220 ["COPY", "register:4048:8", ["const:c7b000:8"]]
- 006ff158 bytes c92b00b0
+ 00701220 bytes c92b00d0
- 006ff15c ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 006ff15c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 006ff15c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 006ff15c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00701224 ["COPY", "tmp:0:8", ["const:cd8:8"]]
+ 00701224 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00701224 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00701224 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 006ff15c bytes 29e10e91
+ 00701224 bytes 29613391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6505ae23c110183512286e359de78391"></a>

### [`006ff170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff170.md) → [`00701238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701238.md) FUN_00701238

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00701254",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff18c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701254",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00701254",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff170.md#insn-006ff18c) · [`006ff198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff170.md#insn-006ff198)
- 新版 [`00701254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701238.md#insn-00701254) · [`00701260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701238.md#insn-00701260)

~~~diff
- 006ff18c ["INT_ADD", "register:40f0:8", ["const:6ff18c:8", "const:4:8"]]
- 006ff18c ["CALL", null, ["ram:47b064:8"]]
+ 00701254 ["INT_ADD", "register:40f0:8", ["const:701254:8", "const:4:8"]]
+ 00701254 ["CALL", null, ["ram:47d294:8"]]
- 006ff18c bytes b6eff597
+ 00701254 bytes 10f0f597
- 006ff198 ["INT_ADD", "register:40f0:8", ["const:6ff198:8", "const:4:8"]]
- 006ff198 ["CALL", null, ["callee:0047f374:8"]]
+ 00701260 ["INT_ADD", "register:40f0:8", ["const:701260:8", "const:4:8"]]
+ 00701260 ["CALL", null, ["callee:0047f374:8"]]
- 006ff198 bytes ebf7f597
+ 00701260 bytes 45f8f597
~~~


<a id="compare-be1e94d334e5993e1a1ea98c01b1b13d"></a>

### [`006ff218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff218.md) → [`007012e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007012e0.md) FUN_007012e0

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007012fc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006ff234",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007012fc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007012fc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff218.md#insn-006ff234) · [`006ff240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff218.md#insn-006ff240)
- 新版 [`007012fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007012e0.md#insn-007012fc) · [`00701308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007012e0.md#insn-00701308)

~~~diff
- 006ff234 ["INT_ADD", "register:40f0:8", ["const:6ff234:8", "const:4:8"]]
- 006ff234 ["CALL", null, ["ram:47b064:8"]]
+ 007012fc ["INT_ADD", "register:40f0:8", ["const:7012fc:8", "const:4:8"]]
+ 007012fc ["CALL", null, ["ram:47d294:8"]]
- 006ff234 bytes 8ceff597
+ 007012fc bytes e6eff597
- 006ff240 ["INT_ADD", "register:40f0:8", ["const:6ff240:8", "const:4:8"]]
- 006ff240 ["CALL", null, ["callee:0047f374:8"]]
+ 00701308 ["INT_ADD", "register:40f0:8", ["const:701308:8", "const:4:8"]]
+ 00701308 ["CALL", null, ["callee:0047f374:8"]]
- 006ff240 bytes c1f7f597
+ 00701308 bytes 1bf8f597
~~~


<a id="compare-8ce54c4e89b31833d014d87157441ca1"></a>

### [`006ff284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff284.md) → [`0070134c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070134c.md) FUN_0070134c

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701360",
      "incomplete_value": false,
      "site": "00701364",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff298",
      "incomplete_value": false,
      "site": "006ff29c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701364",
      "DATA",
      [
        "storage",
        "00c784c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00701364",
      "DATA",
      [
        "storage",
        "00c7bde8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff284.md#insn-006ff290) · [`006ff294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff284.md#insn-006ff294) · [`006ff298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff284.md#insn-006ff298)
- 新版 [`00701358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070134c.md#insn-00701358) · [`0070135c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070134c.md#insn-0070135c) · [`00701360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/0070134c.md#insn-00701360)

~~~diff
- 006ff290 ["INT_ADD", "register:40f0:8", ["const:6ff290:8", "const:4:8"]]
- 006ff290 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00701358 ["INT_ADD", "register:40f0:8", ["const:701358:8", "const:4:8"]]
+ 00701358 ["CALL", null, ["callee:00c5cae0:8"]]
- 006ff290 bytes cc671594
+ 00701358 bytes e26d1594
- 006ff294 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 0070135c ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006ff294 bytes c82b00b0
+ 0070135c bytes c82b00d0
- 006ff298 ["COPY", "tmp:0:8", ["const:4c8:8"]]
- 006ff298 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ff298 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ff298 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00701360 ["COPY", "tmp:0:8", ["const:de8:8"]]
+ 00701360 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00701360 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00701360 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ff298 bytes 08211391
+ 00701360 bytes 08a13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-768d82b6e4b8fcdbf7d8986bdcdb3d75"></a>

### [`006ff3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3ac.md) → [`00701474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701474.md) FUN_00701474

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701498",
      "incomplete_value": false,
      "site": "00701498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff3d0",
      "incomplete_value": false,
      "site": "006ff3d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701498",
      "DATA",
      [
        "storage",
        "00c78548",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00701498",
      "DATA",
      [
        "storage",
        "00c7be68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3ac.md#insn-006ff3c0) · [`006ff3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3ac.md#insn-006ff3c8) · [`006ff3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff3ac.md#insn-006ff3cc)
- 新版 [`00701488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701474.md#insn-00701488) · [`00701490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701474.md#insn-00701490) · [`00701494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701474.md#insn-00701494)

~~~diff
- 006ff3c0 ["INT_ADD", "register:40f0:8", ["const:6ff3c0:8", "const:4:8"]]
- 006ff3c0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00701488 ["INT_ADD", "register:40f0:8", ["const:701488:8", "const:4:8"]]
+ 00701488 ["CALL", null, ["callee:00c5cae0:8"]]
- 006ff3c0 bytes 80671594
+ 00701488 bytes 966d1594
- 006ff3c8 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00701490 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006ff3c8 bytes c82b00b0
+ 00701490 bytes c82b00d0
- 006ff3cc ["COPY", "tmp:0:8", ["const:548:8"]]
- 006ff3cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ff3cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ff3cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00701494 ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00701494 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00701494 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00701494 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ff3cc bytes 08211591
+ 00701494 bytes 08a13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b5ce57ed401457c74c0def0fef25b25"></a>

### [`006ff5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff5c0.md) → [`00701688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701688.md) FUN_00701688

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007016ac",
      "incomplete_value": false,
      "site": "007016ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff5e4",
      "incomplete_value": false,
      "site": "006ff5e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007016ac",
      "DATA",
      [
        "storage",
        "00c78648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007016ac",
      "DATA",
      [
        "storage",
        "00c7bf68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff5c0.md#insn-006ff5d4) · [`006ff5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff5c0.md#insn-006ff5dc) · [`006ff5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff5c0.md#insn-006ff5e0)
- 新版 [`0070169c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701688.md#insn-0070169c) · [`007016a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701688.md#insn-007016a4) · [`007016a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701688.md#insn-007016a8)

~~~diff
- 006ff5d4 ["INT_ADD", "register:40f0:8", ["const:6ff5d4:8", "const:4:8"]]
- 006ff5d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0070169c ["INT_ADD", "register:40f0:8", ["const:70169c:8", "const:4:8"]]
+ 0070169c ["CALL", null, ["callee:00c5cae0:8"]]
- 006ff5d4 bytes fb661594
+ 0070169c bytes 116d1594
- 006ff5dc ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 007016a4 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006ff5dc bytes c82b00b0
+ 007016a4 bytes c82b00d0
- 006ff5e0 ["COPY", "tmp:0:8", ["const:648:8"]]
- 006ff5e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ff5e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ff5e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007016a8 ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 007016a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007016a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007016a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ff5e0 bytes 08211991
+ 007016a8 bytes 08a13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-972aa787a350ece70cc8840366f442a7"></a>

### [`006ff610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff610.md) → [`007016d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007016d8.md) FUN_007016d8

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046e2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e2f4.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00472654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472654.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007016fc",
      "incomplete_value": true,
      "site": "00701704",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "live",
            "register:40a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff634",
      "incomplete_value": true,
      "site": "006ff63c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:19f0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00701700",
      "incomplete_value": true,
      "site": "00701704",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "live",
            "register:4040:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff638",
      "incomplete_value": true,
      "site": "006ff63c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a98:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "006ff62c",
      "incomplete_value": false,
      "site": "006ff63c",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "leaf",
            "const:0:4"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`006ff63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff610.md#insn-006ff63c) · [`006ff634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff610.md#insn-006ff634) · [`006ff638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff610.md#insn-006ff638)
- 新版 [`00701704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007016d8.md#insn-00701704)

~~~diff
- 006ff63c ["INT_ADD", "register:40f0:8", ["const:6ff63c:8", "const:4:8"]]
- 006ff63c ["CALL", null, ["callee:00472654:8"]]
+ 00701704 ["INT_ADD", "register:40f0:8", ["const:701704:8", "const:4:8"]]
+ 00701704 ["CALL", null, ["callee:00472654:8"]]
- 006ff63c bytes 7ac3f597
+ 00701704 bytes d4c3f597
- 006ff634 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 006ff634 ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
- 006ff634 ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
- 006ff634 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
- 006ff634 bytes 8002158b
- 006ff638 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 006ff638 ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
- 006ff638 ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
- 006ff638 ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
- 006ff638 bytes 8102088b
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d20cd8b13e25a534d3cc3d252545b96"></a>

### [`006ff6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff6dc.md) → [`007017a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017a4.md) FUN_007017a4

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007017c8",
      "incomplete_value": false,
      "site": "007017c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7b000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff700",
      "incomplete_value": false,
      "site": "006ff700",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007017c8",
      "DATA",
      [
        "storage",
        "00c786c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007017c8",
      "DATA",
      [
        "storage",
        "00c7bfe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff6dc.md#insn-006ff6f0) · [`006ff6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff6dc.md#insn-006ff6f8) · [`006ff6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff6dc.md#insn-006ff6fc)
- 新版 [`007017b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017a4.md#insn-007017b8) · [`007017c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017a4.md#insn-007017c0) · [`007017c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017a4.md#insn-007017c4)

~~~diff
- 006ff6f0 ["INT_ADD", "register:40f0:8", ["const:6ff6f0:8", "const:4:8"]]
- 006ff6f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007017b8 ["INT_ADD", "register:40f0:8", ["const:7017b8:8", "const:4:8"]]
+ 007017b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 006ff6f0 bytes b4661594
+ 007017b8 bytes ca6c1594
- 006ff6f8 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 007017c0 ["COPY", "register:4040:8", ["const:c7b000:8"]]
- 006ff6f8 bytes c82b00b0
+ 007017c0 bytes c82b00d0
- 006ff6fc ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 006ff6fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ff6fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ff6fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007017c4 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 007017c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007017c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007017c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ff6fc bytes 08211b91
+ 007017c4 bytes 08a13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-933680a03124870f707882ef0d74c2b1"></a>

### [`006ff72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md) → [`007017f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017f4.md) FUN_007017f4

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 15件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md) [`006b283c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b283c.md) [`006b2848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2848.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0047f3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md) [`006b4874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4874.md) [`006b4880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4880.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.23% / 新版 78.23%

CFGの説明率　旧版 67.39% / 新版 72.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701984",
      "incomplete_value": false,
      "site": "0070198c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ff8bc",
      "incomplete_value": false,
      "site": "006ff8c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "006ff924"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007019ec"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701838",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:006ff7e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007018f8"
      ]
    ],
    [
      "007018b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:006ff7dc"
      ]
    ]
  ],
  "added": [
    [
      "00701838",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "007018ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007018f8"
      ]
    ],
    [
      "007018b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007018a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ff770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md#insn-006ff770) · [`006ff7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md#insn-006ff7a4) · [`006ff7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md#insn-006ff7c8)
- 新版 [`00701838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017f4.md#insn-00701838) · [`0070186c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017f4.md#insn-0070186c) · [`00701890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017f4.md#insn-00701890)

~~~diff
- 006ff770 ["INT_ADD", "register:40f0:8", ["const:6ff770:8", "const:4:8"]]
- 006ff770 ["CALL", null, ["ram:47b064:8"]]
+ 00701838 ["INT_ADD", "register:40f0:8", ["const:701838:8", "const:4:8"]]
+ 00701838 ["CALL", null, ["ram:47d294:8"]]
- 006ff770 bytes 3deef597
+ 00701838 bytes 97eef597
- 006ff7a4 ["INT_ADD", "register:40f0:8", ["const:6ff7a4:8", "const:4:8"]]
- 006ff7a4 ["CALL", null, ["callee:00a8756c:8"]]
+ 0070186c ["INT_ADD", "register:40f0:8", ["const:70186c:8", "const:4:8"]]
+ 0070186c ["CALL", null, ["callee:00a8756c:8"]]
- 006ff7a4 bytes 9c120e94
+ 0070186c bytes 40170e94
- 006ff7c8 ["INT_ADD", "register:40f0:8", ["const:6ff7c8:8", "const:4:8"]]
- 006ff7c8 ["CALL", null, ["callee:006b4874:8"]]
+ 00701890 ["INT_ADD", "register:40f0:8", ["const:701890:8", "const:4:8"]]
+ 00701890 ["CALL", null, ["callee:006b4874:8"]]
- 006ff7c8 bytes 1dccfe97
+ 00701890 bytes f9cbfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2507344a6c5bd387fa3cdf9317c3d6e9"></a>

### [`006ffa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa18.md) → [`00701ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701ae0.md) FUN_00701ae0

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701af4",
      "incomplete_value": false,
      "site": "00701af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ffa2c",
      "incomplete_value": false,
      "site": "006ffa30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701af8",
      "DATA",
      [
        "storage",
        "00c78738",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00701af8",
      "DATA",
      [
        "storage",
        "00c7c058",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ffa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa18.md#insn-006ffa24) · [`006ffa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa18.md#insn-006ffa28) · [`006ffa2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa18.md#insn-006ffa2c)
- 新版 [`00701aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701ae0.md#insn-00701aec) · [`00701af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701ae0.md#insn-00701af0) · [`00701af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701ae0.md#insn-00701af4)

~~~diff
- 006ffa24 ["INT_ADD", "register:40f0:8", ["const:6ffa24:8", "const:4:8"]]
- 006ffa24 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00701aec ["INT_ADD", "register:40f0:8", ["const:701aec:8", "const:4:8"]]
+ 00701aec ["CALL", null, ["callee:00c5cae0:8"]]
- 006ffa24 bytes e7651594
+ 00701aec bytes fd6b1594
- 006ffa28 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00701af0 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 006ffa28 bytes c82b00b0
+ 00701af0 bytes c82b00f0
- 006ffa2c ["COPY", "tmp:0:8", ["const:738:8"]]
- 006ffa2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ffa2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ffa2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00701af4 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 00701af4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00701af4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00701af4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ffa2c bytes 08e11c91
+ 00701af4 bytes 08610191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bd07f6a2dd968dbbd8efc5a49098eeb"></a>

### [`006ffa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa3c.md) → [`00701b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701b04.md) FUN_00701b04

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00701b08",
      "incomplete_value": false,
      "site": "00701b0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006ffa40",
      "incomplete_value": false,
      "site": "006ffa44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00701b0c",
      "DATA",
      [
        "storage",
        "00c78738",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00701b0c",
      "DATA",
      [
        "storage",
        "00c7c058",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006ffa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa3c.md#insn-006ffa3c) · [`006ffa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa3c.md#insn-006ffa40)
- 新版 [`00701b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701b04.md#insn-00701b04) · [`00701b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701b04.md#insn-00701b08)

~~~diff
- 006ffa3c ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00701b04 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 006ffa3c bytes c82b00b0
+ 00701b04 bytes c82b00f0
- 006ffa40 ["COPY", "tmp:0:8", ["const:738:8"]]
- 006ffa40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006ffa40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006ffa40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00701b08 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 00701b08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00701b08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00701b08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006ffa40 bytes 08e11c91
+ 00701b08 bytes 08610191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58e3e73e2d4385ac67c20a611d62452c"></a>

### [`00700210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700210.md) → [`007022d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007022d8.md) FUN_007022d8

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007022ec",
      "incomplete_value": false,
      "site": "007022f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700224",
      "incomplete_value": false,
      "site": "00700228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:7a8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007022f0",
      "DATA",
      [
        "storage",
        "00c787a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007022f0",
      "DATA",
      [
        "storage",
        "00c7c0c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070021c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700210.md#insn-0070021c) · [`00700220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700210.md#insn-00700220) · [`00700224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700210.md#insn-00700224)
- 新版 [`007022e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007022d8.md#insn-007022e4) · [`007022e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007022d8.md#insn-007022e8) · [`007022ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007022d8.md#insn-007022ec)

~~~diff
- 0070021c ["INT_ADD", "register:40f0:8", ["const:70021c:8", "const:4:8"]]
- 0070021c ["CALL", null, ["callee:00c5cae0:8"]]
+ 007022e4 ["INT_ADD", "register:40f0:8", ["const:7022e4:8", "const:4:8"]]
+ 007022e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0070021c bytes e9631594
+ 007022e4 bytes ff691594
- 00700220 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 007022e8 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 00700220 bytes c82b0090
+ 007022e8 bytes c82b00d0
- 00700224 ["COPY", "tmp:0:8", ["const:7a8:8"]]
- 00700224 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00700224 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00700224 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007022ec ["COPY", "tmp:0:8", ["const:c8:8"]]
+ 007022ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007022ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007022ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00700224 bytes 08a11e91
+ 007022ec bytes 08210391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb0d853c7703c604996ba02d4ec82914"></a>

### [`0070024c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070024c.md) → [`00702314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702314.md) FUN_00702314

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00702338",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00700270",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702338",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00702338",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070024c.md#insn-00700270) · [`0070027c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070024c.md#insn-0070027c)
- 新版 [`00702338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702314.md#insn-00702338) · [`00702344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702314.md#insn-00702344)

~~~diff
- 00700270 ["INT_ADD", "register:40f0:8", ["const:700270:8", "const:4:8"]]
- 00700270 ["CALL", null, ["ram:47b064:8"]]
+ 00702338 ["INT_ADD", "register:40f0:8", ["const:702338:8", "const:4:8"]]
+ 00702338 ["CALL", null, ["ram:47d294:8"]]
- 00700270 bytes 7debf597
+ 00702338 bytes d7ebf597
- 0070027c ["INT_ADD", "register:40f0:8", ["const:70027c:8", "const:4:8"]]
- 0070027c ["CALL", null, ["callee:0047f374:8"]]
+ 00702344 ["INT_ADD", "register:40f0:8", ["const:702344:8", "const:4:8"]]
+ 00702344 ["CALL", null, ["callee:0047f374:8"]]
- 0070027c bytes b2f3f597
+ 00702344 bytes 0cf4f597
~~~


<a id="compare-5efebf3f7d8b9f511dd9c4552022b782"></a>

### [`007002c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002c0.md) → [`00702388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702388.md) FUN_00702388

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0070239c",
      "incomplete_value": false,
      "site": "007023a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:148:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007002d4",
      "incomplete_value": false,
      "site": "007002d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:828:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007023a0",
      "DATA",
      [
        "storage",
        "00c78828",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007023a0",
      "DATA",
      [
        "storage",
        "00c7c148",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007002cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002c0.md#insn-007002cc) · [`007002d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002c0.md#insn-007002d0) · [`007002d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002c0.md#insn-007002d4)
- 新版 [`00702394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702388.md#insn-00702394) · [`00702398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702388.md#insn-00702398) · [`0070239c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702388.md#insn-0070239c)

~~~diff
- 007002cc ["INT_ADD", "register:40f0:8", ["const:7002cc:8", "const:4:8"]]
- 007002cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00702394 ["INT_ADD", "register:40f0:8", ["const:702394:8", "const:4:8"]]
+ 00702394 ["CALL", null, ["callee:00c5cae0:8"]]
- 007002cc bytes bd631594
+ 00702394 bytes d3691594
- 007002d0 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00702398 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 007002d0 bytes c82b0090
+ 00702398 bytes c82b00d0
- 007002d4 ["COPY", "tmp:0:8", ["const:828:8"]]
- 007002d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007002d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007002d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0070239c ["COPY", "tmp:0:8", ["const:148:8"]]
+ 0070239c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0070239c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0070239c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007002d4 bytes 08a12091
+ 0070239c bytes 08210591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96b9fea13e3188dcc0611f06edf7f487"></a>

### [`007002fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002fc.md) → [`007023c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007023c4.md) FUN_007023c4

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007023e8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00700320",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007023e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007023e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002fc.md#insn-00700320) · [`0070032c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007002fc.md#insn-0070032c)
- 新版 [`007023e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007023c4.md#insn-007023e8) · [`007023f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/007023c4.md#insn-007023f4)

~~~diff
- 00700320 ["INT_ADD", "register:40f0:8", ["const:700320:8", "const:4:8"]]
- 00700320 ["CALL", null, ["ram:47b064:8"]]
+ 007023e8 ["INT_ADD", "register:40f0:8", ["const:7023e8:8", "const:4:8"]]
+ 007023e8 ["CALL", null, ["ram:47d294:8"]]
- 00700320 bytes 51ebf597
+ 007023e8 bytes abebf597
- 0070032c ["INT_ADD", "register:40f0:8", ["const:70032c:8", "const:4:8"]]
- 0070032c ["CALL", null, ["callee:0047f374:8"]]
+ 007023f4 ["INT_ADD", "register:40f0:8", ["const:7023f4:8", "const:4:8"]]
+ 007023f4 ["CALL", null, ["callee:0047f374:8"]]
- 0070032c bytes 86f3f597
+ 007023f4 bytes e0f3f597
~~~


<a id="compare-53770d8e6480f796015465776006e9b6"></a>

### [`0070036c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070036c.md) → [`00702434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702434.md) FUN_00702434

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00702440",
      "incomplete_value": false,
      "site": "00702444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700378",
      "incomplete_value": false,
      "site": "0070037c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702444",
      "DATA",
      [
        "storage",
        "00c788c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702444",
      "DATA",
      [
        "storage",
        "00c7c1e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070036c.md#insn-00700374) · [`00700378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070036c.md#insn-00700378)
- 新版 [`0070243c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702434.md#insn-0070243c) · [`00702440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702434.md#insn-00702440)

~~~diff
- 00700374 ["COPY", "register:4048:8", ["const:c78000:8"]]
+ 0070243c ["COPY", "register:4048:8", ["const:c7c000:8"]]
- 00700374 bytes c92b0090
+ 0070243c bytes c92b00d0
- 00700378 ["COPY", "tmp:0:8", ["const:8c8:8"]]
- 00700378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00700378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00700378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00702440 ["COPY", "tmp:0:8", ["const:1e8:8"]]
+ 00702440 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00702440 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00702440 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00700378 bytes 29212391
+ 00702440 bytes 29a10791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13760cade2bfc43a59518fe1a9224c92"></a>

### [`00700390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700390.md) → [`00702458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702458.md) FUN_00702458

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00702460",
      "incomplete_value": false,
      "site": "00702464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700398",
      "incomplete_value": false,
      "site": "0070039c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702464",
      "DATA",
      [
        "storage",
        "00c788c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702464",
      "DATA",
      [
        "storage",
        "00c7c1e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700390.md#insn-00700394) · [`00700398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700390.md#insn-00700398) · [`007003bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700390.md#insn-007003bc)
- 新版 [`0070245c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702458.md#insn-0070245c) · [`00702460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702458.md#insn-00702460) · [`00702484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702458.md#insn-00702484)

~~~diff
- 00700394 ["COPY", "register:4048:8", ["const:c78000:8"]]
+ 0070245c ["COPY", "register:4048:8", ["const:c7c000:8"]]
- 00700394 bytes c92b0090
+ 0070245c bytes c92b00d0
- 00700398 ["COPY", "tmp:0:8", ["const:8c8:8"]]
- 00700398 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00700398 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00700398 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00702460 ["COPY", "tmp:0:8", ["const:1e8:8"]]
+ 00702460 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00702460 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00702460 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00700398 bytes 29212391
+ 00702460 bytes 29a10791
- 007003bc ["INT_ADD", "register:40f0:8", ["const:7003bc:8", "const:4:8"]]
- 007003bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00702484 ["INT_ADD", "register:40f0:8", ["const:702484:8", "const:4:8"]]
+ 00702484 ["CALL", null, ["callee:00c5cb00:8"]]
- 007003bc bytes 89631594
+ 00702484 bytes 9f691594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9047cd005a4904cfc0a1990691bdbba6"></a>

### [`007003d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007003d0.md) → [`00702498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702498.md) FUN_00702498

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 60.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007024c8",
      "incomplete_value": false,
      "site": "007024c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700400",
      "incomplete_value": false,
      "site": "00700400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "0070041c",
      "incomplete_value": true,
      "site": "00700420",
      "value": [
        "live",
        "register:40b0:8"
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007024c8",
      "DATA",
      [
        "storage",
        "00c788c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007024c8",
      "DATA",
      [
        "storage",
        "00c7c1e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007003d0.md#insn-00700420) · [`007003e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007003d0.md#insn-007003e8) · [`007003f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/007003d0.md#insn-007003f0)
- 新版 [`007024e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702498.md#insn-007024e8) · [`007024b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702498.md#insn-007024b0) · [`007024b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702498.md#insn-007024b8)

~~~diff
- 00700420 ["INT_ADD", "register:40f0:8", ["const:700420:8", "const:4:8"]]
- 00700420 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007024e8 ["INT_ADD", "register:40f0:8", ["const:7024e8:8", "const:4:8"]]
+ 007024e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00700420 bytes 68631594
+ 007024e8 bytes 7e691594
- 007003e8 ["INT_ADD", "register:40f0:8", ["const:7003e8:8", "const:4:8"]]
- 007003e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007024b0 ["INT_ADD", "register:40f0:8", ["const:7024b0:8", "const:4:8"]]
+ 007024b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007003e8 bytes 76631594
+ 007024b0 bytes 8c691594
- 007003f0 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 007024b8 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 007003f0 bytes c82b0090
+ 007024b8 bytes c82b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1ccd0b15fb8211fa9b495b9c5a9cdc7"></a>

### [`00700484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700484.md) → [`0070254c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/0070254c.md) FUN_0070254c

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00702578",
      "incomplete_value": false,
      "site": "00702578",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007004b0",
      "incomplete_value": false,
      "site": "007004b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702578",
      "DATA",
      [
        "storage",
        "00c788c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702578",
      "DATA",
      [
        "storage",
        "00c7c1e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007004a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700484.md#insn-007004a4) · [`007004a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700484.md#insn-007004a8) · [`007004c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700484.md#insn-007004c8)
- 新版 [`0070256c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/0070254c.md#insn-0070256c) · [`00702570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/0070254c.md#insn-00702570) · [`00702590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/0070254c.md#insn-00702590)

~~~diff
- 007004a4 ["COPY", "register:4050:8", ["const:c78000:8"]]
+ 0070256c ["COPY", "register:4050:8", ["const:c7c000:8"]]
- 007004a4 bytes ca2b0090
+ 0070256c bytes ca2b00d0
- 007004a8 ["COPY", "tmp:0:8", ["const:8c8:8"]]
- 007004a8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 007004a8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 007004a8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00702570 ["COPY", "tmp:0:8", ["const:1e8:8"]]
+ 00702570 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00702570 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00702570 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 007004a8 bytes 4a212391
+ 00702570 bytes 4aa10791
- 007004c8 ["INT_ADD", "register:40f0:8", ["const:7004c8:8", "const:4:8"]]
- 007004c8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00702590 ["INT_ADD", "register:40f0:8", ["const:702590:8", "const:4:8"]]
+ 00702590 ["CALL", null, ["callee:00c5cae0:8"]]
- 007004c8 bytes 3e631594
+ 00702590 bytes 54691594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49c472f5b78669efea10f1ee56c232c9"></a>

### [`00700538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700538.md) → [`00702600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702600.md) FUN_00702600

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0070053c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700538.md#insn-0070053c) · [`00700558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700538.md#insn-00700558)
- 新版 [`00702604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702600.md#insn-00702604) · [`00702620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702600.md#insn-00702620)

~~~diff
- 0070053c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 0070053c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00702604 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00702604 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 0070053c bytes 680100b4
+ 00702604 bytes 680100b4
- 00700558 ["INT_ADD", "register:40f0:8", ["const:700558:8", "const:4:8"]]
- 00700558 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00702620 ["INT_ADD", "register:40f0:8", ["const:702620:8", "const:4:8"]]
+ 00702620 ["CALL", null, ["callee:00c5cb00:8"]]
- 00700558 bytes 22631594
+ 00702620 bytes 38691594
~~~


<a id="compare-480ecba3975248f2bb562383b4cd4dde"></a>

### [`0070056c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070056c.md) → [`00702634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702634.md) FUN_00702634

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c408.md) [`0085c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c428.md) [`0085c430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c430.md) [`0085c43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c43c.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0085eba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085eba4.md) [`0085ebc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebc4.md) [`0085ebcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebcc.md) [`0085ebd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ebd8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.19% / 新版 83.19%

CFGの説明率　旧版 69.57% / 新版 69.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00702688",
      "incomplete_value": true,
      "site": "00702688",
      "value": [
        "TRUNC",
        "4",
        [
          [
            "FLOAT_MULT",
            "8",
            [
              "INT2FLOAT",
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007005c0",
      "incomplete_value": true,
      "site": "007005c0",
      "value": [
        "TRUNC",
        "4",
        [
          [
            "FLOAT_MULT",
            "8",
            [
              "INT2FLOAT",
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007006d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00702798"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702654",
      "READ",
      [
        "storage",
        "002c41e8",
        null,
        "undefined8"
      ]
    ],
    [
      "007026c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0085c43c"
      ]
    ],
    [
      "unmatched:00700644",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00acd4a4"
      ]
    ]
  ],
  "added": [
    [
      "00702654",
      "READ",
      [
        "storage",
        "002c4e90",
        null,
        "undefined8"
      ]
    ],
    [
      "007026c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0085ebd8"
      ]
    ],
    [
      "0070270c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00acd4a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007005f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070056c.md#insn-007005f4) · [`007005fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070056c.md#insn-007005fc) · [`00700644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070056c.md#insn-00700644)
- 新版 [`007026bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702634.md#insn-007026bc) · [`007026c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702634.md#insn-007026c4)

~~~diff
- 007005f4 ["INT_ADD", "register:40f0:8", ["const:7005f4:8", "const:4:8"]]
- 007005f4 ["CALL", null, ["callee:00acd70c:8"]]
+ 007026bc ["INT_ADD", "register:40f0:8", ["const:7026bc:8", "const:4:8"]]
+ 007026bc ["CALL", null, ["callee:00acd70c:8"]]
- 007005f4 bytes 6e270f94
+ 007026bc bytes 142c0f94
- 007005fc ["INT_ADD", "register:40f0:8", ["const:7005fc:8", "const:4:8"]]
- 007005fc ["CALL", null, ["ram:85c43c:8"]]
+ 007026c4 ["INT_ADD", "register:40f0:8", ["const:7026c4:8", "const:4:8"]]
+ 007026c4 ["CALL", null, ["ram:85ebd8:8"]]
- 007005fc bytes 906f0594
+ 007026c4 bytes 45710594
- 00700644 ["INT_ADD", "register:40f0:8", ["const:700644:8", "const:4:8"]]
- 00700644 ["CALL", null, ["callee:00acd4a4:8"]]
- 00700644 bytes c0260f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f3d37cd96f60164aedd34306fbddf92"></a>

### [`00700758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700758.md) → [`00702820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702820.md) FUN_00702820

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0070282c",
      "incomplete_value": false,
      "site": "00702830",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700764",
      "incomplete_value": false,
      "site": "00700768",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:948:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702830",
      "DATA",
      [
        "storage",
        "00c78948",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702830",
      "DATA",
      [
        "storage",
        "00c7c268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700758.md#insn-00700760) · [`00700764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700758.md#insn-00700764)
- 新版 [`00702828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702820.md#insn-00702828) · [`0070282c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702820.md#insn-0070282c)

~~~diff
- 00700760 ["COPY", "register:4048:8", ["const:c78000:8"]]
+ 00702828 ["COPY", "register:4048:8", ["const:c7c000:8"]]
- 00700760 bytes c92b0090
+ 00702828 bytes c92b00d0
- 00700764 ["COPY", "tmp:0:8", ["const:948:8"]]
- 00700764 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00700764 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00700764 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0070282c ["COPY", "tmp:0:8", ["const:268:8"]]
+ 0070282c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0070282c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0070282c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00700764 bytes 29212591
+ 0070282c bytes 29a10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccee354dc4c94c458e60d23c8df8f988"></a>

### [`0070077c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070077c.md) → [`00702844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702844.md) FUN_00702844

採用 · 移動量 `+0x20c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0070284c",
      "incomplete_value": false,
      "site": "00702850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00700784",
      "incomplete_value": false,
      "site": "00700788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:948:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702850",
      "DATA",
      [
        "storage",
        "00c78948",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702850",
      "DATA",
      [
        "storage",
        "00c7c268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070077c.md#insn-00700780) · [`00700784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070077c.md#insn-00700784) · [`007007a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/0070077c.md#insn-007007a8)
- 新版 [`00702848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702844.md#insn-00702848) · [`0070284c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702844.md#insn-0070284c) · [`00702870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702844.md#insn-00702870)

~~~diff
- 00700780 ["COPY", "register:4048:8", ["const:c78000:8"]]
+ 00702848 ["COPY", "register:4048:8", ["const:c7c000:8"]]
- 00700780 bytes c92b0090
+ 00702848 bytes c92b00d0
- 00700784 ["COPY", "tmp:0:8", ["const:948:8"]]
- 00700784 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00700784 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00700784 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0070284c ["COPY", "tmp:0:8", ["const:268:8"]]
+ 0070284c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0070284c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0070284c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00700784 bytes 29212591
+ 0070284c bytes 29a10991
- 007007a8 ["INT_ADD", "register:40f0:8", ["const:7007a8:8", "const:4:8"]]
- 007007a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00702870 ["INT_ADD", "register:40f0:8", ["const:702870:8", "const:4:8"]]
+ 00702870 ["CALL", null, ["callee:00c5cb00:8"]]
- 007007a8 bytes 8e621594
+ 00702870 bytes a4681594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2eb152b4ca983bbbabb7b68ba7abc6b"></a>

### [`00700870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700870.md) → [`00702938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702938.md) FUN_00702938

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 60.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00702964",
      "incomplete_value": false,
      "site": "00702964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0070089c",
      "incomplete_value": false,
      "site": "0070089c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:948:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007008c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00702990"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00702964",
      "DATA",
      [
        "storage",
        "00c78948",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00702964",
      "DATA",
      [
        "storage",
        "00c7c268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007008c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700870.md#insn-007008c8) · [`007008cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700870.md#insn-007008cc)
- 新版 [`00702994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702938.md#insn-00702994) · [`00702990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702938.md#insn-00702990)

~~~diff
- 007008c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:20:8"]]
- 007008c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 007008c8 bytes 741200f9
- 007008cc ["INT_ADD", "register:40f0:8", ["const:7008cc:8", "const:4:8"]]
- 007008cc ["CALL", null, ["callee:00c5cc50:8"]]
+ 00702994 ["INT_ADD", "register:40f0:8", ["const:702994:8", "const:4:8"]]
+ 00702994 ["CALL", null, ["callee:00c5cc50:8"]]
- 007008cc bytes 99621594
+ 00702994 bytes af681594
+ 00702990 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:20:8"]]
+ 00702990 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
+ 00702990 bytes 741200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e56794f73e4d7a4a6efaf19a2ab3b224"></a>

### [`00700958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700958.md) → [`00702a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702a20.md) FUN_00702a20

採用 · 移動量 `+0x20c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00468124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468124.md) [`0046a5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046a5c0.md) [`0055a954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a954.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a354.md) [`0046c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c7f0.md) [`0055cb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb84.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 75.59% / 新版 75.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00700b08"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00702bd0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00702a94",
      "incomplete_value": true,
      "site": "00702a9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:3080:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007009cc",
      "incomplete_value": true,
      "site": "007009d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:3078:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007009e8",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "unmatched:007009ec",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:007009f4",
      "PARAM",
      [
        "storage",
        "00c74b40",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00702ab0",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00702ab4",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00702abc",
      "PARAM",
      [
        "storage",
        "00c78460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007009d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700958.md#insn-007009d4) · [`00700a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700958.md#insn-00700a00) · [`00700a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700958.md#insn-00700a20)
- 新版 [`00702a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702a20.md#insn-00702a9c) · [`00702ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702a20.md#insn-00702ae8)

~~~diff
- 007009d4 ["INT_ADD", "register:40f0:8", ["const:7009d4:8", "const:4:8"]]
- 007009d4 ["CALL", null, ["callee:00a87bc8:8"]]
+ 00702a9c ["INT_ADD", "register:40f0:8", ["const:702a9c:8", "const:4:8"]]
+ 00702a9c ["CALL", null, ["callee:00a87bc8:8"]]
- 007009d4 bytes a70f0e94
+ 00702a9c bytes 4b140e94
- 00700a00 ["INT_ADD", "register:40f0:8", ["const:700a00:8", "const:4:8"]]
- 00700a00 ["CALL", null, ["callee:00c5d260:8"]]
- 00700a00 bytes d0631594
- 00700a20 ["INT_ADD", "register:40f0:8", ["const:700a20:8", "const:4:8"]]
- 00700a20 ["CALL", null, ["callee:00acd728:8"]]
+ 00702ae8 ["INT_ADD", "register:40f0:8", ["const:702ae8:8", "const:4:8"]]
+ 00702ae8 ["CALL", null, ["callee:00acd728:8"]]
- 00700a20 bytes 6a260f94
+ 00702ae8 bytes 102b0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21bb2cac1d73bf32702dc89ca977a02b"></a>

### [`00700b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700b7c.md) → [`00702c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702c44.md) _INIT_111

採用 · 移動量 `+0x20c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.88% / 新版 72.88%

CFGの説明率　旧版 12.20% / 新版 13.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00700bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00700bd4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00700bf8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00700bac",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00700bb8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00700bd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00702c74",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00702c80",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00702c9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00700bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700b7c.md#insn-00700bac) · [`00700bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700b7c.md#insn-00700bd4) · [`00700bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700b7c.md#insn-00700bf8)

~~~diff
- 00700bac ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00700bac ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00700bac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00700bac bytes a9831ff8
- 00700bd4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00700bd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00700bd4 bytes e013813c
- 00700bf8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00700bf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00700bf8 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95d7df433a97333297303c0f74bdbccf"></a>

### [`00707c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00707/00707c60.md) → [`00709d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00709/00709d74.md) FUN_00709d74

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 3件 [`0093792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) · 呼出先 3件 [`0093b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093b5ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.56% / 新版 75.56%

CFGの説明率　旧版 37.50% / 新版 27.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00707c78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00707ca0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00707ca8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00707c78",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00707c94",
      "READ",
      [
        "storage",
        "002b92f1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00707c98",
      "READ",
      [
        "storage",
        "002b92fe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00709d8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00709da8",
      "READ",
      [
        "storage",
        "002ba004",
        null,
        "string"
      ]
    ],
    [
      "00709dac",
      "READ",
      [
        "storage",
        "002ba011",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00707c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00707/00707c60.md#insn-00707c78) · [`00707ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00707/00707c60.md#insn-00707ca0) · [`00707ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00707/00707c60.md#insn-00707ca8)

~~~diff
- 00707c78 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00707c78 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00707c78 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00707c78 bytes a8831ff8
- 00707ca0 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00707ca0 ["COPY", "tmp:1:8", ["register:8:8"]]
- 00707ca0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00707ca0 bytes e8030039
- 00707ca8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:1:8"]]
- 00707ca8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00707ca8 bytes e013803c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dd20d47cfbfcc457aab08e70e817ffb"></a>

### [`00708184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/00708184.md) → [`0070a298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a298.md) FUN_0070a298

採用 · 移動量 `+0x2114` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`005f3168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f3/005f3168.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) · 呼出先 2件 [`00afd820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afd/00afd820.md) [`00afd87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00afd/00afd87c.md)
- 新版 呼出元 3件 [`005f5380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f5/005f5380.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`00712870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00712/00712870.md) · 呼出先 2件 [`00b00e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b00/00b00e3c.md) [`00b00e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b00/00b00e98.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 83.75% / 新版 83.75%

CFGの説明率　旧版 36.36% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 5件, `unresolved_call_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "007081ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "007081c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0070a2f0",
      "value": [
        "leaf",
        "ram:b00e3c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007081dc",
      "value": [
        "leaf",
        "ram:afd820:8"
      ]
    },
    "ordinal": 2,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007081ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00afd820"
      ]
    ],
    [
      "unmatched:007081c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00afd820"
      ]
    ],
    [
      "0070a2f0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00afd820"
      ]
    ]
  ],
  "added": [
    [
      "0070a2c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00b00e3c"
      ]
    ],
    [
      "0070a2d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00b00e3c"
      ]
    ],
    [
      "0070a2f0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00b00e3c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007081ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/00708184.md#insn-007081ac) · [`007081c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/00708184.md#insn-007081c4) · [`007081dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/00708184.md#insn-007081dc)
- 新版 [`0070a2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0070a/0070a298.md#insn-0070a2f0)

~~~diff
- 007081ac ["INT_ADD", "register:40f0:8", ["const:7081ac:8", "const:4:8"]]
- 007081ac ["CALL", null, ["ram:afd820:8"]]
- 007081ac bytes 9dd50f94
- 007081c4 ["INT_ADD", "register:40f0:8", ["const:7081c4:8", "const:4:8"]]
- 007081c4 ["CALL", null, ["ram:afd820:8"]]
- 007081c4 bytes 97d50f94
- 007081dc ["INT_ADD", "register:40f0:8", ["const:7081dc:8", "const:4:8"]]
- 007081dc ["CALL", null, ["ram:afd820:8"]]
+ 0070a2f0 ["INT_ADD", "register:40f0:8", ["const:70a2f0:8", "const:4:8"]]
+ 0070a2f0 ["CALL", null, ["ram:b00e3c:8"]]
- 007081dc bytes 91d50f94
+ 0070a2f0 bytes d3da0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6aad0efe7f33ca5ed4eaf5251b19be78"></a>

### [`0070e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5a4.md) → [`0071071c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/0071071c.md) FUN_0071071c

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00710740",
      "incomplete_value": false,
      "site": "00710740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0070e5c8",
      "incomplete_value": false,
      "site": "0070e5c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00710740",
      "DATA",
      [
        "storage",
        "00c789c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00710740",
      "DATA",
      [
        "storage",
        "00c7c2e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5a4.md#insn-0070e5b8) · [`0070e5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5a4.md#insn-0070e5c0) · [`0070e5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5a4.md#insn-0070e5c4)
- 新版 [`00710730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/0071071c.md#insn-00710730) · [`00710738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/0071071c.md#insn-00710738) · [`0071073c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/0071071c.md#insn-0071073c)

~~~diff
- 0070e5b8 ["INT_ADD", "register:40f0:8", ["const:70e5b8:8", "const:4:8"]]
- 0070e5b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00710730 ["INT_ADD", "register:40f0:8", ["const:710730:8", "const:4:8"]]
+ 00710730 ["CALL", null, ["callee:00c5cae0:8"]]
- 0070e5b8 bytes 022b1594
+ 00710730 bytes ec301594
- 0070e5c0 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00710738 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 0070e5c0 bytes 482b00d0
+ 00710738 bytes 682b0090
- 0070e5c4 ["COPY", "tmp:0:8", ["const:9c8:8"]]
- 0070e5c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0070e5c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0070e5c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0071073c ["COPY", "tmp:0:8", ["const:2e8:8"]]
+ 0071073c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0071073c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0071073c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0070e5c4 bytes 08212791
+ 0071073c bytes 08a10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-934b99470ca429a94723357e61ef2d1e"></a>

### [`0070e680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e680.md) → [`007107f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007107f8.md) FUN_007107f8

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0071081c",
      "incomplete_value": false,
      "site": "0071081c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0070e6a4",
      "incomplete_value": false,
      "site": "0070e6a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0071081c",
      "DATA",
      [
        "storage",
        "00c78a48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0071081c",
      "DATA",
      [
        "storage",
        "00c7c368",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e680.md#insn-0070e694) · [`0070e69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e680.md#insn-0070e69c) · [`0070e6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e680.md#insn-0070e6a0)
- 新版 [`0071080c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007107f8.md#insn-0071080c) · [`00710814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007107f8.md#insn-00710814) · [`00710818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/007107f8.md#insn-00710818)

~~~diff
- 0070e694 ["INT_ADD", "register:40f0:8", ["const:70e694:8", "const:4:8"]]
- 0070e694 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0071080c ["INT_ADD", "register:40f0:8", ["const:71080c:8", "const:4:8"]]
+ 0071080c ["CALL", null, ["callee:00c5cae0:8"]]
- 0070e694 bytes cb2a1594
+ 0071080c bytes b5301594
- 0070e69c ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 00710814 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 0070e69c bytes 482b00d0
+ 00710814 bytes 682b0090
- 0070e6a0 ["COPY", "tmp:0:8", ["const:a48:8"]]
- 0070e6a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0070e6a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0070e6a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00710818 ["COPY", "tmp:0:8", ["const:368:8"]]
+ 00710818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00710818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00710818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0070e6a0 bytes 08212991
+ 00710818 bytes 08a10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-454206994c87ea3069e969b1a377f4f0"></a>

### [`0070e7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e7f8.md) → [`00710970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710970.md) FUN_00710970

採用 · 移動量 `+0x2178` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00710994",
      "incomplete_value": false,
      "site": "00710994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7c000:8"
          ],
          [
            "leaf",
            "const:468:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0070e81c",
      "incomplete_value": false,
      "site": "0070e81c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c78000:8"
          ],
          [
            "leaf",
            "const:b48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00710994",
      "DATA",
      [
        "storage",
        "00c78b48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00710994",
      "DATA",
      [
        "storage",
        "00c7c468",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070e80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e7f8.md#insn-0070e80c) · [`0070e814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e7f8.md#insn-0070e814) · [`0070e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e7f8.md#insn-0070e818)
- 新版 [`00710984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710970.md#insn-00710984) · [`0071098c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710970.md#insn-0071098c) · [`00710990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710970.md#insn-00710990)

~~~diff
- 0070e80c ["INT_ADD", "register:40f0:8", ["const:70e80c:8", "const:4:8"]]
- 0070e80c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00710984 ["INT_ADD", "register:40f0:8", ["const:710984:8", "const:4:8"]]
+ 00710984 ["CALL", null, ["callee:00c5cae0:8"]]
- 0070e80c bytes 6d2a1594
+ 00710984 bytes 57301594
- 0070e814 ["COPY", "register:4040:8", ["const:c78000:8"]]
+ 0071098c ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 0070e814 bytes 482b00d0
+ 0071098c bytes 682b0090
- 0070e818 ["COPY", "tmp:0:8", ["const:b48:8"]]
- 0070e818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0070e818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0070e818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00710990 ["COPY", "tmp:0:8", ["const:468:8"]]
+ 00710990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00710990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00710990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0070e818 bytes 08212d91
+ 00710990 bytes 08a11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee32db82f366cdde2d7c0242dfad3668"></a>

### [`0070eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eae0.md) → [`00710c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710c58.md) _INIT_112

採用 · 移動量 `+0x2178` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 57.63% / 新版 57.63%

CFGの説明率　旧版 27.03% / 新版 24.39%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 15件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070eb10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070eb24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0070eb28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0070eb10",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0070eb1c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0070eb24",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00710c88",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00710c94",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00710c9c",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0070eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eae0.md#insn-0070eb10) · [`0070eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eae0.md#insn-0070eb24) · [`0070eb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070eae0.md#insn-0070eb28)

~~~diff
- 0070eb10 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0070eb10 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0070eb10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0070eb10 bytes a9831ff8
- 0070eb24 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0070eb24 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 0070eb24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 0070eb24 bytes ea130278
- 0070eb28 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0070eb28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0070eb28 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc5939ff8c8284d6cce42f8d5ec825af"></a>

### [`00718a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/00718a98.md) → [`0071ac3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071a/0071ac3c.md) FUN_0071ac3c

採用 · 移動量 `+0x21a4` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 15.79% / 新版 15.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00718aa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00718aa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0071ac4c"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00718aa8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00718ac8",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0071ad04"
      ]
    ],
    [
      "unmatched:00718b04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071accc"
      ]
    ]
  ],
  "added": [
    [
      "0071ac4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0071ac6c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0071ad04"
      ]
    ],
    [
      "0071aca8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071accc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00718aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/00718a98.md#insn-00718aa8) · [`00718af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/00718a98.md#insn-00718af4) · [`00718b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/00718a98.md#insn-00718b00)

~~~diff
- 00718aa8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00718aa8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00718aa8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00718aa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00718aa8 bytes f44f04a9
- 00718af4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00718af4 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00718af4 ["COPY", "tmp:2:8", ["register:4050:8"]]
- 00718af4 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 00718af4 bytes 4981899a
- 00718b00 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00718b00 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00718b00 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00718b00 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00718b00 bytes 3831889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9d98eb63f718e656015f28dfb4cf600"></a>

### [`00719b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b38.md) → [`0071bcdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcdc.md) FUN_0071bcdc

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007153a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00715/007153a0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00717554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00717/00717554.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0071bce8",
      "incomplete_value": false,
      "site": "0071bcec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00719b44",
      "incomplete_value": false,
      "site": "00719b48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:fc7:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0071bce8",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0071bce8",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00719b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b38.md#insn-00719b48) · [`00719b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b38.md#insn-00719b40) · [`00719b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b38.md#insn-00719b44)
- 新版 [`0071bcec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcdc.md#insn-0071bcec) · [`0071bce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcdc.md#insn-0071bce4) · [`0071bce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcdc.md#insn-0071bce8)

~~~diff
- 00719b48 ["INT_ADD", "register:40f0:8", ["const:719b48:8", "const:4:8"]]
- 00719b48 ["CALL", null, ["callee:0043dd18:8"]]
+ 0071bcec ["INT_ADD", "register:40f0:8", ["const:71bcec:8", "const:4:8"]]
+ 0071bcec ["CALL", null, ["callee:0043dd18:8"]]
- 00719b48 bytes e887f497
+ 0071bcec bytes 0b88f497
- 00719b40 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0071bce4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00719b40 bytes e0dcffd0
+ 0071bce4 bytes e0dcffb0
- 00719b44 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00719b44 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00719b44 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00719b44 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0071bce8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0071bce8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0071bce8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0071bce8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00719b44 bytes 001c3f91
+ 0071bce8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5afff2776bbef47597fb9908da06ceb"></a>

### [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) → [`0071bcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcf0.md) FUN_0071bcf0

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`007171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00717/007171a4.md) [`00939adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939adc.md) [`0093c7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md) [`00a33750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md) [`00a33828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33828.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 6件 [`00719344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00719/00719344.md) [`0093d79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d79c.md) [`00940488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940488.md) [`00a368fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368fc.md) [`00a369d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a369d4.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.36% / 新版 76.36%

CFGの説明率　旧版 18.75% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 1件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719bf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0071bd9c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00719b80"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00719b88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd18"
      ]
    ],
    [
      "unmatched:00719b90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd48"
      ]
    ],
    [
      "unmatched:00719bb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd68"
      ]
    ]
  ],
  "added": [
    [
      "0071bd2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd18"
      ]
    ],
    [
      "0071bd34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd48"
      ]
    ],
    [
      "0071bd54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071bd68"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00719b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md#insn-00719b80) · [`00719b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md#insn-00719b88) · [`00719b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md#insn-00719b90)

~~~diff
- 00719b80 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00719b80 ["COPY", "tmp:1:8", ["register:4058:8"]]
- 00719b80 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00719b80 ["COPY", "tmp:1:8", ["register:4060:8"]]
- 00719b80 bytes 6bb18c9a
- 00719b88 ["INT_NOTEQUAL", "tmp:0:1", ["register:4060:8", "const:0:8"]]
- 00719b88 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00719b88 bytes 6cffffb5
- 00719b90 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00719b90 bytes a0000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bcf11954c22893b8b5ba210c4e22a18"></a>

### [`00719c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719c28.md) → [`0071bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bdcc.md) _INIT_113

採用 · 移動量 `+0x21a4` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 20.75% / 新版 21.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 24件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719c58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719c80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00719ca4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00719c58",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00719c64",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00719c80",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071bdfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0071be08",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0071be24",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00719c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719c28.md#insn-00719c58) · [`00719c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719c28.md#insn-00719c80) · [`00719ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719c28.md#insn-00719ca4)

~~~diff
- 00719c58 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00719c58 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00719c58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00719c58 bytes a9831ff8
- 00719c80 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00719c80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00719c80 bytes e013813c
- 00719ca4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00719ca4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00719ca4 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5d6de7d3a4a564b4aeba93c7e6c8616"></a>

### [`00719fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719fb8.md) → [`0071c15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c15c.md) FUN_0071c15c

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) · 呼出先 1件 [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md)
- 新版 呼出元 1件 [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) · 呼出先 1件 [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 34.62% / 新版 40.91%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00719fe4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a018"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0071c188"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00719fe4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c1a8"
      ]
    ],
    [
      "unmatched:0071a018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c208"
      ]
    ]
  ],
  "added": [
    [
      "0071c188",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c1a8"
      ]
    ],
    [
      "0071c1bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071c208"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00719fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719fb8.md#insn-00719fe4) · [`0071a018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719fb8.md#insn-0071a018)
- 新版 [`0071c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c15c.md#insn-0071c188)

~~~diff
- 00719fe4 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00719fe4 bytes 00010054
- 0071a018 ["CBRANCH", null, ["local:b16:8", "register:101:1"]]
- 0071a018 bytes 60020054
+ 0071c188 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
+ 0071c188 bytes 00010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08e5825a68712e2609c1ca19bd9f729f"></a>

### [`0071a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md) → [`0071c220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c220.md) FUN_0071c220

採用 · 移動量 `+0x21a4` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009da380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da380.md) · 呼出先 18件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`009dd3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009dd/009dd3f4.md) · 呼出先 18件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.22% / 新版 77.22%

CFGの説明率　旧版 34.00% / 新版 33.01%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_condition` 4件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 27件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a07c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a07c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a080"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071a07c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071a080",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071a084",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071c220",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "0071c224",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0071c228",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md#insn-0071a07c) · [`0071a080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md#insn-0071a080) · [`0071a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md#insn-0071a084)

~~~diff
- 0071a07c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0071a07c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0071a07c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 0071a07c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0071a07c bytes fd7bbaa9
- 0071a080 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0071a080 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 0071a080 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0071a080 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071a080 bytes fc6f01a9
- 0071a084 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 0071a084 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 0071a084 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0071a084 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071a084 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5073dcea6825918b0396457750b0ac9a"></a>

### [`0071a6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a6e4.md) → [`0071c888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c888.md) FUN_0071c888

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`0071a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0071c220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c220.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 81.82% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0071c8b4",
      "incomplete_value": true,
      "site": "0071c8b8",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0071a714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a6e4.md#insn-0071a714) · [`0071a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a6e4.md#insn-0071a700) · [`0071a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a6e4.md#insn-0071a70c)
- 新版 [`0071c8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c888.md#insn-0071c8b8) · [`0071c8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c888.md#insn-0071c8a4) · [`0071c8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c888.md#insn-0071c8b0)

~~~diff
- 0071a714 ["INT_ADD", "register:40f0:8", ["const:71a714:8", "const:4:8"]]
- 0071a714 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0071c8b8 ["INT_ADD", "register:40f0:8", ["const:71c8b8:8", "const:4:8"]]
+ 0071c8b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0071a714 bytes b3fa1494
+ 0071c8b8 bytes 92001594
- 0071a700 ["BRANCH", null, ["local:b6:8"]]
+ 0071c8a4 ["BRANCH", null, ["local:b5:8"]]
- 0071a700 bytes 07000014
+ 0071c8a4 bytes 07000014
- 0071a70c ["INT_ADD", "register:40f0:8", ["const:71a70c:8", "const:4:8"]]
- 0071a70c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0071c8b0 ["INT_ADD", "register:40f0:8", ["const:71c8b0:8", "const:4:8"]]
+ 0071c8b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0071a70c bytes b5fa1494
+ 0071c8b0 bytes 94001594
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e675d5caa9aad893285ad0e9f7d9c59"></a>

### [`0071a7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7a0.md) → [`0071c944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c944.md) FUN_0071c944

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0071a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0071c220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c220.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0071c950",
      "incomplete_value": false,
      "site": "0071c954",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0071a7ac",
      "incomplete_value": false,
      "site": "0071a7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:fc7:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0071c950",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0071c950",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071a7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7a0.md#insn-0071a7b0) · [`0071a7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7a0.md#insn-0071a7a8) · [`0071a7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7a0.md#insn-0071a7ac)
- 新版 [`0071c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c944.md#insn-0071c954) · [`0071c94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c944.md#insn-0071c94c) · [`0071c950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c944.md#insn-0071c950)

~~~diff
- 0071a7b0 ["INT_ADD", "register:40f0:8", ["const:71a7b0:8", "const:4:8"]]
- 0071a7b0 ["CALL", null, ["callee:0043dd18:8"]]
+ 0071c954 ["INT_ADD", "register:40f0:8", ["const:71c954:8", "const:4:8"]]
+ 0071c954 ["CALL", null, ["callee:0043dd18:8"]]
- 0071a7b0 bytes ce84f497
+ 0071c954 bytes f184f497
- 0071a7a8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0071c94c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0071a7a8 bytes e0dcffb0
+ 0071c94c bytes e0dcff90
- 0071a7ac ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0071a7ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0071a7ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0071a7ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0071c950 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0071c950 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0071c950 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0071c950 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0071a7ac bytes 001c3f91
+ 0071c950 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82c110a49f5a4ed1c60443283d91b1d5"></a>

### [`0071a7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7b4.md) → [`0071c958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c958.md) FUN_0071c958

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0071a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a07c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0071c220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c220.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0071c964",
      "incomplete_value": false,
      "site": "0071c968",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0071a7c0",
      "incomplete_value": false,
      "site": "0071a7c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:fc7:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0071c964",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0071c964",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7b4.md#insn-0071a7c4) · [`0071a7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7b4.md#insn-0071a7bc) · [`0071a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7b4.md#insn-0071a7c0)
- 新版 [`0071c968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c958.md#insn-0071c968) · [`0071c960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c958.md#insn-0071c960) · [`0071c964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c958.md#insn-0071c964)

~~~diff
- 0071a7c4 ["INT_ADD", "register:40f0:8", ["const:71a7c4:8", "const:4:8"]]
- 0071a7c4 ["CALL", null, ["callee:0043dd18:8"]]
+ 0071c968 ["INT_ADD", "register:40f0:8", ["const:71c968:8", "const:4:8"]]
+ 0071c968 ["CALL", null, ["callee:0043dd18:8"]]
- 0071a7c4 bytes c984f497
+ 0071c968 bytes ec84f497
- 0071a7bc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0071c960 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0071a7bc bytes e0dcffb0
+ 0071c960 bytes e0dcff90
- 0071a7c0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0071a7c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0071a7c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0071a7c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0071c964 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0071c964 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0071c964 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0071c964 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0071a7c0 bytes 001c3f91
+ 0071c964 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d2defaa3df1ed628bff0402f0a097cb"></a>

### [`0071a7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7c8.md) → [`0071c96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071c96c.md) _INIT_114

採用 · 移動量 `+0x21a4` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 67.23% / 新版 67.23%

CFGの説明率　旧版 36.36% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 15件, `unresolved_store_alignment` 29件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a7f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071a844"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071a7f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071a804",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0071a820",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071c99c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0071c9a8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0071c9c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071a7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7c8.md#insn-0071a7f8) · [`0071a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7c8.md#insn-0071a820) · [`0071a844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071a7c8.md#insn-0071a844)

~~~diff
- 0071a7f8 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0071a7f8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0071a7f8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071a7f8 bytes a9831ff8
- 0071a820 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 0071a820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0071a820 bytes e013813c
- 0071a844 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 0071a844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0071a844 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f07e195016c77980d3ff79b43105fac"></a>

### [`0071ab58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ab58.md) → [`0071ccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071ccfc.md) FUN_0071ccfc

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 94.19% / 新版 94.19%

CFGの説明率　旧版 36.00% / 新版 36.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0071ac0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0071cdb0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0071ab90"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071ac0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071ce48"
      ]
    ],
    [
      "unmatched:0071ab90",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:0071abc0",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0071cdb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0071ce48"
      ]
    ],
    [
      "0071cd34",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "0071cd64",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ab58.md#insn-0071ab90) · [`0071abc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ab58.md#insn-0071abc0) · [`0071abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ab58.md#insn-0071abe8)
- 新版 [`0071cd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071ccfc.md#insn-0071cd8c)

~~~diff
- 0071ab90 ["COPY", "register:0:8", ["register:4040:8"]]
- 0071ab90 ["INT_ADD", "register:40f0:8", ["const:71ab90:8", "const:4:8"]]
- 0071ab90 ["CALLIND", null, ["register:0:8"]]
- 0071ab90 bytes 00013fd6
- 0071abc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0071abc0 ["INT_ADD", "register:40f0:8", ["const:71abc0:8", "const:4:8"]]
- 0071abc0 ["CALLIND", null, ["register:0:8"]]
- 0071abc0 bytes 00013fd6
- 0071abe8 ["INT_ADD", "register:40f0:8", ["const:71abe8:8", "const:4:8"]]
- 0071abe8 ["CALL", null, ["callee:00489edc:8"]]
+ 0071cd8c ["INT_ADD", "register:40f0:8", ["const:71cd8c:8", "const:4:8"]]
+ 0071cd8c ["CALL", null, ["callee:00489edc:8"]]
- 0071abe8 bytes 31b4f597
+ 0071cd8c bytes 54b4f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c2f815f4c2ac42ab08ccfa422cc0017"></a>

### [`0071acb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071acb0.md) → [`0071ce54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071ce54.md) FUN_0071ce54

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.91% / 新版 83.91%

CFGの説明率　旧版 12.00% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071acb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071acb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071acb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071acb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071acb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071acb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071ce54",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "0071ce58",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0071ce5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071acb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071acb0.md#insn-0071acb0) · [`0071acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071acb0.md#insn-0071acb4) · [`0071acb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071acb0.md#insn-0071acb8)

~~~diff
- 0071acb0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0071acb0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0071acb0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 0071acb0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0071acb0 bytes fd7bbaa9
- 0071acb4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0071acb4 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 0071acb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0071acb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071acb4 bytes fc6f01a9
- 0071acb8 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 0071acb8 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 0071acb8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0071acb8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071acb8 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af99055fcf28d648a74d6ee9640cf1f9"></a>

### [`0071ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ae0c.md) → [`0071cfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071c/0071cfb0.md) FUN_0071cfb0

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.61% / 新版 81.61%

CFGの説明率　旧版 13.33% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071ae0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071ae0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071ae10"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071ae0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071ae10",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071ae14",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071cfb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "0071cfb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0071cfb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ae0c.md#insn-0071ae0c) · [`0071ae10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ae0c.md#insn-0071ae10) · [`0071ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071ae0c.md#insn-0071ae14)

~~~diff
- 0071ae0c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0071ae0c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0071ae0c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 0071ae0c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0071ae0c bytes fd7bbaa9
- 0071ae10 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0071ae10 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 0071ae10 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0071ae10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071ae10 bytes fc6f01a9
- 0071ae14 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 0071ae14 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 0071ae14 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0071ae14 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071ae14 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-851d15d247e2dbb6b8e031c345ed44a6"></a>

### [`0071af68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071af68.md) → [`0071d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d10c.md) FUN_0071d10c

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) · 呼出先 1件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) · 呼出先 1件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071af68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071af68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071af6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071af68",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071af6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0071d214",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0071d1b4"
      ]
    ]
  ],
  "added": [
    [
      "0071d10c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0071d110",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0071d1a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00489edc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071af68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071af68.md#insn-0071af68) · [`0071af6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071af68.md#insn-0071af6c) · [`0071afdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071a/0071af68.md#insn-0071afdc)
- 新版 [`0071d180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d10c.md#insn-0071d180)

~~~diff
- 0071af68 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0071af68 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0071af68 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 0071af68 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0071af68 bytes fd7bbea9
- 0071af6c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0071af6c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0071af6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0071af6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0071af6c bytes f44f01a9
- 0071afdc ["INT_ADD", "register:40f0:8", ["const:71afdc:8", "const:4:8"]]
- 0071afdc ["CALL", null, ["callee:00489edc:8"]]
+ 0071d180 ["INT_ADD", "register:40f0:8", ["const:71d180:8", "const:4:8"]]
+ 0071d180 ["CALL", null, ["callee:00489edc:8"]]
- 0071afdc bytes 34b3f597
+ 0071d180 bytes 57b3f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c92621e4364420065c1a0b0e49584ef3"></a>

### [`0071b098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b098.md) → [`0071d23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d23c.md) FUN_0071d23c

採用 · 移動量 `+0x21a4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 3件 [`009128c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00912/009128c8.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) [`0091bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091bee0.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0091508c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00915/0091508c.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) [`0091e5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091e/0091e5e4.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 41.67% / 新版 41.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-6bc8f731cdcec0784d1376f83324fb7b"></a>

### [`0071b0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b0c8.md) → [`0071d26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d26c.md) FUN_0071d26c

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 3件 [`0090cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090c/0090cc70.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0090f438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090f/0090f438.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) [`0091dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091d/0091dd00.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-2019753c03471402695b99186875baa2"></a>

### [`0071b110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b110.md) → [`0071d2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d2b4.md) FUN_0071d2b4

採用 · 移動量 `+0x21a4` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 3件 [`0090cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090c/0090cc70.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`0091bd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091bd88.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0090f438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090f/0090f438.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) [`0091e48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091e/0091e48c.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-774c8df68849efe207797cafed2a1ac7"></a>

### [`0071b144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b144.md) → [`0071d2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d2e8.md) FUN_0071d2e8

採用 · 移動量 `+0x21a4` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`0090b920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b920.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0090e0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090e/0090e0e8.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-c773198f9eb5232949c58809d00b3731"></a>

### [`0071b164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b164.md) → [`0071d308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d308.md) FUN_0071d308

採用 · 移動量 `+0x21a4` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 3件 [`0090dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090d/0090dfbc.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`009d4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4e5c.md) · 呼出先 0件 
- 新版 呼出元 3件 [`00910784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00910/00910784.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) [`009d7f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7f5c.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-a3ee468fc02093b3c7e24efc2472a959"></a>

### [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) → [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) FUN_0071d31c

採用 · 移動量 `+0x21a4` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009da380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da380.md) · 呼出先 23件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`009dd3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009dd/009dd3f4.md) · 呼出先 23件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.39% / 新版 80.39%

CFGの説明率　旧版 41.52% / 新版 46.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 16件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b1b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b1c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b1e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071b1b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071b1b8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ],
    [
      "unmatched:0071b1c8",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0071d358",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "0071d35c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ],
    [
      "0071d36c",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071b1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md#insn-0071b1b4) · [`0071b1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md#insn-0071b1c8) · [`0071b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md#insn-0071b1e8)

~~~diff
- 0071b1b4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0071b1b4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 0071b1b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071b1b4 bytes a8831ef8
- 0071b1c8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:c0:8"]]
- 0071b1c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0071b1c8 bytes e86300f9
- 0071b1e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:a0:8"]]
- 0071b1e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0071b1e8 bytes e9a300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-196d617dce6bcc710621a599c8ff48f7"></a>

### [`0071b944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b944.md) → [`0071dae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071dae8.md) FUN_0071dae8

採用 · 移動量 `+0x21a4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0071b178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b178.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0071d31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071d31c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0071daf4",
      "incomplete_value": false,
      "site": "0071daf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0071b950",
      "incomplete_value": false,
      "site": "0071b954",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:fc7:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0071daf4",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0071daf4",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b944.md#insn-0071b954) · [`0071b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b944.md#insn-0071b94c) · [`0071b950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b944.md#insn-0071b950)
- 新版 [`0071daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071dae8.md#insn-0071daf8) · [`0071daf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071dae8.md#insn-0071daf0) · [`0071daf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071dae8.md#insn-0071daf4)

~~~diff
- 0071b954 ["INT_ADD", "register:40f0:8", ["const:71b954:8", "const:4:8"]]
- 0071b954 ["CALL", null, ["callee:0043dd18:8"]]
+ 0071daf8 ["INT_ADD", "register:40f0:8", ["const:71daf8:8", "const:4:8"]]
+ 0071daf8 ["CALL", null, ["callee:0043dd18:8"]]
- 0071b954 bytes 6580f497
+ 0071daf8 bytes 8880f497
- 0071b94c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0071daf0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0071b94c bytes e0dcff90
+ 0071daf0 bytes c0dcfff0
- 0071b950 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0071b950 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0071b950 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0071b950 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0071daf4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0071daf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0071daf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0071daf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0071b950 bytes 001c3f91
+ 0071daf4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f22247cf8743bdb2e0d90ff97d9ec9c"></a>

### [`0071b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b958.md) → [`0071dafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071dafc.md) _INIT_115

採用 · 移動量 `+0x21a4` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 76.84% / 新版 76.84%

CFGの説明率　旧版 27.27% / 新版 19.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 17件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b988"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b99c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071b9a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071b988",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071b994",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0071b99c",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0071db2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0071db38",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0071db40",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071b988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b958.md#insn-0071b988) · [`0071b99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b958.md#insn-0071b99c) · [`0071b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071b958.md#insn-0071b9a0)

~~~diff
- 0071b988 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0071b988 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0071b988 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071b988 bytes a9831ff8
- 0071b99c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0071b99c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 0071b99c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 0071b99c bytes ea130278
- 0071b9a0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0071b9a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0071b9a0 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7229d9c2510465c83a678d6b9b195a1f"></a>

### [`0071bd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071b/0071bd84.md) → [`0071df28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071d/0071df28.md) FUN_0071df28

採用 · 移動量 `+0x21a4` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 17件 [`0071c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c2ec.md) [`0071d610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071d/0071d610.md) [`0073dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073d/0073dbb8.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 0件 
- 新版 呼出元 17件 [`0071e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071e490.md) [`0071f7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071f/0071f7b8.md) [`0073fccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073f/0073fccc.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-50fb2823a73b3b22259ac76b762e5e4f"></a>

### [`0071f4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f4e4.md) → [`0072168c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/0072168c.md) _INIT_116

採用 · 移動量 `+0x21a8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.92% / 新版 81.92%

CFGの説明率　旧版 32.56% / 新版 35.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f514"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f528"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f52c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071f514",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071f520",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0071f528",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007216bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "007216c8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "007216d0",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f4e4.md#insn-0071f514) · [`0071f528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f4e4.md#insn-0071f528) · [`0071f52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f4e4.md#insn-0071f52c)

~~~diff
- 0071f514 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0071f514 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0071f514 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071f514 bytes a9831ff8
- 0071f528 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0071f528 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 0071f528 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 0071f528 bytes ea130278
- 0071f52c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0071f52c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0071f52c bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0d693937653cc58057db19e080a7806"></a>

### [`0071f874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f874.md) → [`00721a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/00721a1c.md) FUN_00721a1c

採用 · 移動量 `+0x21a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009da380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da380.md) · 呼出先 4件 [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009dd3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009dd/009dd3f4.md) · 呼出先 4件 [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`005ea7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ea/005ea7b0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.54% / 新版 88.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f900"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f908"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071f920"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071f904",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00489edc"
      ]
    ],
    [
      "unmatched:0071f908",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071f924",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00489edc"
      ]
    ]
  ],
  "added": [
    [
      "00721aac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00489edc"
      ]
    ],
    [
      "00721ab0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00721acc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00489edc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f874.md#insn-0071f8a0) · [`0071f900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f874.md#insn-0071f900) · [`0071f904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f874.md#insn-0071f904)
- 新版 [`00721a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/00721a1c.md#insn-00721a48)

~~~diff
- 0071f8a0 ["INT_ADD", "register:40f0:8", ["const:71f8a0:8", "const:4:8"]]
- 0071f8a0 ["CALL", null, ["callee:00489ebc:8"]]
+ 00721a48 ["INT_ADD", "register:40f0:8", ["const:721a48:8", "const:4:8"]]
+ 00721a48 ["CALL", null, ["callee:00489ebc:8"]]
- 0071f8a0 bytes fba0f597
+ 00721a48 bytes 1da1f597
- 0071f900 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8:8"]]
- 0071f900 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0071f900 bytes 680600f9
- 0071f904 ["INT_ADD", "register:40f0:8", ["const:71f904:8", "const:4:8"]]
- 0071f904 ["CALL", null, ["callee:00489edc:8"]]
- 0071f904 bytes eaa0f597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d26b082539779e184b9113abdd926e65"></a>

### [`0071f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f9f4.md) → [`00721b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/00721b9c.md) _INIT_117

採用 · 移動量 `+0x21a8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 77.97% / 新版 77.97%

CFGの説明率　旧版 18.87% / 新版 15.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 15件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fa24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fa4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fa70"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071fa24",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071fa30",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0071fa4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00721bcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00721bd8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00721bf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071fa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f9f4.md#insn-0071fa24) · [`0071fa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f9f4.md#insn-0071fa4c) · [`0071fa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f9f4.md#insn-0071fa70)

~~~diff
- 0071fa24 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0071fa24 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0071fa24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071fa24 bytes a9831ff8
- 0071fa4c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 0071fa4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0071fa4c bytes e013813c
- 0071fa70 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 0071fa70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0071fa70 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51d3175e8866705da5b4f5c195e2f698"></a>

### [`0071fd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071fd84.md) → [`00721f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/00721f2c.md) _INIT_118

採用 · 移動量 `+0x21a8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 46.89% / 新版 46.89%

CFGの説明率　旧版 46.88% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fdb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fdc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0071fdcc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0071fdb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0071fdc0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0071fdc8",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00721f5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00721f68",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00721f70",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0071fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071fd84.md#insn-0071fdb4) · [`0071fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071fd84.md#insn-0071fdc8) · [`0071fdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071fd84.md#insn-0071fdcc)

~~~diff
- 0071fdb4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0071fdb4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0071fdb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0071fdb4 bytes a9831ff8
- 0071fdc8 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0071fdc8 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 0071fdc8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 0071fdc8 bytes ea130278
- 0071fdcc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0071fdcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0071fdcc bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe5b959cbb34b0602f6f49d507dd4011"></a>

### [`00720114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/00720114.md) → [`007222bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00722/007222bc.md) _INIT_119

採用 · 移動量 `+0x21a8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 78.53% / 新版 78.53%

CFGの説明率　旧版 40.48% / 新版 42.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00720118"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00720118"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072011c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00720118",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0072011c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00720120",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007222c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007222c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007222c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00720118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/00720114.md#insn-00720118) · [`0072011c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/00720114.md#insn-0072011c) · [`00720120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00720/00720114.md#insn-00720120)

~~~diff
- 00720118 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00720118 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00720118 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00720118 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00720118 bytes fd7b0fa9
- 0072011c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0072011c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0072011c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 0072011c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0072011c bytes fc5710a9
- 00720120 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00720120 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00720120 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00720120 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00720120 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2b0ceeb459a95e43b1c78b2c9b5861b"></a>

### [`00724874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724874.md) → [`00726984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00726/00726984.md) _INIT_120

採用 · 移動量 `+0x2110` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 80.23% / 新版 80.23%

CFGの説明率　旧版 21.05% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 21件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007248a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007248cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007248f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007248a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:007248b0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007248cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007269b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "007269c0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "007269dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007248a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724874.md#insn-007248a4) · [`007248cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724874.md#insn-007248cc) · [`007248f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724874.md#insn-007248f0)

~~~diff
- 007248a4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007248a4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007248a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007248a4 bytes a9831ff8
- 007248cc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 007248cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007248cc bytes e013813c
- 007248f0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 007248f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007248f0 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-232c2b0a09f8f9da0ebe8729091c11ff"></a>

### [`00724c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724c04.md) → [`00726d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00726/00726d14.md) FUN_00726d14

採用 · 移動量 `+0x2110` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 65.18% / 新版 65.18%

CFGの説明率　旧版 38.97% / 新版 38.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 10件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 42件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00724c54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00724c8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00724c90"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00724c54",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00724c54",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00724c80",
      "READ",
      [
        "storage",
        "0029f38a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00726d64",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00726d64",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "00726d90",
      "READ",
      [
        "storage",
        "002a000a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00724c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724c04.md#insn-00724c54) · [`00724c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724c04.md#insn-00724c8c) · [`00724c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724c04.md#insn-00724c90)

~~~diff
- 00724c54 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:88:8"]]
- 00724c54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00724c54 bytes e84700f9
- 00724c8c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:80:8"]]
- 00724c8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00724c8c bytes e04300f9
- 00724c90 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00724c90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00724c90 bytes 0000803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9862ed8d8a0caea9de5eb7db77c541cd"></a>

### [`00725684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725684.md) → [`00727794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00727/00727794.md) FUN_00727794

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0075fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075f/0075fc58.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.00% / 新版 64.00%

CFGの説明率　旧版 20.63% / 新版 21.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00725760"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00725760"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007257a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007256f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007277f0"
      ]
    ],
    [
      "00727824",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0072572c"
      ]
    ],
    [
      "0072782c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00725750"
      ]
    ]
  ],
  "added": [
    [
      "00727800",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007277f0"
      ]
    ],
    [
      "00727824",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0072783c"
      ]
    ],
    [
      "0072782c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00727860"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007256f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725684.md#insn-007256f0) · [`00725728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725684.md#insn-00725728) · [`00725738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725684.md#insn-00725738)

~~~diff
- 007256f0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007256f0 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 007256f0 bytes 81ffff54
- 00725728 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00725728 ["CBRANCH", null, ["local:b21:8", "tmp:0:1"]]
- 00725728 bytes 480100b4
- 00725738 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00725738 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00725738 bytes 4bffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c141adc58af7447392f225ad074225e"></a>

### [`00725878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md) → [`00727988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00727/00727988.md) FUN_00727988

採用 · 移動量 `+0x2110` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`0071c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c2ec.md)
- 新版 呼出元 1件 [`0075fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075f/0075fc58.md) · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`0071e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071e490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.36% / 新版 75.36%

CFGの説明率　旧版 34.54% / 新版 34.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `call_target` 1件, `store_condition` 3件, `store_value` 1件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 35件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007258a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007258c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00725908"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007258a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x168]",
        null,
        null
      ]
    ],
    [
      "unmatched:007258c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "unmatched:00725908",
      "WRITE",
      [
        "storage",
        "Stack[-0x170]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007279b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x168]",
        null,
        null
      ]
    ],
    [
      "007279d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "00727a18",
      "WRITE",
      [
        "storage",
        "Stack[-0x170]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007258a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md#insn-007258a8) · [`007258c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md#insn-007258c0) · [`00725908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md#insn-00725908)

~~~diff
- 007258a8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 007258a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007258a8 bytes e80f00f9
- 007258c0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007258c0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe0:8"]]
- 007258c0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007258c0 bytes a8031ef8
- 00725908 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00725908 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 00725908 bytes f40b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66e07f929b859f1321294bbfb49d0e65"></a>

### [`007262c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md) → [`007283d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007283d8.md) FUN_007283d8

採用 · 移動量 `+0x2110` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00725878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md) [`00a35a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a14.md) · 呼出先 6件 [`00726408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726408.md) [`007264a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264a0.md) [`00726518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00727988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00727/00727988.md) [`00a38bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38bc0.md) · 呼出先 6件 [`00728518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728518.md) [`007285b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007285b0.md) [`00728628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728628.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 60.53% / 新版 60.53%

CFGの説明率　旧版 32.00% / 新版 27.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 5件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007262cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007262cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007262d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007262cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:007262d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007262d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007283dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "007283e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007283e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007262cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md#insn-007262cc) · [`007262d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md#insn-007262d0) · [`007262d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md#insn-007262d4)

~~~diff
- 007262cc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007262cc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007262cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 007262cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007262cc bytes fd7b05a9
- 007262d0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 007262d0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 007262d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 007262d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007262d0 bytes f85f06a9
- 007262d4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 007262d4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007262d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 007262d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007262d4 bytes f65707a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-177caaf9b2675bb9b82d6d0aa40d3356"></a>

### [`007264b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264b4.md) → [`007285c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007285c4.md) FUN_007285c4

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0077c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c5d0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0077e824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077e824.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 84.00% / 新版 84.00%

CFGの説明率　旧版 19.05% / 新版 23.53%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007264e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007264ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007285f4"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007264e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0072861c"
      ]
    ],
    [
      "unmatched:007264ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00728608"
      ]
    ]
  ],
  "added": [
    [
      "007285f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0072861c"
      ]
    ],
    [
      "007285fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00728608"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007264e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264b4.md#insn-007264e4) · [`007264ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264b4.md#insn-007264ec) · [`00726514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264b4.md#insn-00726514)

~~~diff
- 007264e4 ["CBRANCH", null, ["local:b16:8", "register:101:1"]]
- 007264e4 bytes 40010054
- 007264ec ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 007264ec ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 007264ec bytes 600000b4
- 00726514 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00726514 ["RETURN", null, ["register:0:8"]]
- 00726514 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7baa7c31999f72ddde122bda3b55be31"></a>

### [`00726518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md) → [`00728628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728628.md) FUN_00728628

採用 · 移動量 `+0x2110` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007262c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007262c8.md) [`0077c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c5d0.md) · 呼出先 5件 [`00726674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`007283d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007283d8.md) [`0077e824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077e824.md) · 呼出先 5件 [`00728784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.52% / 新版 84.52%

CFGの説明率　旧版 35.71% / 新版 52.63%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726528"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726528"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726548"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00726528",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007265e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00728738"
      ]
    ]
  ],
  "added": [
    [
      "00728638",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007286f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00728738"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00726528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md#insn-00726528) · [`00726548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md#insn-00726548) · [`00726558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md#insn-00726558)

~~~diff
- 00726528 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00726528 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00726528 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00726528 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00726528 bytes f44f04a9
- 00726548 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00726548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00726548 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00726548 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00726548 bytes 010000ad
- 00726558 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00726558 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00726558 ["INT_ADD", "register:40a0:8", ["register:40a0:8", "const:58:8"]]
- 00726558 ["STORE", null, ["const:1b1:8", "register:40a0:8", "tmp:1:8"]]
- 00726558 bytes 9f8e05f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d64ae176f56facd87acaa6187edd239"></a>

### [`00726674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md) → [`00728784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md) FUN_00728784

採用 · 移動量 `+0x2110` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00726518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726518.md) [`0077c99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077c99c.md) [`00a3a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`00728628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728628.md) [`0077ebf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077ebf0.md) [`00a3d21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d21c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00728790",
      "incomplete_value": false,
      "site": "00728794",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00726680",
      "incomplete_value": false,
      "site": "00726684",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:fc7:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00728790",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00728790",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00726684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md#insn-00726684) · [`0072667c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md#insn-0072667c) · [`00726680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md#insn-00726680)
- 新版 [`00728794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md#insn-00728794) · [`0072878c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md#insn-0072878c) · [`00728790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728784.md#insn-00728790)

~~~diff
- 00726684 ["INT_ADD", "register:40f0:8", ["const:726684:8", "const:4:8"]]
- 00726684 ["CALL", null, ["callee:0043dd18:8"]]
+ 00728794 ["INT_ADD", "register:40f0:8", ["const:728794:8", "const:4:8"]]
+ 00728794 ["CALL", null, ["callee:0043dd18:8"]]
- 00726684 bytes 1955f497
+ 00728794 bytes 6155f497
- 0072667c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0072878c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0072667c bytes 80dcffb0
+ 0072878c bytes 80dcff90
- 00726680 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00726680 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00726680 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00726680 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00728790 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00728790 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00728790 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00728790 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00726680 bytes 001c3f91
+ 00728790 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd2d682ff0c470dd4787aa9c6dd0c2f0"></a>

### [`00726688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md) → [`00728798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728798.md) FUN_00728798

採用 · 移動量 `+0x2110` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00725878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00725/00725878.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00727988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00727/00727988.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md) [`00551734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 97.18% / 新版 97.18%

CFGの説明率　旧版 48.00% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007266ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007287bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00726784"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007266ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00726784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007288b0"
      ]
    ]
  ],
  "added": [
    [
      "007287bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00728894",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007288b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007266ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md#insn-007266ac) · [`00726738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md#insn-00726738) · [`00726784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726688.md#insn-00726784)
- 新版 [`00728848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728798.md#insn-00728848)

~~~diff
- 007266ac ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007266ac ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007266ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007266ac bytes a8831ff8
- 00726738 ["INT_ADD", "register:40f0:8", ["const:726738:8", "const:4:8"]]
- 00726738 ["CALL", null, ["callee:0043e144:8"]]
+ 00728848 ["INT_ADD", "register:40f0:8", ["const:728848:8", "const:4:8"]]
+ 00728848 ["CALL", null, ["callee:0043e144:8"]]
- 00726738 bytes f755f497
+ 00728848 bytes 3f56f497
- 00726784 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00726784 ["CBRANCH", null, ["local:b17:8", "tmp:0:1"]]
- 00726784 bytes e1000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7064484c777d5e8e1dfb536286deab33"></a>

### [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md) → [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md) FUN_007288b4

採用 · 移動量 `+0x2110` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 4件 [`00724c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00724/00724c04.md) [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084ad30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084ad30.md) · 呼出先 3件 [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md) [`007267f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00726d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00726/00726d14.md) [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084d478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084d/0084d478.md) · 呼出先 3件 [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md) [`00728904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007288dc",
      "incomplete_value": true,
      "site": "007288e0",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007288d8",
      "incomplete_value": true,
      "site": "007288e0",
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

- 旧版 [`007267d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md#insn-007267d0) · [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md#insn-007267a4) · [`007267c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md#insn-007267c4)
- 新版 [`007288e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md#insn-007288e0) · [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md#insn-007288b4) · [`007288d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md#insn-007288d4)

~~~diff
- 007267d0 ["INT_ADD", "register:40f0:8", ["const:7267d0:8", "const:4:8"]]
- 007267d0 ["CALL", null, ["local:b0:8"]]
+ 007288e0 ["INT_ADD", "register:40f0:8", ["const:7288e0:8", "const:4:8"]]
+ 007288e0 ["CALL", null, ["local:b0:8"]]
- 007267d0 bytes f5ffff97
+ 007288e0 bytes f5ffff97
- 007267a4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 007267a4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 007288b4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 007288b4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 007267a4 bytes 610200b4
+ 007288b4 bytes 610200b4
- 007267c4 ["INT_ADD", "register:40f0:8", ["const:7267c4:8", "const:4:8"]]
- 007267c4 ["CALL", null, ["local:b0:8"]]
+ 007288d4 ["INT_ADD", "register:40f0:8", ["const:7288d4:8", "const:4:8"]]
+ 007288d4 ["CALL", null, ["local:b0:8"]]
- 007267c4 bytes f8ffff97
+ 007288d4 bytes f8ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8308dac4c286145094ec247466b4af3d"></a>

### [`007267f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md) → [`00728904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md) FUN_00728904

採用 · 移動量 `+0x2110` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 2件 [`007267a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267a4.md) [`007267f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md) · 呼出先 2件 [`007267f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`007288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/007288b4.md) [`00728904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md) · 呼出先 2件 [`00728904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007267f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md#insn-007267f4) · [`00726810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md#insn-00726810) · [`0072681c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007267f4.md#insn-0072681c)
- 新版 [`00728904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md#insn-00728904) · [`00728920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md#insn-00728920) · [`0072892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728904.md#insn-0072892c)

~~~diff
- 007267f4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 007267f4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00728904 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00728904 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 007267f4 bytes 610200b4
+ 00728904 bytes 610200b4
- 00726810 ["INT_ADD", "register:40f0:8", ["const:726810:8", "const:4:8"]]
- 00726810 ["CALL", null, ["local:b0:8"]]
+ 00728920 ["INT_ADD", "register:40f0:8", ["const:728920:8", "const:4:8"]]
+ 00728920 ["CALL", null, ["local:b0:8"]]
- 00726810 bytes f9ffff97
+ 00728920 bytes f9ffff97
- 0072681c ["INT_ADD", "register:40f0:8", ["const:72681c:8", "const:4:8"]]
- 0072681c ["CALL", null, ["local:b0:8"]]
+ 0072892c ["INT_ADD", "register:40f0:8", ["const:72892c:8", "const:4:8"]]
+ 0072892c ["CALL", null, ["local:b0:8"]]
- 0072681c bytes f6ffff97
+ 0072892c bytes f6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a6e5286e3e593f78e57e98150912d7d"></a>

### [`00726844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726844.md) → [`00728954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728954.md) _INIT_121

採用 · 移動量 `+0x2110` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 77.40% / 新版 77.40%

CFGの説明率　旧版 45.00% / 新版 45.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726874"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00726888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072688c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00726874",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00726880",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00726888",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00728984",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00728990",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00728998",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00726874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726844.md#insn-00726874) · [`00726888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726844.md#insn-00726888) · [`0072688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726844.md#insn-0072688c)

~~~diff
- 00726874 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00726874 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00726874 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00726874 bytes a9831ff8
- 00726888 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00726888 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00726888 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00726888 bytes ea130278
- 0072688c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0072688c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0072688c bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd855a8591e1dffabcec636da7e4538d"></a>

### [`00727574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727574.md) → [`007296a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/007296a0.md) FUN_007296a0

採用 · 移動量 `+0x212c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00550d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00552f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f6c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 42.44% / 新版 42.44%

CFGの説明率　旧版 17.27% / 新版 17.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 25件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 41件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072760c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00727614"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072761c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007296f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007275d8"
      ]
    ],
    [
      "007296f4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007275fc"
      ]
    ],
    [
      "unmatched:007275d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007275fc"
      ]
    ]
  ],
  "added": [
    [
      "007296f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00729704"
      ]
    ],
    [
      "007296f4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00729728"
      ]
    ],
    [
      "00729700",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00729728"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0072760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727574.md#insn-0072760c) · [`00727614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727574.md#insn-00727614) · [`0072761c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727574.md#insn-0072761c)

~~~diff
- 0072760c ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:38:8"]]
- 0072760c ["COPY", "tmp:1:8", ["const:0:8"]]
- 0072760c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 0072760c bytes 1f1c00f9
- 00727614 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00727614 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00727614 ["INT_ADD", "register:4040:8", ["register:4040:8", "const:30:8"]]
- 00727614 ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 00727614 bytes 1f0d03f8
- 0072761c ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:28:8"]]
- 0072761c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0072761c bytes 081400f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-751246400df3bc929c7f5a8dae592a75"></a>

### [`007279c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md) → [`00729aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729aec.md) FUN_00729aec

採用 · 移動量 `+0x212c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00726bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726bd4.md) [`007279c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 3件 [`007279c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md) [`00727a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00728ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00728/00728ce4.md) [`00729aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729aec.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 3件 [`00729aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729aec.md) [`00729b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 50.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007279c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007279c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007279c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007279c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007279c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00729af0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00729af4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007279c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md#insn-007279c4) · [`007279c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md#insn-007279c8) · [`007279e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md#insn-007279e0)
- 新版 [`00729b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729aec.md#insn-00729b0c)

~~~diff
- 007279c4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007279c4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007279c4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 007279c4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007279c4 bytes fd7bbea9
- 007279c8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007279c8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007279c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 007279c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007279c8 bytes f44f01a9
- 007279e0 ["INT_ADD", "register:40f0:8", ["const:7279e0:8", "const:4:8"]]
- 007279e0 ["CALL", null, ["local:b0:8"]]
+ 00729b0c ["INT_ADD", "register:40f0:8", ["const:729b0c:8", "const:4:8"]]
+ 00729b0c ["CALL", null, ["local:b0:8"]]
- 007279e0 bytes f8ffff97
+ 00729b0c bytes f8ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2aa25e57c232441ebad8e349a88da936"></a>

### [`00727a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md) → [`00729b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md) FUN_00729b3c

採用 · 移動量 `+0x212c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007279c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279c0.md) [`00727a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md) · 呼出先 2件 [`00727a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00729aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729aec.md) [`00729b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md) · 呼出先 2件 [`00729b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 50.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00729b58",
      "incomplete_value": true,
      "site": "00729b5c",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": {
      "definition_site": "00727a2c",
      "incomplete_value": true,
      "site": "00727a30",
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
    "ordinal": 0,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00727a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md#insn-00727a30) · [`00727a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md#insn-00727a10) · [`00727a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a10.md#insn-00727a2c)
- 新版 [`00729b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md#insn-00729b5c) · [`00729b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b3c.md#insn-00729b3c)

~~~diff
- 00727a30 ["INT_ADD", "register:40f0:8", ["const:727a30:8", "const:4:8"]]
- 00727a30 ["CALL", null, ["local:b0:8"]]
+ 00729b5c ["INT_ADD", "register:40f0:8", ["const:729b5c:8", "const:4:8"]]
+ 00729b5c ["CALL", null, ["local:b0:8"]]
- 00727a30 bytes f8ffff97
+ 00729b5c bytes f8ffff97
- 00727a10 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00727a10 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00729b3c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00729b3c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00727a10 bytes 010200b4
+ 00729b3c bytes 010200b4
- 00727a2c ["COPY", "register:4008:8", ["register:4040:8"]]
- 00727a2c bytes e10308aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ab34161df35952ad44a555f25cd13b0"></a>

### [`00727a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a54.md) → [`00729b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729b80.md) _INIT_122

採用 · 移動量 `+0x212c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 74.01% / 新版 74.01%

CFGの説明率　旧版 73.68% / 新版 90.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00727a84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00727aac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00727ad0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00727a84",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00727a90",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00727aac",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00729bb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00729bbc",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00729bd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00727a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a54.md#insn-00727a84) · [`00727aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a54.md#insn-00727aac) · [`00727ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727a54.md#insn-00727ad0)

~~~diff
- 00727a84 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00727a84 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00727a84 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00727a84 bytes a9831ff8
- 00727aac ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00727aac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00727aac bytes e013813c
- 00727ad0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00727ad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00727ad0 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3fb226746bc13222d18bf10a5943c11"></a>

### [`00728514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728514.md) → [`0072a640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072a640.md) FUN_0072a640

採用 · 移動量 `+0x212c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 17件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 17件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 57.32% / 新版 57.32%

CFGの説明率　旧版 33.96% / 新版 33.03%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `store_destination` 2件, `store_value` 2件, `unresolved_branch_alignment` 22件, `unresolved_call_alignment` 6件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 19件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0072855c"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0072a6c8",
      "incomplete_value": false,
      "site": "0072a6c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:cac000:8"
          ],
          [
            "leaf",
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0072859c",
      "incomplete_value": false,
      "site": "0072859c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0072a6d0",
      "incomplete_value": false,
      "site": "0072a6d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:cac000:8"
          ],
          [
            "leaf",
            "const:d94:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007285a4",
      "incomplete_value": false,
      "site": "007285a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:54:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0072855c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0072855c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00728564",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0072a6bc"
      ]
    ]
  ],
  "added": [
    [
      "0072a688",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "0072a688",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "0072a690",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0072a6bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0072855c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728514.md#insn-0072855c) · [`0072859c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728514.md#insn-0072859c) · [`007285a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728514.md#insn-007285a4)
- 新版 [`0072a6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072a640.md#insn-0072a6c8) · [`0072a6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072a640.md#insn-0072a6d0)

~~~diff
- 0072855c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 0072855c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0072855c bytes e91f00f9
- 0072859c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:50:8"]]
- 0072859c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 0072a6c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 0072a6c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0072859c bytes 095100b9
+ 0072a6c8 bytes 09910db9
- 007285a4 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:54:8"]]
- 007285a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 0072a6d0 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:d94:8"]]
+ 0072a6d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 007285a4 bytes 495500b9
+ 0072a6d0 bytes 49950db9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb6a03de256e13c2f24b40999daf0266"></a>

### [`00728ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728ab8.md) → [`0072abe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072abe4.md) FUN_0072abe4

採用 · 移動量 `+0x212c` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 2件 [`0062b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062b1e8.md) [`0075bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075b/0075bdd8.md) · 呼出先 0件 
- 新版 呼出元 2件 [`0062d230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062d/0062d230.md) [`0075dec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075d/0075dec0.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`


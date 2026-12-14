# v16.0.4 → v16.1.0 · 最優先の変更候補 (39)

[一覧の目次](README.md)

<a id="compare-f5c9a4e0e3cde348c25e05b77542d51d"></a>

### [`007f879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f879c.md) → [`007fae10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fa/007fae10.md) FUN_007fae10

採用 · 移動量 `+0x2674` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`007f8a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a80.md) [`007f8a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a84.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`007fb0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0f4.md) [`007fb0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0f8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.13% / 新版 81.13%

CFGの説明率　旧版 56.25% / 新版 64.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007f8824"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007f8830"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007f8834"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fae48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:007f8820",
      "READ",
      [
        "storage",
        "002acb93",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007f8824",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007fae48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "007fae94",
      "READ",
      [
        "storage",
        "002ad813",
        null,
        "string"
      ]
    ],
    [
      "007fae98",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007f87d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f879c.md#insn-007f87d4) · [`007f8824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f879c.md#insn-007f8824) · [`007f8830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f879c.md#insn-007f8830)
- 新版 [`007fae48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fa/007fae10.md#insn-007fae48)

~~~diff
- 007f87d4 ["INT_ADD", "register:40f0:8", ["const:7f87d4:8", "const:4:8"]]
- 007f87d4 ["CALL", null, ["ram:47b064:8"]]
+ 007fae48 ["INT_ADD", "register:40f0:8", ["const:7fae48:8", "const:4:8"]]
+ 007fae48 ["CALL", null, ["ram:47d294:8"]]
- 007f87d4 bytes 240af297
+ 007fae48 bytes 1309f297
- 007f8824 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 007f8824 ["COPY", "tmp:1:8", ["register:8:8"]]
- 007f8824 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 007f8824 bytes e8030039
- 007f8830 ["COPY", "tmp:0:4", ["const:0:4"]]
- 007f8830 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 007f8830 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f:8"]]
- 007f8830 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 007f8830 bytes ff3f0039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6589fc5166390b8386e660e5e041a3fa"></a>

### [`007f8a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a6c.md) → [`007fb0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0e0.md) FUN_007fb0e0

採用 · 移動量 `+0x2674` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fb0ec",
      "incomplete_value": false,
      "site": "007fb0ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c80000:8"
          ],
          [
            "leaf",
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8a78",
      "incomplete_value": false,
      "site": "007f8a78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:4d0:8"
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
      "007fb0ec",
      "DATA",
      [
        "storage",
        "00c7d4d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fb0ec",
      "DATA",
      [
        "storage",
        "00c80e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007f8a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a6c.md#insn-007f8a70) · [`007f8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a6c.md#insn-007f8a74)
- 新版 [`007fb0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0e0.md#insn-007fb0e4) · [`007fb0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0e0.md#insn-007fb0e8)

~~~diff
- 007f8a70 ["COPY", "register:4048:8", ["const:c7d000:8"]]
+ 007fb0e4 ["COPY", "register:4048:8", ["const:c80000:8"]]
- 007f8a70 bytes 292400b0
+ 007fb0e4 bytes 292400b0
- 007f8a74 ["COPY", "tmp:0:8", ["const:4d0:8"]]
- 007f8a74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 007f8a74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 007f8a74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007fb0e8 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 007fb0e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007fb0e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007fb0e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 007f8a74 bytes 29411391
+ 007fb0e8 bytes 29c13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3da039d6827d5d05ee3dc1c6b2058e7"></a>

### [`007f8a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a88.md) → [`007fb0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb0fc.md) FUN_007fb0fc

採用 · 移動量 `+0x2674` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 17件 [`0046cdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdf4.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`007f8de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de0.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0046f024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f024.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`007fb454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb454.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 81.08% / 新版 85.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 10件, `store_value` 3件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb19c",
      "incomplete_value": false,
      "site": "007fb19c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c80000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8b28",
      "incomplete_value": false,
      "site": "007f8b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:540:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb1cc",
      "incomplete_value": false,
      "site": "007fb1cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8b58",
      "incomplete_value": false,
      "site": "007f8b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:6c0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb1ec",
      "incomplete_value": false,
      "site": "007fb1ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8b78",
      "incomplete_value": false,
      "site": "007f8b78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:740:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007f8ab0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fb16c"
      ]
    ],
    [
      "unmatched:007f8ac0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:007f8adc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fb390"
      ]
    ]
  ],
  "added": [
    [
      "007fb124",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fb16c"
      ]
    ],
    [
      "007fb134",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "007fb150",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fb390"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007f8ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a88.md#insn-007f8ab0) · [`007f8ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a88.md#insn-007f8ac0) · [`007f8adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a88.md#insn-007f8adc)

~~~diff
- 007f8ab0 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 007f8ab0 bytes 40020054
- 007f8ac0 ["INT_ADD", "register:40f0:8", ["const:7f8ac0:8", "const:4:8"]]
- 007f8ac0 ["CALL", null, ["ram:47b064:8"]]
- 007f8ac0 bytes 6909f297
- 007f8adc ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007f8adc ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 007f8adc bytes 01120054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a2e1a66e5863991619af0c4e9a96d3b"></a>

### [`007f8d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8d98.md) → [`007fb40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb40c.md) FUN_007fb40c

採用 · 移動量 `+0x2674` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fb430",
      "incomplete_value": false,
      "site": "007fb430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c80000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8dbc",
      "incomplete_value": false,
      "site": "007f8dbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:540:8"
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
      "007fb430",
      "DATA",
      [
        "storage",
        "00c7d540",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fb430",
      "DATA",
      [
        "storage",
        "00c80ee0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007f8dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8d98.md#insn-007f8dac) · [`007f8db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8d98.md#insn-007f8db4) · [`007f8db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8d98.md#insn-007f8db8)
- 新版 [`007fb420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb40c.md#insn-007fb420) · [`007fb428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb40c.md#insn-007fb428) · [`007fb42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb40c.md#insn-007fb42c)

~~~diff
- 007f8dac ["INT_ADD", "register:40f0:8", ["const:7f8dac:8", "const:4:8"]]
- 007f8dac ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fb420 ["INT_ADD", "register:40f0:8", ["const:7fb420:8", "const:4:8"]]
+ 007fb420 ["CALL", null, ["callee:00c5cae0:8"]]
- 007f8dac bytes 05811194
+ 007fb420 bytes b0851194
- 007f8db4 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fb428 ["COPY", "register:4040:8", ["const:c80000:8"]]
- 007f8db4 bytes 282400b0
+ 007fb428 bytes 282400b0
- 007f8db8 ["COPY", "tmp:0:8", ["const:540:8"]]
- 007f8db8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007f8db8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007f8db8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fb42c ["COPY", "tmp:0:8", ["const:ee0:8"]]
+ 007fb42c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fb42c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fb42c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007f8db8 bytes 08011591
+ 007fb42c bytes 08813b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37b49e4817ac1278aea223518e3b0de6"></a>

### [`007f8de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de8.md) → [`007fb45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb45c.md) FUN_007fb45c

採用 · 移動量 `+0x2674` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`007f9088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f9/007f9088.md) [`007f908c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f9/007f908c.md) [`007f9144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f9/007f9144.md) [`007f9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f9/007f9148.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`007fb6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb6fc.md) [`007fb700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb700.md) [`007fb7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb7b8.md) [`007fb7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb7bc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.64% / 新版 87.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb4b0",
      "incomplete_value": true,
      "site": "007fb4b0",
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
                "leaf",
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:137:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8e3c",
      "incomplete_value": true,
      "site": "007f8e3c",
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
                "leaf",
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:44a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb4b4",
      "incomplete_value": true,
      "site": "007fb4b4",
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
              "INT_ADD",
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8e40",
      "incomplete_value": true,
      "site": "007f8e40",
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
              "INT_ADD",
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fb4d0",
      "incomplete_value": false,
      "site": "007fb4d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c80000:8"
          ],
          [
            "leaf",
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007f8e5c",
      "incomplete_value": false,
      "site": "007f8e5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fb49c",
      "READ",
      [
        "storage",
        "002c044a",
        null,
        "string"
      ]
    ],
    [
      "007fb4a4",
      "READ",
      [
        "storage",
        "002c0450",
        null,
        "string"
      ]
    ],
    [
      "007fb4d0",
      "DATA",
      [
        "storage",
        "00c7d5b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fb49c",
      "READ",
      [
        "storage",
        "002c1137",
        null,
        "string"
      ]
    ],
    [
      "007fb4a4",
      "READ",
      [
        "storage",
        "002c113d",
        null,
        "string"
      ]
    ],
    [
      "007fb4d0",
      "DATA",
      [
        "storage",
        "00c80f50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007f8e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de8.md#insn-007f8e80) · [`007f8e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de8.md#insn-007f8e18) · [`007f8e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de8.md#insn-007f8e20)
- 新版 [`007fb4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb45c.md#insn-007fb4f4) · [`007fb48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb45c.md#insn-007fb48c) · [`007fb494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fb/007fb45c.md#insn-007fb494)

~~~diff
- 007f8e80 ["INT_ADD", "register:40f0:8", ["const:7f8e80:8", "const:4:8"]]
- 007f8e80 ["CALL", null, ["callee:008be3b4:8"]]
+ 007fb4f4 ["INT_ADD", "register:40f0:8", ["const:7fb4f4:8", "const:4:8"]]
+ 007fb4f4 ["CALL", null, ["callee:008be3b4:8"]]
- 007f8e80 bytes 550b0394
+ 007fb4f4 bytes b00b0394
- 007f8e18 ["INT_ADD", "register:40f0:8", ["const:7f8e18:8", "const:4:8"]]
- 007f8e18 ["CALL", null, ["callee:00854db4:8"]]
+ 007fb48c ["INT_ADD", "register:40f0:8", ["const:7fb48c:8", "const:4:8"]]
+ 007fb48c ["CALL", null, ["callee:00854db4:8"]]
- 007f8e18 bytes 0f660194
+ 007fb48c bytes 4a660194
- 007f8e20 ["COPY", "register:4048:8", ["const:2c0000:8"]]
+ 007fb494 ["COPY", "register:4048:8", ["const:2c1000:8"]]
- 007f8e20 bytes 49d6ff90
+ 007fb494 bytes 29d6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-577310aabd9fb41962002d3459aae124"></a>

### [`007fa290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa290.md) → [`007fc910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc910.md) FUN_007fc910

採用 · 移動量 `+0x2680` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`009e7ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7ee4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "site": "007fc950",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fa2d0",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "007fc950",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fc950",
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

- 旧版 [`007fa2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa290.md#insn-007fa2d0) · [`007fa2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa290.md#insn-007fa2c4) · [`007fa2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa290.md#insn-007fa2cc)
- 新版 [`007fc950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc910.md#insn-007fc950) · [`007fc944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc910.md#insn-007fc944) · [`007fc94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc910.md#insn-007fc94c)

~~~diff
- 007fa2d0 ["INT_ADD", "register:40f0:8", ["const:7fa2d0:8", "const:4:8"]]
- 007fa2d0 ["CALL", null, ["ram:47b064:8"]]
+ 007fc950 ["INT_ADD", "register:40f0:8", ["const:7fc950:8", "const:4:8"]]
+ 007fc950 ["CALL", null, ["ram:47d294:8"]]
- 007fa2d0 bytes 6503f297
+ 007fc950 bytes 5102f297
- 007fa2c4 ["INT_ADD", "register:40f0:8", ["const:7fa2c4:8", "const:4:8"]]
- 007fa2c4 ["CALL", null, ["callee:009e7ee4:8"]]
+ 007fc944 ["INT_ADD", "register:40f0:8", ["const:7fc944:8", "const:4:8"]]
+ 007fc944 ["CALL", null, ["callee:009e7ee4:8"]]
- 007fa2c4 bytes c9aa0794
+ 007fc944 bytes 68ad0794
- 007fa2cc ["INT_ADD", "register:40f0:8", ["const:7fa2cc:8", "const:4:8"]]
- 007fa2cc ["CALL", null, ["callee:00a1ebb4:8"]]
+ 007fc94c ["INT_ADD", "register:40f0:8", ["const:7fc94c:8", "const:4:8"]]
+ 007fc94c ["CALL", null, ["callee:00a1ebb4:8"]]
- 007fa2cc bytes d0850894
+ 007fc94c bytes 9a880894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea2a4199871f635327a4cf525cfe1109"></a>

### [`007fa320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa320.md) → [`007fc9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9a0.md) FUN_007fc9a0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fc9c0",
      "incomplete_value": false,
      "site": "007fc9c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa340",
      "incomplete_value": false,
      "site": "007fa344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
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
      "007fc9c4",
      "DATA",
      [
        "storage",
        "00c7dce0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fc9c4",
      "DATA",
      [
        "storage",
        "00c81680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa320.md#insn-007fa334) · [`007fa33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa320.md#insn-007fa33c) · [`007fa340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa320.md#insn-007fa340)
- 新版 [`007fc9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9a0.md#insn-007fc9b4) · [`007fc9bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9a0.md#insn-007fc9bc) · [`007fc9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9a0.md#insn-007fc9c0)

~~~diff
- 007fa334 ["INT_ADD", "register:40f0:8", ["const:7fa334:8", "const:4:8"]]
- 007fa334 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fc9b4 ["INT_ADD", "register:40f0:8", ["const:7fc9b4:8", "const:4:8"]]
+ 007fc9b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fa334 bytes a37b1194
+ 007fc9b4 bytes 4b801194
- 007fa33c ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fc9bc ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fa33c bytes 082400f0
+ 007fc9bc bytes 282400b0
- 007fa340 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 007fa340 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fa340 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fa340 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fc9c0 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 007fc9c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fc9c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fc9c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fa340 bytes 08813391
+ 007fc9c0 bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a06af8f9cfdb37002f796777a9dc636"></a>

### [`007fa378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md) → [`007fc9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9f8.md) FUN_007fc9f8

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`00666c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666c0c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bcddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcddc.md) [`008bcde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcde4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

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
      "site": "007fcb68",
      "value": [
        "leaf",
        "ram:666c0c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fa4e8",
      "value": [
        "leaf",
        "ram:664bc0:8"
      ]
    },
    "ordinal": 12,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fcb68",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00664bc0"
      ]
    ]
  ],
  "added": [
    [
      "007fcb68",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00666c0c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa4e8) · [`007fa3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa3ac) · [`007fa3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa378.md#insn-007fa3bc)
- 新版 [`007fcb68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9f8.md#insn-007fcb68) · [`007fca2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9f8.md#insn-007fca2c) · [`007fca3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fc9f8.md#insn-007fca3c)

~~~diff
- 007fa4e8 ["INT_ADD", "register:40f0:8", ["const:7fa4e8:8", "const:4:8"]]
- 007fa4e8 ["CALL", null, ["ram:664bc0:8"]]
+ 007fcb68 ["INT_ADD", "register:40f0:8", ["const:7fcb68:8", "const:4:8"]]
+ 007fcb68 ["CALL", null, ["ram:666c0c:8"]]
- 007fa4e8 bytes b6a9f997
+ 007fcb68 bytes 29a8f997
- 007fa3ac ["INT_ADD", "register:40f0:8", ["const:7fa3ac:8", "const:4:8"]]
- 007fa3ac ["CALL", null, ["callee:008bcddc:8"]]
+ 007fca2c ["INT_ADD", "register:40f0:8", ["const:7fca2c:8", "const:4:8"]]
+ 007fca2c ["CALL", null, ["callee:008bcddc:8"]]
- 007fa3ac bytes 94000394
+ 007fca2c bytes ec000394
- 007fa3bc ["INT_ADD", "register:40f0:8", ["const:7fa3bc:8", "const:4:8"]]
- 007fa3bc ["CALL", null, ["callee:008bcddc:8"]]
+ 007fca3c ["INT_ADD", "register:40f0:8", ["const:7fca3c:8", "const:4:8"]]
+ 007fca3c ["CALL", null, ["callee:008bcddc:8"]]
- 007fa3bc bytes 90000394
+ 007fca3c bytes e8000394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17a9b00b31fadad177fdb3db4afe5a59"></a>

### [`007fa5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5a4.md) → [`007fcc24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc24.md) FUN_007fcc24

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fcc48",
      "incomplete_value": false,
      "site": "007fcc48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:700:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa5c8",
      "incomplete_value": false,
      "site": "007fa5c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "007fcc48",
      "DATA",
      [
        "storage",
        "00c7dd60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fcc48",
      "DATA",
      [
        "storage",
        "00c81700",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5a4.md#insn-007fa5b8) · [`007fa5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5a4.md#insn-007fa5c0) · [`007fa5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5a4.md#insn-007fa5c4)
- 新版 [`007fcc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc24.md#insn-007fcc38) · [`007fcc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc24.md#insn-007fcc40) · [`007fcc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc24.md#insn-007fcc44)

~~~diff
- 007fa5b8 ["INT_ADD", "register:40f0:8", ["const:7fa5b8:8", "const:4:8"]]
- 007fa5b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fcc38 ["INT_ADD", "register:40f0:8", ["const:7fcc38:8", "const:4:8"]]
+ 007fcc38 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fa5b8 bytes 027b1194
+ 007fcc38 bytes aa7f1194
- 007fa5c0 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fcc40 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fa5c0 bytes 082400f0
+ 007fcc40 bytes 282400b0
- 007fa5c4 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 007fa5c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fa5c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fa5c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fcc44 ["COPY", "tmp:0:8", ["const:700:8"]]
+ 007fcc44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fcc44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fcc44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fa5c4 bytes 08813591
+ 007fcc44 bytes 08011c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0dabe6e0af90ee6b4dd84053ce98b68"></a>

### [`007fa5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5f4.md) → [`007fcc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc74.md) FUN_007fcc74

採用 · 移動量 `+0x2680` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`009e7ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7ee4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "site": "007fccb4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fa634",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "007fccb4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fccb4",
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

- 旧版 [`007fa634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5f4.md#insn-007fa634) · [`007fa628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5f4.md#insn-007fa628) · [`007fa630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5f4.md#insn-007fa630)
- 新版 [`007fccb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc74.md#insn-007fccb4) · [`007fcca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc74.md#insn-007fcca8) · [`007fccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcc74.md#insn-007fccb0)

~~~diff
- 007fa634 ["INT_ADD", "register:40f0:8", ["const:7fa634:8", "const:4:8"]]
- 007fa634 ["CALL", null, ["ram:47b064:8"]]
+ 007fccb4 ["INT_ADD", "register:40f0:8", ["const:7fccb4:8", "const:4:8"]]
+ 007fccb4 ["CALL", null, ["ram:47d294:8"]]
- 007fa634 bytes 8c02f297
+ 007fccb4 bytes 7801f297
- 007fa628 ["INT_ADD", "register:40f0:8", ["const:7fa628:8", "const:4:8"]]
- 007fa628 ["CALL", null, ["callee:009e7ee4:8"]]
+ 007fcca8 ["INT_ADD", "register:40f0:8", ["const:7fcca8:8", "const:4:8"]]
+ 007fcca8 ["CALL", null, ["callee:009e7ee4:8"]]
- 007fa628 bytes f0a90794
+ 007fcca8 bytes 8fac0794
- 007fa630 ["INT_ADD", "register:40f0:8", ["const:7fa630:8", "const:4:8"]]
- 007fa630 ["CALL", null, ["callee:00a1ebb4:8"]]
+ 007fccb0 ["INT_ADD", "register:40f0:8", ["const:7fccb0:8", "const:4:8"]]
+ 007fccb0 ["CALL", null, ["callee:00a1ebb4:8"]]
- 007fa630 bytes f7840894
+ 007fccb0 bytes c1870894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9e2d4bf7f37fdf3e266a551cc9d4d83"></a>

### [`007fa684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa684.md) → [`007fcd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd04.md) FUN_007fcd04

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fcd24",
      "incomplete_value": false,
      "site": "007fcd28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:780:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa6a4",
      "incomplete_value": false,
      "site": "007fa6a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:de0:8"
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
      "007fcd28",
      "DATA",
      [
        "storage",
        "00c7dde0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fcd28",
      "DATA",
      [
        "storage",
        "00c81780",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa684.md#insn-007fa698) · [`007fa6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa684.md#insn-007fa6a0) · [`007fa6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa684.md#insn-007fa6a4)
- 新版 [`007fcd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd04.md#insn-007fcd18) · [`007fcd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd04.md#insn-007fcd20) · [`007fcd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcd04.md#insn-007fcd24)

~~~diff
- 007fa698 ["INT_ADD", "register:40f0:8", ["const:7fa698:8", "const:4:8"]]
- 007fa698 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fcd18 ["INT_ADD", "register:40f0:8", ["const:7fcd18:8", "const:4:8"]]
+ 007fcd18 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fa698 bytes ca7a1194
+ 007fcd18 bytes 727f1194
- 007fa6a0 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fcd20 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fa6a0 bytes 082400f0
+ 007fcd20 bytes 282400b0
- 007fa6a4 ["COPY", "tmp:0:8", ["const:de0:8"]]
- 007fa6a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fa6a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fa6a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fcd24 ["COPY", "tmp:0:8", ["const:780:8"]]
+ 007fcd24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fcd24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fcd24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fa6a4 bytes 08813791
+ 007fcd24 bytes 08011e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94dddaa2b9ec6a009b0c162a95d7855e"></a>

### [`007fa770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa770.md) → [`007fcdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcdf0.md) FUN_007fcdf0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fce04",
      "incomplete_value": false,
      "site": "007fce08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa784",
      "incomplete_value": false,
      "site": "007fa788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:e60:8"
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
      "007fce08",
      "DATA",
      [
        "storage",
        "00c7de60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fce08",
      "DATA",
      [
        "storage",
        "00c81800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa770.md#insn-007fa780) · [`007fa784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa770.md#insn-007fa784) · [`007fa798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa770.md#insn-007fa798)
- 新版 [`007fce00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcdf0.md#insn-007fce00) · [`007fce04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcdf0.md#insn-007fce04) · [`007fce18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcdf0.md#insn-007fce18)

~~~diff
- 007fa780 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fce00 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fa780 bytes 082400f0
+ 007fce00 bytes 282400b0
- 007fa784 ["COPY", "tmp:0:8", ["const:e60:8"]]
- 007fa784 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fa784 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fa784 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fce04 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 007fce04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fce04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fce04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fa784 bytes 08813991
+ 007fce04 bytes 08012091
- 007fa798 ["INT_ADD", "register:40f0:8", ["const:7fa798:8", "const:4:8"]]
- 007fa798 ["CALL", null, ["callee:00c58950:8"]]
+ 007fce18 ["INT_ADD", "register:40f0:8", ["const:7fce18:8", "const:4:8"]]
+ 007fce18 ["CALL", null, ["callee:00c58950:8"]]
- 007fa798 bytes 226a1194
+ 007fce18 bytes ce6e1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2112f499f4d4044395029ee89cd24cf"></a>

### [`007fa7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa7cc.md) → [`007fce4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fce4c.md) FUN_007fce4c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fce64",
      "incomplete_value": false,
      "site": "007fce68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa7e4",
      "incomplete_value": false,
      "site": "007fa7e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:e60:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fce68",
      "DATA",
      [
        "storage",
        "00c7de60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fce68",
      "DATA",
      [
        "storage",
        "00c81800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa7cc.md#insn-007fa7e0) · [`007fa7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa7cc.md#insn-007fa7e4) · [`007fa7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa7cc.md#insn-007fa7f8)
- 新版 [`007fce60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fce4c.md#insn-007fce60) · [`007fce64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fce4c.md#insn-007fce64) · [`007fce78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fce4c.md#insn-007fce78)

~~~diff
- 007fa7e0 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fce60 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fa7e0 bytes 082400f0
+ 007fce60 bytes 282400b0
- 007fa7e4 ["COPY", "tmp:0:8", ["const:e60:8"]]
- 007fa7e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fa7e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fa7e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fce64 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 007fce64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fce64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fce64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fa7e4 bytes 08813991
+ 007fce64 bytes 08012091
- 007fa7f8 ["INT_ADD", "register:40f0:8", ["const:7fa7f8:8", "const:4:8"]]
- 007fa7f8 ["CALL", null, ["callee:00c58950:8"]]
+ 007fce78 ["INT_ADD", "register:40f0:8", ["const:7fce78:8", "const:4:8"]]
+ 007fce78 ["CALL", null, ["callee:00c58950:8"]]
- 007fa7f8 bytes 0a6a1194
+ 007fce78 bytes b66e1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5510160a861c15a9296ae209e949d767"></a>

### [`007fa828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa828.md) → [`007fcea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcea8.md) FUN_007fcea8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fcecc",
      "incomplete_value": false,
      "site": "007fced0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa84c",
      "incomplete_value": false,
      "site": "007fa850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:e60:8"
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
      "007fced0",
      "DATA",
      [
        "storage",
        "00c7de60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fced0",
      "DATA",
      [
        "storage",
        "00c81800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa828.md#insn-007fa83c) · [`007fa848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa828.md#insn-007fa848) · [`007fa84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa828.md#insn-007fa84c)
- 新版 [`007fcebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcea8.md#insn-007fcebc) · [`007fcec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcea8.md#insn-007fcec8) · [`007fcecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcea8.md#insn-007fcecc)

~~~diff
- 007fa83c ["INT_ADD", "register:40f0:8", ["const:7fa83c:8", "const:4:8"]]
- 007fa83c ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fcebc ["INT_ADD", "register:40f0:8", ["const:7fcebc:8", "const:4:8"]]
+ 007fcebc ["CALL", null, ["callee:00c5cae0:8"]]
- 007fa83c bytes 617a1194
+ 007fcebc bytes 097f1194
- 007fa848 ["COPY", "register:4048:8", ["const:c7d000:8"]]
+ 007fcec8 ["COPY", "register:4048:8", ["const:c81000:8"]]
- 007fa848 bytes 092400f0
+ 007fcec8 bytes 292400b0
- 007fa84c ["COPY", "tmp:0:8", ["const:e60:8"]]
- 007fa84c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 007fa84c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 007fa84c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007fcecc ["COPY", "tmp:0:8", ["const:800:8"]]
+ 007fcecc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007fcecc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007fcecc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 007fa84c bytes 29813991
+ 007fcecc bytes 29012091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9999230923da433216070cde5b74452"></a>

### [`007fa880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa880.md) → [`007fcf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf00.md) FUN_007fcf00

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fcf08",
      "incomplete_value": false,
      "site": "007fcf0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fa888",
      "incomplete_value": false,
      "site": "007fa88c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:e60:8"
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
      "007fcf0c",
      "DATA",
      [
        "storage",
        "00c7de60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fcf0c",
      "DATA",
      [
        "storage",
        "00c81800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fa884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa880.md#insn-007fa884) · [`007fa888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa880.md#insn-007fa888) · [`007fa8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa880.md#insn-007fa8b0)
- 新版 [`007fcf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf00.md#insn-007fcf04) · [`007fcf08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf00.md#insn-007fcf08) · [`007fcf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcf00.md#insn-007fcf30)

~~~diff
- 007fa884 ["COPY", "register:4048:8", ["const:c7d000:8"]]
+ 007fcf04 ["COPY", "register:4048:8", ["const:c81000:8"]]
- 007fa884 bytes 092400f0
+ 007fcf04 bytes 292400b0
- 007fa888 ["COPY", "tmp:0:8", ["const:e60:8"]]
- 007fa888 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 007fa888 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 007fa888 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007fcf08 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 007fcf08 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007fcf08 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007fcf08 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 007fa888 bytes 29813991
+ 007fcf08 bytes 29012091
- 007fa8b0 ["INT_ADD", "register:40f0:8", ["const:7fa8b0:8", "const:4:8"]]
- 007fa8b0 ["CALL", null, ["callee:00c58920:8"]]
+ 007fcf30 ["INT_ADD", "register:40f0:8", ["const:7fcf30:8", "const:4:8"]]
+ 007fcf30 ["CALL", null, ["callee:00c58920:8"]]
- 007fa8b0 bytes d0691194
+ 007fcf30 bytes 7c6e1194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b33943c760ba99850a5efeaf3dd3963"></a>

### [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) → [`007fcfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md) FUN_007fcfdc

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007faccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md) [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md) [`009e0e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e04.md) [`009e3ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3ea8.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`007fd34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md) [`007fd600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md) [`009e3f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3f00.md) [`009e6fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e6/009e6fa4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.52% / 新版 99.52%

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
      "site": "007fd2c0",
      "value": [
        "leaf",
        "ram:9e6fa4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fac40",
      "value": [
        "leaf",
        "ram:9e3ea8:8"
      ]
    },
    "ordinal": 15,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fd2c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009e3ea8"
      ]
    ]
  ],
  "added": [
    [
      "007fd2c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009e6fa4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md#insn-007fac40) · [`007fa9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md#insn-007fa9a4) · [`007fa9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md#insn-007fa9bc)
- 新版 [`007fd2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md#insn-007fd2c0) · [`007fd024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md#insn-007fd024) · [`007fd03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md#insn-007fd03c)

~~~diff
- 007fac40 ["INT_ADD", "register:40f0:8", ["const:7fac40:8", "const:4:8"]]
- 007fac40 ["CALL", null, ["ram:9e3ea8:8"]]
+ 007fd2c0 ["INT_ADD", "register:40f0:8", ["const:7fd2c0:8", "const:4:8"]]
+ 007fd2c0 ["CALL", null, ["ram:9e6fa4:8"]]
- 007fac40 bytes 9aa40794
+ 007fd2c0 bytes 39a70794
- 007fa9a4 ["INT_ADD", "register:40f0:8", ["const:7fa9a4:8", "const:4:8"]]
- 007fa9a4 ["CALL", null, ["callee:009e7e80:8"]]
+ 007fd024 ["INT_ADD", "register:40f0:8", ["const:7fd024:8", "const:4:8"]]
+ 007fd024 ["CALL", null, ["callee:009e7e80:8"]]
- 007fa9a4 bytes f8a80794
+ 007fd024 bytes 97ab0794
- 007fa9bc ["INT_ADD", "register:40f0:8", ["const:7fa9bc:8", "const:4:8"]]
- 007fa9bc ["CALL", null, ["callee:009e73f8:8"]]
+ 007fd03c ["INT_ADD", "register:40f0:8", ["const:7fd03c:8", "const:4:8"]]
+ 007fd03c ["CALL", null, ["callee:009e73f8:8"]]
- 007fa9bc bytes 50a60794
+ 007fd03c bytes efa80794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e88f058926500207bbba678796cf1b79"></a>

### [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md) → [`007fd600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md) FUN_007fd600

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) [`007faccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md) [`009dff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md) [`009e25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e25e0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 4件 [`007fcfdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fc/007fcfdc.md) [`007fd34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd34c.md) [`009e3084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3084.md) [`009e56dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e56dc.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "007fd60c",
      "incomplete_value": false,
      "site": "007fd610",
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
      "definition_site": "007faf8c",
      "incomplete_value": false,
      "site": "007faf90",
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
      "007fd60c",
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
      "007fd60c",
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

- 旧版 [`007faf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md#insn-007faf90) · [`007faf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md#insn-007faf88) · [`007faf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md#insn-007faf8c)
- 新版 [`007fd610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md#insn-007fd610) · [`007fd608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md#insn-007fd608) · [`007fd60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd600.md#insn-007fd60c)

~~~diff
- 007faf90 ["INT_ADD", "register:40f0:8", ["const:7faf90:8", "const:4:8"]]
- 007faf90 ["CALL", null, ["callee:0043dd18:8"]]
+ 007fd610 ["INT_ADD", "register:40f0:8", ["const:7fd610:8", "const:4:8"]]
+ 007fd610 ["CALL", null, ["callee:0043dd18:8"]]
- 007faf90 bytes d602f197
+ 007fd610 bytes c201f197
- 007faf88 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 007fd608 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 007faf88 bytes e0d5ffb0
+ 007fd608 bytes c0d5fff0
- 007faf8c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 007faf8c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 007faf8c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 007faf8c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 007fd60c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 007fd60c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 007fd60c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 007fd60c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 007faf8c bytes 001c3f91
+ 007fd60c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4fbdba45d73016b0854b222783dcb48"></a>

### [`007fb10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb10c.md) → [`007fd78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd78c.md) FUN_007fd78c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fd7b0",
      "incomplete_value": false,
      "site": "007fd7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb130",
      "incomplete_value": false,
      "site": "007fb130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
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
      "007fd7b0",
      "DATA",
      [
        "storage",
        "00c7dee0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fd7b0",
      "DATA",
      [
        "storage",
        "00c81880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fb120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb10c.md#insn-007fb120) · [`007fb128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb10c.md#insn-007fb128) · [`007fb12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb10c.md#insn-007fb12c)
- 新版 [`007fd7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd78c.md#insn-007fd7a0) · [`007fd7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd78c.md#insn-007fd7a8) · [`007fd7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd78c.md#insn-007fd7ac)

~~~diff
- 007fb120 ["INT_ADD", "register:40f0:8", ["const:7fb120:8", "const:4:8"]]
- 007fb120 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fd7a0 ["INT_ADD", "register:40f0:8", ["const:7fd7a0:8", "const:4:8"]]
+ 007fd7a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fb120 bytes 28781194
+ 007fd7a0 bytes d07c1194
- 007fb128 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fd7a8 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fb128 bytes 082400d0
+ 007fd7a8 bytes 28240090
- 007fb12c ["COPY", "tmp:0:8", ["const:ee0:8"]]
- 007fb12c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fb12c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fb12c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fd7ac ["COPY", "tmp:0:8", ["const:880:8"]]
+ 007fd7ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fd7ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fd7ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fb12c bytes 08813b91
+ 007fd7ac bytes 08012291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57abba1a94b5fc7079982c14e9b0182a"></a>

### [`007fb15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb15c.md) → [`007fd7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd7dc.md) FUN_007fd7dc

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`009e7ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7ee4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 75.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "007fb18c",
      "incomplete_value": true,
      "site": "007fb190",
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
            "const:50:8"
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
    "new": null,
    "old": {
      "definition_site": "007fb184",
      "incomplete_value": false,
      "site": "007fb190",
      "value": [
        "leaf",
        "const:ffffffff:8"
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
      "definition_site": "007fb188",
      "incomplete_value": false,
      "site": "007fb190",
      "value": [
        "leaf",
        "const:ffffffff:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007fb19c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fd81c",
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

- 旧版 [`007fb190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb15c.md#insn-007fb190) · [`007fb19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb15c.md#insn-007fb19c)
- 新版 [`007fd810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd7dc.md#insn-007fd810) · [`007fd81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd7dc.md#insn-007fd81c)

~~~diff
- 007fb190 ["INT_ADD", "register:40f0:8", ["const:7fb190:8", "const:4:8"]]
- 007fb190 ["CALL", null, ["callee:009e7ee4:8"]]
+ 007fd810 ["INT_ADD", "register:40f0:8", ["const:7fd810:8", "const:4:8"]]
+ 007fd810 ["CALL", null, ["callee:009e7ee4:8"]]
- 007fb190 bytes 16a70794
+ 007fd810 bytes b5a90794
- 007fb19c ["INT_ADD", "register:40f0:8", ["const:7fb19c:8", "const:4:8"]]
- 007fb19c ["CALL", null, ["ram:47b064:8"]]
- 007fb19c bytes b2fff197
+ 007fd81c ["INT_ADD", "register:40f0:8", ["const:7fd81c:8", "const:4:8"]]
+ 007fd81c ["CALL", null, ["ram:47d294:8"]]
+ 007fd81c bytes 9efef197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-869510d941a692b2d38355a1ef2f73ea"></a>

### [`007fb244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb244.md) → [`007fd8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd8c4.md) FUN_007fd8c4

採用 · 移動量 `+0x2680` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 25件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 0件  · 呼出先 25件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.20% / 新版 87.20%

CFGの説明率　旧版 59.49% / 新版 50.54%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `call_target` 1件, `store_value` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fb36c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fdae4",
      "incomplete_value": true,
      "site": "007fdae4",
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
                "leaf",
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:cb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb464",
      "incomplete_value": true,
      "site": "007fb464",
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
                "leaf",
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:f21:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fdb24",
      "incomplete_value": false,
      "site": "007fdb24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb4a4",
      "incomplete_value": false,
      "site": "007fb4a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007fb298",
      "READ",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007fd944",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007fb33c"
      ]
    ],
    [
      "unmatched:007fb33c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fd918",
      "READ",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007fd944",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fd9bc"
      ]
    ],
    [
      "007fd9bc",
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

- 旧版 [`007fb310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb244.md#insn-007fb310) · [`007fb33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb244.md#insn-007fb33c) · [`007fb36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb244.md#insn-007fb36c)
- 新版 [`007fd990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fd8c4.md#insn-007fd990)

~~~diff
- 007fb310 ["INT_ADD", "register:40f0:8", ["const:7fb310:8", "const:4:8"]]
- 007fb310 ["CALL", null, ["callee:007462b8:8"]]
+ 007fd990 ["INT_ADD", "register:40f0:8", ["const:7fd990:8", "const:4:8"]]
+ 007fd990 ["CALL", null, ["callee:007462b8:8"]]
- 007fb310 bytes a523fd97
+ 007fd990 bytes 4a22fd97
- 007fb33c ["INT_ADD", "register:40f0:8", ["const:7fb33c:8", "const:4:8"]]
- 007fb33c ["CALL", null, ["ram:47b064:8"]]
- 007fb33c bytes 4afff197
- 007fb36c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007fb36c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:39:8"]]
- 007fb36c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007fb36c bytes e99303f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f69acae343f223aa9fd0aa6fc75584c"></a>

### [`007fb854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb854.md) → [`007fded4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fded4.md) FUN_007fded4

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fdef4",
      "incomplete_value": false,
      "site": "007fdef8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb874",
      "incomplete_value": false,
      "site": "007fb878",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "007fdef8",
      "DATA",
      [
        "storage",
        "00c7dfd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fdef8",
      "DATA",
      [
        "storage",
        "00c81970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fb868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb854.md#insn-007fb868) · [`007fb870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb854.md#insn-007fb870) · [`007fb874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb854.md#insn-007fb874)
- 新版 [`007fdee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fded4.md#insn-007fdee8) · [`007fdef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fded4.md#insn-007fdef0) · [`007fdef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fded4.md#insn-007fdef4)

~~~diff
- 007fb868 ["INT_ADD", "register:40f0:8", ["const:7fb868:8", "const:4:8"]]
- 007fb868 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fdee8 ["INT_ADD", "register:40f0:8", ["const:7fdee8:8", "const:4:8"]]
+ 007fdee8 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fb868 bytes 56761194
+ 007fdee8 bytes fe7a1194
- 007fb870 ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fdef0 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fb870 bytes 082400d0
+ 007fdef0 bytes 28240090
- 007fb874 ["COPY", "tmp:0:8", ["const:fd0:8"]]
- 007fb874 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fb874 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fb874 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fdef4 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 007fdef4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdef4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdef4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fb874 bytes 08413f91
+ 007fdef4 bytes 08c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac2b2d81ff1929686c350306aa2af7f3"></a>

### [`007fb88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb88c.md) → [`007fdf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf0c.md) FUN_007fdf0c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fdf10",
      "incomplete_value": false,
      "site": "007fdf14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb890",
      "incomplete_value": false,
      "site": "007fb894",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7d000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "007fdf14",
      "DATA",
      [
        "storage",
        "00c7dfd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fdf14",
      "DATA",
      [
        "storage",
        "00c81970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fb88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb88c.md#insn-007fb88c) · [`007fb890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb88c.md#insn-007fb890)
- 新版 [`007fdf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf0c.md#insn-007fdf0c) · [`007fdf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf0c.md#insn-007fdf10)

~~~diff
- 007fb88c ["COPY", "register:4040:8", ["const:c7d000:8"]]
+ 007fdf0c ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fb88c bytes 082400d0
+ 007fdf0c bytes 28240090
- 007fb890 ["COPY", "tmp:0:8", ["const:fd0:8"]]
- 007fb890 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fb890 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fb890 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fdf10 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 007fdf10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdf10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdf10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fb890 bytes 08413f91
+ 007fdf10 bytes 08c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3663cebdd3a085ff50c8c5d9fb9db069"></a>

### [`007fb8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb8ac.md) → [`007fdf2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf2c.md) FUN_007fdf2c

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b827c.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008baa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa5c.md) [`008bb514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb514.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007fb8c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007fdf44"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fdf60",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fb8e0",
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
      "unmatched:007fb8c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fdf7c"
      ]
    ],
    [
      "007fdf60",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fdf44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fdf7c"
      ]
    ],
    [
      "007fdf60",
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

- 旧版 [`007fb8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb8ac.md#insn-007fb8c4) · [`007fb8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb8ac.md#insn-007fb8e0) · [`007fb920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb8ac.md#insn-007fb920)
- 新版 [`007fdf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf2c.md#insn-007fdf60) · [`007fdfa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdf2c.md#insn-007fdfa0)

~~~diff
- 007fb8c4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007fb8c4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 007fb8c4 bytes c1010054
- 007fb8e0 ["INT_ADD", "register:40f0:8", ["const:7fb8e0:8", "const:4:8"]]
- 007fb8e0 ["CALL", null, ["ram:47b064:8"]]
+ 007fdf60 ["INT_ADD", "register:40f0:8", ["const:7fdf60:8", "const:4:8"]]
+ 007fdf60 ["CALL", null, ["ram:47d294:8"]]
- 007fb8e0 bytes e1fdf197
+ 007fdf60 bytes cdfcf197
- 007fb920 ["INT_ADD", "register:40f0:8", ["const:7fb920:8", "const:4:8"]]
- 007fb920 ["CALL", null, ["callee:008bb514:8"]]
+ 007fdfa0 ["INT_ADD", "register:40f0:8", ["const:7fdfa0:8", "const:4:8"]]
+ 007fdfa0 ["CALL", null, ["callee:008bb514:8"]]
- 007fb920 bytes 05f50294
+ 007fdfa0 bytes 5df50294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70fd4c84bbed6098a2182a20fe0f44be"></a>

### [`007fb964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb964.md) → [`007fdfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdfe4.md) FUN_007fdfe4

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fdff8",
      "incomplete_value": false,
      "site": "007fdffc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fb978",
      "incomplete_value": false,
      "site": "007fb97c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "007fdffc",
      "DATA",
      [
        "storage",
        "00c7e050",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fdffc",
      "DATA",
      [
        "storage",
        "00c819f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fb970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb964.md#insn-007fb970) · [`007fb974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb964.md#insn-007fb974) · [`007fb978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb964.md#insn-007fb978)
- 新版 [`007fdff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdfe4.md#insn-007fdff0) · [`007fdff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdfe4.md#insn-007fdff4) · [`007fdff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fd/007fdfe4.md#insn-007fdff8)

~~~diff
- 007fb970 ["INT_ADD", "register:40f0:8", ["const:7fb970:8", "const:4:8"]]
- 007fb970 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fdff0 ["INT_ADD", "register:40f0:8", ["const:7fdff0:8", "const:4:8"]]
+ 007fdff0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fb970 bytes 14761194
+ 007fdff0 bytes bc7a1194
- 007fb974 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fdff4 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fb974 bytes 082400f0
+ 007fdff4 bytes 28240090
- 007fb978 ["COPY", "tmp:0:8", ["const:50:8"]]
- 007fb978 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fb978 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fb978 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fdff8 ["COPY", "tmp:0:8", ["const:9f0:8"]]
+ 007fdff8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdff8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fdff8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fb978 bytes 08410191
+ 007fdff8 bytes 08c12791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48b28cefad25f26e3887b1e1964b9c65"></a>

### [`007fba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba14.md) → [`007fe094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe094.md) FUN_007fe094

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fe0b0",
      "incomplete_value": false,
      "site": "007fe0bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:a80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fba30",
      "incomplete_value": false,
      "site": "007fba3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:e0:8"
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
      "007fe0bc",
      "DATA",
      [
        "storage",
        "00c7e0e0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "007fe0bc",
      "DATA",
      [
        "storage",
        "00c81a80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fba28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba14.md#insn-007fba28) · [`007fba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba14.md#insn-007fba2c) · [`007fba30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba14.md#insn-007fba30)
- 新版 [`007fe0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe094.md#insn-007fe0a8) · [`007fe0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe094.md#insn-007fe0ac) · [`007fe0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe094.md#insn-007fe0b0)

~~~diff
- 007fba28 ["INT_ADD", "register:40f0:8", ["const:7fba28:8", "const:4:8"]]
- 007fba28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fe0a8 ["INT_ADD", "register:40f0:8", ["const:7fe0a8:8", "const:4:8"]]
+ 007fe0a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fba28 bytes e6751194
+ 007fe0a8 bytes 8e7a1194
- 007fba2c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fe0ac ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fba2c bytes 082400f0
+ 007fe0ac bytes 082400f0
- 007fba30 ["COPY", "tmp:0:8", ["const:e0:8"]]
- 007fba30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fba30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fba30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fe0b0 ["COPY", "tmp:0:8", ["const:a80:8"]]
+ 007fe0b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe0b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe0b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fba30 bytes 08810391
+ 007fe0b0 bytes 08012a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3977189b4d438c155eb8041899279d4"></a>

### [`007fba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba5c.md) → [`007fe0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe0dc.md) FUN_007fe0dc

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fe0e0",
      "incomplete_value": false,
      "site": "007fe0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:a80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fba60",
      "incomplete_value": false,
      "site": "007fba64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:e0:8"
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
      "007fe0e4",
      "DATA",
      [
        "storage",
        "00c7e0e0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "007fe0e4",
      "DATA",
      [
        "storage",
        "00c81a80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba5c.md#insn-007fba5c) · [`007fba60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba5c.md#insn-007fba60)
- 新版 [`007fe0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe0dc.md#insn-007fe0dc) · [`007fe0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe0dc.md#insn-007fe0e0)

~~~diff
- 007fba5c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fe0dc ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fba5c bytes 082400f0
+ 007fe0dc bytes 082400f0
- 007fba60 ["COPY", "tmp:0:8", ["const:e0:8"]]
- 007fba60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fba60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fba60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fe0e0 ["COPY", "tmp:0:8", ["const:a80:8"]]
+ 007fe0e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe0e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe0e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fba60 bytes 08810391
+ 007fe0e0 bytes 08012a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7de0b733ce979b85db9570580b1dd8f4"></a>

### [`007fba8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md) → [`007fe10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe10c.md) FUN_007fe10c

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 27件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 0件  · 呼出先 27件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.58% / 新版 76.58%

CFGの説明率　旧版 50.70% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 5件, `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fbafc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fbafc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fbb04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fe164",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007fbaf4"
      ]
    ],
    [
      "unmatched:007fbafc",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ],
    [
      "unmatched:007fbb04",
      "WRITE",
      [
        "storage",
        "Stack[-0xe8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007fe164",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007fe174"
      ]
    ],
    [
      "007fe17c",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ],
    [
      "007fe184",
      "WRITE",
      [
        "storage",
        "Stack[-0xe8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fbad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md#insn-007fbad4) · [`007fbafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md#insn-007fbafc) · [`007fbb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md#insn-007fbb04)
- 新版 [`007fe154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe10c.md#insn-007fe154)

~~~diff
- 007fbad4 ["INT_ADD", "register:40f0:8", ["const:7fbad4:8", "const:4:8"]]
- 007fbad4 ["CALL", null, ["callee:008bb514:8"]]
+ 007fe154 ["INT_ADD", "register:40f0:8", ["const:7fe154:8", "const:4:8"]]
+ 007fe154 ["CALL", null, ["callee:008bb514:8"]]
- 007fbad4 bytes 98f40294
+ 007fe154 bytes f0f40294
- 007fbafc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007fbafc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007fbafc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:8:8"]]
- 007fbafc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007fbafc bytes f4cf00a9
- 007fbb04 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 007fbb04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c0:8"]]
- 007fbb04 bytes f81f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-163f96d769c8e0c3792e864980594cca"></a>

### [`007fc038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc038.md) → [`007fe6b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe6b8.md) FUN_007fe6b8

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`007fba8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fba8c.md) [`007fcf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md) · 呼出先 11件 [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md) [`007445ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007445ac.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 2件 [`007fe10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe10c.md) [`007ff584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md) · 呼出先 11件 [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`00666cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666cec.md) [`007466c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007466c0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 77.57% / 新版 77.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `call_target` 2件, `store_destination` 7件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "007fe830",
      "incomplete_value": false,
      "site": "007fe830",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:f80:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc1b0",
      "incomplete_value": false,
      "site": "007fc1b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca6000:8"
              ],
              [
                "leaf",
                "const:240:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "007fe834",
      "incomplete_value": false,
      "site": "007fe834",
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
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc1b4",
      "incomplete_value": false,
      "site": "007fc1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007fe830",
      "incomplete_value": false,
      "site": "007fe834",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:f80:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc1b0",
      "incomplete_value": false,
      "site": "007fc1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca6000:8"
              ],
              [
                "leaf",
                "const:240:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fe6e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007445ac"
      ]
    ],
    [
      "007fe704",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "007fe710",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00664ca0"
      ]
    ]
  ],
  "added": [
    [
      "007fe6e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007466c0"
      ]
    ],
    [
      "007fe704",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "007fe710",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00666cec"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fc068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc038.md#insn-007fc068) · [`007fc090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc038.md#insn-007fc090) · [`007fc0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc038.md#insn-007fc0bc)
- 新版 [`007fe6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe6b8.md#insn-007fe6e8) · [`007fe710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe6b8.md#insn-007fe710) · [`007fe73c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe6b8.md#insn-007fe73c)

~~~diff
- 007fc068 ["INT_ADD", "register:40f0:8", ["const:7fc068:8", "const:4:8"]]
- 007fc068 ["CALL", null, ["ram:7445ac:8"]]
+ 007fe6e8 ["INT_ADD", "register:40f0:8", ["const:7fe6e8:8", "const:4:8"]]
+ 007fe6e8 ["CALL", null, ["ram:7466c0:8"]]
- 007fc068 bytes 5121fd97
+ 007fe6e8 bytes f61ffd97
- 007fc090 ["INT_ADD", "register:40f0:8", ["const:7fc090:8", "const:4:8"]]
- 007fc090 ["CALL", null, ["ram:664ca0:8"]]
+ 007fe710 ["INT_ADD", "register:40f0:8", ["const:7fe710:8", "const:4:8"]]
+ 007fe710 ["CALL", null, ["ram:666cec:8"]]
- 007fc090 bytes 04a3f997
+ 007fe710 bytes 77a1f997
- 007fc0bc ["INT_ADD", "register:40f0:8", ["const:7fc0bc:8", "const:4:8"]]
- 007fc0bc ["CALL", null, ["callee:00480e7c:8"]]
+ 007fe73c ["INT_ADD", "register:40f0:8", ["const:7fe73c:8", "const:4:8"]]
+ 007fe73c ["CALL", null, ["callee:00480e7c:8"]]
- 007fc0bc bytes e40af297
+ 007fe73c bytes d009f297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-202b84c0b360347f099992b9527e05da"></a>

### [`007fc214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc214.md) → [`007fe894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe894.md) FUN_007fe894

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fe8a8",
      "incomplete_value": false,
      "site": "007fe8ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:af0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc228",
      "incomplete_value": false,
      "site": "007fc22c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:150:8"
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
      "007fe8ac",
      "DATA",
      [
        "storage",
        "00c7e150",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fe8ac",
      "DATA",
      [
        "storage",
        "00c81af0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fc220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc214.md#insn-007fc220) · [`007fc224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc214.md#insn-007fc224) · [`007fc228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc214.md#insn-007fc228)
- 新版 [`007fe8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe894.md#insn-007fe8a0) · [`007fe8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe894.md#insn-007fe8a4) · [`007fe8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe894.md#insn-007fe8a8)

~~~diff
- 007fc220 ["INT_ADD", "register:40f0:8", ["const:7fc220:8", "const:4:8"]]
- 007fc220 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fe8a0 ["INT_ADD", "register:40f0:8", ["const:7fe8a0:8", "const:4:8"]]
+ 007fe8a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fc220 bytes e8731194
+ 007fe8a0 bytes 90781194
- 007fc224 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fe8a4 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fc224 bytes 082400d0
+ 007fe8a4 bytes 082400f0
- 007fc228 ["COPY", "tmp:0:8", ["const:150:8"]]
- 007fc228 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fc228 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fc228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fe8a8 ["COPY", "tmp:0:8", ["const:af0:8"]]
+ 007fe8a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe8a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe8a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fc228 bytes 08410591
+ 007fe8a8 bytes 08c12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66d91b8cc631cdc3f1b0ba34dd1c2434"></a>

### [`007fc238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc238.md) → [`007fe8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8b8.md) FUN_007fe8b8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fe8bc",
      "incomplete_value": false,
      "site": "007fe8c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:af0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc23c",
      "incomplete_value": false,
      "site": "007fc240",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:150:8"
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
      "007fe8c0",
      "DATA",
      [
        "storage",
        "00c7e150",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fe8c0",
      "DATA",
      [
        "storage",
        "00c81af0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fc238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc238.md#insn-007fc238) · [`007fc23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc238.md#insn-007fc23c)
- 新版 [`007fe8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8b8.md#insn-007fe8b8) · [`007fe8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8b8.md#insn-007fe8bc)

~~~diff
- 007fc238 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fe8b8 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fc238 bytes 082400d0
+ 007fe8b8 bytes 082400f0
- 007fc23c ["COPY", "tmp:0:8", ["const:150:8"]]
- 007fc23c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fc23c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fc23c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fe8bc ["COPY", "tmp:0:8", ["const:af0:8"]]
+ 007fe8bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe8bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe8bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fc23c bytes 08410591
+ 007fe8bc bytes 08c12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98fff366b0bc491011d2c6a4b842195f"></a>

### [`007fc250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc250.md) → [`007fe8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8d0.md) FUN_007fe8d0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007fe8f4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fc274",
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
      "007fe8f4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fe8f4",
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

- 旧版 [`007fc274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc250.md#insn-007fc274) · [`007fc280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc250.md#insn-007fc280)
- 新版 [`007fe8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8d0.md#insn-007fe8f4) · [`007fe900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe8d0.md#insn-007fe900)

~~~diff
- 007fc274 ["INT_ADD", "register:40f0:8", ["const:7fc274:8", "const:4:8"]]
- 007fc274 ["CALL", null, ["ram:47b064:8"]]
+ 007fe8f4 ["INT_ADD", "register:40f0:8", ["const:7fe8f4:8", "const:4:8"]]
+ 007fe8f4 ["CALL", null, ["ram:47d294:8"]]
- 007fc274 bytes 7cfbf197
+ 007fe8f4 bytes 68faf197
- 007fc280 ["INT_ADD", "register:40f0:8", ["const:7fc280:8", "const:4:8"]]
- 007fc280 ["CALL", null, ["callee:0047f374:8"]]
+ 007fe900 ["INT_ADD", "register:40f0:8", ["const:7fe900:8", "const:4:8"]]
+ 007fe900 ["CALL", null, ["callee:0047f374:8"]]
- 007fc280 bytes b103f297
+ 007fe900 bytes 9d02f297
~~~


<a id="compare-a9a182171b10ea8a8468300e56c6d0da"></a>

### [`007fc2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc2c4.md) → [`007fe944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe944.md) FUN_007fe944

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fe968",
      "incomplete_value": false,
      "site": "007fe96c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc2e8",
      "incomplete_value": false,
      "site": "007fc2ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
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
      "007fe96c",
      "DATA",
      [
        "storage",
        "00c7e1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fe96c",
      "DATA",
      [
        "storage",
        "00c81b80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fc2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc2c4.md#insn-007fc2d8) · [`007fc2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc2c4.md#insn-007fc2e4) · [`007fc2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc2c4.md#insn-007fc2e8)
- 新版 [`007fe958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe944.md#insn-007fe958) · [`007fe964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe944.md#insn-007fe964) · [`007fe968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe944.md#insn-007fe968)

~~~diff
- 007fc2d8 ["INT_ADD", "register:40f0:8", ["const:7fc2d8:8", "const:4:8"]]
- 007fc2d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fe958 ["INT_ADD", "register:40f0:8", ["const:7fe958:8", "const:4:8"]]
+ 007fe958 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fc2d8 bytes ba731194
+ 007fe958 bytes 62781194
- 007fc2e4 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fe964 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fc2e4 bytes 082400d0
+ 007fe964 bytes 082400f0
- 007fc2e8 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 007fc2e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fc2e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fc2e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fe968 ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 007fe968 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe968 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fe968 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fc2e8 bytes 08810791
+ 007fe968 bytes 08012e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbdb3323f5296352491d7311e4f652c4"></a>

### [`007fc32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc32c.md) → [`007fe9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe9ac.md) FUN_007fe9ac

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 36件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md) [`00468fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468fd8.md)
- 新版 呼出元 0件  · 呼出先 36件 [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ada4.md) [`0046b208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b208.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.73% / 新版 94.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 6件, `store_value` 3件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fea1c",
      "incomplete_value": true,
      "site": "007fea1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc39c",
      "incomplete_value": true,
      "site": "007fc39c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:b98:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fea7c",
      "incomplete_value": true,
      "site": "007fea88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc3fc",
      "incomplete_value": true,
      "site": "007fc408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c5b8:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007fea94",
      "incomplete_value": true,
      "site": "007fea94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:bfc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fc414",
      "incomplete_value": true,
      "site": "007fc414",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:934:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007fea10",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "007fea28",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "007fea30",
      "PARAM",
      [
        "storage",
        "00c72cc0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "007fea10",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "007fea28",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "007fea30",
      "PARAM",
      [
        "storage",
        "00c765e0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fc3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc32c.md#insn-007fc3b8) · [`007fc43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc32c.md#insn-007fc43c) · [`007fc4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fc32c.md#insn-007fc4ec)
- 新版 [`007fea38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe9ac.md#insn-007fea38) · [`007feabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe9ac.md#insn-007feabc) · [`007feb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007fe/007fe9ac.md#insn-007feb6c)

~~~diff
- 007fc3b8 ["INT_ADD", "register:40f0:8", ["const:7fc3b8:8", "const:4:8"]]
- 007fc3b8 ["CALL", null, ["callee:00c5d260:8"]]
+ 007fea38 ["INT_ADD", "register:40f0:8", ["const:7fea38:8", "const:4:8"]]
+ 007fea38 ["CALL", null, ["callee:00c5d260:8"]]
- 007fc3b8 bytes 62751194
+ 007fea38 bytes 0a7a1194
- 007fc43c ["INT_ADD", "register:40f0:8", ["const:7fc43c:8", "const:4:8"]]
- 007fc43c ["CALL", null, ["ram:b01368:8"]]
+ 007feabc ["INT_ADD", "register:40f0:8", ["const:7feabc:8", "const:4:8"]]
+ 007feabc ["CALL", null, ["ram:b04a64:8"]]
- 007fc43c bytes cb130c94
+ 007feabc bytes ea170c94
- 007fc4ec ["INT_ADD", "register:40f0:8", ["const:7fc4ec:8", "const:4:8"]]
- 007fc4ec ["CALL", null, ["ram:742fc4:8"]]
+ 007feb6c ["INT_ADD", "register:40f0:8", ["const:7feb6c:8", "const:4:8"]]
+ 007feb6c ["CALL", null, ["ram:7450d8:8"]]
- 007fc4ec bytes b61afd97
+ 007feb6c bytes 5b19fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8062a2226fa0e7ad3a8dc115b77ce41"></a>

### [`007fce9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fce9c.md) → [`007ff51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff51c.md) FUN_007ff51c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ff540",
      "incomplete_value": false,
      "site": "007ff544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:c00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fcec0",
      "incomplete_value": false,
      "site": "007fcec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:260:8"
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
      "007ff544",
      "DATA",
      [
        "storage",
        "00c7e260",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ff544",
      "DATA",
      [
        "storage",
        "00c81c00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fce9c.md#insn-007fceb0) · [`007fcebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fce9c.md#insn-007fcebc) · [`007fcec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fce9c.md#insn-007fcec0)
- 新版 [`007ff530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff51c.md#insn-007ff530) · [`007ff53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff51c.md#insn-007ff53c) · [`007ff540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff51c.md#insn-007ff540)

~~~diff
- 007fceb0 ["INT_ADD", "register:40f0:8", ["const:7fceb0:8", "const:4:8"]]
- 007fceb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ff530 ["INT_ADD", "register:40f0:8", ["const:7ff530:8", "const:4:8"]]
+ 007ff530 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fceb0 bytes c4701194
+ 007ff530 bytes 6c751194
- 007fcebc ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ff53c ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fcebc bytes 082400d0
+ 007ff53c bytes 082400d0
- 007fcec0 ["COPY", "tmp:0:8", ["const:260:8"]]
- 007fcec0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fcec0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fcec0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ff540 ["COPY", "tmp:0:8", ["const:c00:8"]]
+ 007ff540 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff540 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff540 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fcec0 bytes 08810991
+ 007ff540 bytes 08013091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a16c237643dc7fc5e293d6bde061db3"></a>

### [`007fcf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md) → [`007ff584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md) FUN_007ff584

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 17件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`007441a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007441a4.md) [`00744270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/00744270.md) [`00745388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745388.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`007462b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/007462b8.md) [`00746384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00746/00746384.md) [`0074749c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/0074749c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007ff5c8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fcf48",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "site": "007ff5e8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fcf68",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007ff61c",
      "incomplete_value": true,
      "site": "007ff620",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:2f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fcf9c",
      "incomplete_value": true,
      "site": "007fcfa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:2f08:8"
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
      "007ff5c8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "007ff5e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ff5c8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "007ff5e8",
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

- 旧版 [`007fcf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md#insn-007fcf48) · [`007fcf68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md#insn-007fcf68) · [`007fcfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fc/007fcf04.md#insn-007fcfa0)
- 新版 [`007ff5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md#insn-007ff5c8) · [`007ff5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md#insn-007ff5e8) · [`007ff620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff584.md#insn-007ff620)

~~~diff
- 007fcf48 ["INT_ADD", "register:40f0:8", ["const:7fcf48:8", "const:4:8"]]
- 007fcf48 ["CALL", null, ["ram:47b064:8"]]
+ 007ff5c8 ["INT_ADD", "register:40f0:8", ["const:7ff5c8:8", "const:4:8"]]
+ 007ff5c8 ["CALL", null, ["ram:47d294:8"]]
- 007fcf48 bytes 47f8f197
+ 007ff5c8 bytes 33f7f197
- 007fcf68 ["INT_ADD", "register:40f0:8", ["const:7fcf68:8", "const:4:8"]]
- 007fcf68 ["CALL", null, ["ram:47b064:8"]]
+ 007ff5e8 ["INT_ADD", "register:40f0:8", ["const:7ff5e8:8", "const:4:8"]]
+ 007ff5e8 ["CALL", null, ["ram:47d294:8"]]
- 007fcf68 bytes 3ff8f197
+ 007ff5e8 bytes 2bf7f197
- 007fcfa0 ["INT_ADD", "register:40f0:8", ["const:7fcfa0:8", "const:4:8"]]
- 007fcfa0 ["CALL", null, ["callee:008bf05c:8"]]
+ 007ff620 ["INT_ADD", "register:40f0:8", ["const:7ff620:8", "const:4:8"]]
+ 007ff620 ["CALL", null, ["callee:008bf05c:8"]]
- 007fcfa0 bytes 37fe0294
+ 007ff620 bytes 8ffe0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bead4880b25fcf332724064b2996926f"></a>

### [`007fd148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd148.md) → [`007ff7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff7c8.md) FUN_007ff7c8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ff7dc",
      "incomplete_value": false,
      "site": "007ff7e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:c80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd15c",
      "incomplete_value": false,
      "site": "007fd160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:2e0:8"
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
      "007ff7e0",
      "DATA",
      [
        "storage",
        "00c7e2e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ff7e0",
      "DATA",
      [
        "storage",
        "00c81c80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd148.md#insn-007fd154) · [`007fd158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd148.md#insn-007fd158) · [`007fd15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd148.md#insn-007fd15c)
- 新版 [`007ff7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff7c8.md#insn-007ff7d4) · [`007ff7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff7c8.md#insn-007ff7d8) · [`007ff7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff7c8.md#insn-007ff7dc)

~~~diff
- 007fd154 ["INT_ADD", "register:40f0:8", ["const:7fd154:8", "const:4:8"]]
- 007fd154 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ff7d4 ["INT_ADD", "register:40f0:8", ["const:7ff7d4:8", "const:4:8"]]
+ 007ff7d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd154 bytes 1b701194
+ 007ff7d4 bytes c3741194
- 007fd158 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ff7d8 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd158 bytes 082400b0
+ 007ff7d8 bytes 082400d0
- 007fd15c ["COPY", "tmp:0:8", ["const:2e0:8"]]
- 007fd15c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd15c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd15c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ff7dc ["COPY", "tmp:0:8", ["const:c80:8"]]
+ 007ff7dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff7dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff7dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd15c bytes 08810b91
+ 007ff7dc bytes 08013291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1718a188f43246e32973361471a20366"></a>

### [`007fd184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd184.md) → [`007ff804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff804.md) FUN_007ff804

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ff828",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd1a8",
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
      "007ff828",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ff828",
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

- 旧版 [`007fd1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd184.md#insn-007fd1a8) · [`007fd1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd184.md#insn-007fd1b4)
- 新版 [`007ff828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff804.md#insn-007ff828) · [`007ff834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff804.md#insn-007ff834)

~~~diff
- 007fd1a8 ["INT_ADD", "register:40f0:8", ["const:7fd1a8:8", "const:4:8"]]
- 007fd1a8 ["CALL", null, ["ram:47b064:8"]]
+ 007ff828 ["INT_ADD", "register:40f0:8", ["const:7ff828:8", "const:4:8"]]
+ 007ff828 ["CALL", null, ["ram:47d294:8"]]
- 007fd1a8 bytes aff7f197
+ 007ff828 bytes 9bf6f197
- 007fd1b4 ["INT_ADD", "register:40f0:8", ["const:7fd1b4:8", "const:4:8"]]
- 007fd1b4 ["CALL", null, ["callee:0047f374:8"]]
+ 007ff834 ["INT_ADD", "register:40f0:8", ["const:7ff834:8", "const:4:8"]]
+ 007ff834 ["CALL", null, ["callee:0047f374:8"]]
- 007fd1b4 bytes e4fff197
+ 007ff834 bytes d0fef197
~~~


<a id="compare-00f3f1de97c9986d4c5ff6b21606d535"></a>

### [`007fd1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd1f8.md) → [`007ff878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff878.md) FUN_007ff878

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ff88c",
      "incomplete_value": false,
      "site": "007ff890",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd20c",
      "incomplete_value": false,
      "site": "007fd210",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:360:8"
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
      "007ff890",
      "DATA",
      [
        "storage",
        "00c7e360",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ff890",
      "DATA",
      [
        "storage",
        "00c81d00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd1f8.md#insn-007fd204) · [`007fd208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd1f8.md#insn-007fd208) · [`007fd20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd1f8.md#insn-007fd20c)
- 新版 [`007ff884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff878.md#insn-007ff884) · [`007ff888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff878.md#insn-007ff888) · [`007ff88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff878.md#insn-007ff88c)

~~~diff
- 007fd204 ["INT_ADD", "register:40f0:8", ["const:7fd204:8", "const:4:8"]]
- 007fd204 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ff884 ["INT_ADD", "register:40f0:8", ["const:7ff884:8", "const:4:8"]]
+ 007ff884 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd204 bytes ef6f1194
+ 007ff884 bytes 97741194
- 007fd208 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ff888 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd208 bytes 082400b0
+ 007ff888 bytes 082400d0
- 007fd20c ["COPY", "tmp:0:8", ["const:360:8"]]
- 007fd20c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd20c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd20c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ff88c ["COPY", "tmp:0:8", ["const:d00:8"]]
+ 007ff88c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff88c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff88c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd20c bytes 08810d91
+ 007ff88c bytes 08013491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b014355a00688a58d213639a30f9ff37"></a>

### [`007fd234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd234.md) → [`007ff8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff8b4.md) FUN_007ff8b4

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ff8d8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd258",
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
      "007ff8d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ff8d8",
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

- 旧版 [`007fd258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd234.md#insn-007fd258) · [`007fd264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd234.md#insn-007fd264)
- 新版 [`007ff8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff8b4.md#insn-007ff8d8) · [`007ff8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff8b4.md#insn-007ff8e4)

~~~diff
- 007fd258 ["INT_ADD", "register:40f0:8", ["const:7fd258:8", "const:4:8"]]
- 007fd258 ["CALL", null, ["ram:47b064:8"]]
+ 007ff8d8 ["INT_ADD", "register:40f0:8", ["const:7ff8d8:8", "const:4:8"]]
+ 007ff8d8 ["CALL", null, ["ram:47d294:8"]]
- 007fd258 bytes 83f7f197
+ 007ff8d8 bytes 6ff6f197
- 007fd264 ["INT_ADD", "register:40f0:8", ["const:7fd264:8", "const:4:8"]]
- 007fd264 ["CALL", null, ["callee:0047f374:8"]]
+ 007ff8e4 ["INT_ADD", "register:40f0:8", ["const:7ff8e4:8", "const:4:8"]]
+ 007ff8e4 ["CALL", null, ["callee:0047f374:8"]]
- 007fd264 bytes b8fff197
+ 007ff8e4 bytes a4fef197
~~~


<a id="compare-aa4343c23d02509ceecf0cff3e4f278d"></a>

### [`007fd2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2a8.md) → [`007ff928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff928.md) FUN_007ff928

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ff93c",
      "incomplete_value": false,
      "site": "007ff940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd2bc",
      "incomplete_value": false,
      "site": "007fd2c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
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
      "007ff940",
      "DATA",
      [
        "storage",
        "00c7e3e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ff940",
      "DATA",
      [
        "storage",
        "00c81d80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2a8.md#insn-007fd2b4) · [`007fd2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2a8.md#insn-007fd2b8) · [`007fd2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2a8.md#insn-007fd2bc)
- 新版 [`007ff934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff928.md#insn-007ff934) · [`007ff938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff928.md#insn-007ff938) · [`007ff93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff928.md#insn-007ff93c)

~~~diff
- 007fd2b4 ["INT_ADD", "register:40f0:8", ["const:7fd2b4:8", "const:4:8"]]
- 007fd2b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ff934 ["INT_ADD", "register:40f0:8", ["const:7ff934:8", "const:4:8"]]
+ 007ff934 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd2b4 bytes c36f1194
+ 007ff934 bytes 6b741194
- 007fd2b8 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ff938 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd2b8 bytes 082400b0
+ 007ff938 bytes 082400d0
- 007fd2bc ["COPY", "tmp:0:8", ["const:3e0:8"]]
- 007fd2bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd2bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd2bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ff93c ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 007ff93c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff93c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff93c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd2bc bytes 08810f91
+ 007ff93c bytes 08013691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0aeb217cef660b35fb4b3ac69a444661"></a>

### [`007fd2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2e4.md) → [`007ff964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff964.md) FUN_007ff964

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ff988",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd308",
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
      "007ff988",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ff988",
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

- 旧版 [`007fd308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2e4.md#insn-007fd308) · [`007fd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd2e4.md#insn-007fd314)
- 新版 [`007ff988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff964.md#insn-007ff988) · [`007ff994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff964.md#insn-007ff994)

~~~diff
- 007fd308 ["INT_ADD", "register:40f0:8", ["const:7fd308:8", "const:4:8"]]
- 007fd308 ["CALL", null, ["ram:47b064:8"]]
+ 007ff988 ["INT_ADD", "register:40f0:8", ["const:7ff988:8", "const:4:8"]]
+ 007ff988 ["CALL", null, ["ram:47d294:8"]]
- 007fd308 bytes 57f7f197
+ 007ff988 bytes 43f6f197
- 007fd314 ["INT_ADD", "register:40f0:8", ["const:7fd314:8", "const:4:8"]]
- 007fd314 ["CALL", null, ["callee:0047f374:8"]]
+ 007ff994 ["INT_ADD", "register:40f0:8", ["const:7ff994:8", "const:4:8"]]
+ 007ff994 ["CALL", null, ["callee:0047f374:8"]]
- 007fd314 bytes 8cfff197
+ 007ff994 bytes 78fef197
~~~


<a id="compare-494002dad8266e6245c17d2e3541f9d2"></a>

### [`007fd358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd358.md) → [`007ff9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff9d8.md) FUN_007ff9d8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ff9fc",
      "incomplete_value": false,
      "site": "007ff9fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd37c",
      "incomplete_value": false,
      "site": "007fd37c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:460:8"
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
      "007ff9fc",
      "DATA",
      [
        "storage",
        "00c7e460",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ff9fc",
      "DATA",
      [
        "storage",
        "00c81e00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd358.md#insn-007fd36c) · [`007fd374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd358.md#insn-007fd374) · [`007fd378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd358.md#insn-007fd378)
- 新版 [`007ff9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff9d8.md#insn-007ff9ec) · [`007ff9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff9d8.md#insn-007ff9f4) · [`007ff9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ff9d8.md#insn-007ff9f8)

~~~diff
- 007fd36c ["INT_ADD", "register:40f0:8", ["const:7fd36c:8", "const:4:8"]]
- 007fd36c ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ff9ec ["INT_ADD", "register:40f0:8", ["const:7ff9ec:8", "const:4:8"]]
+ 007ff9ec ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd36c bytes 956f1194
+ 007ff9ec bytes 3d741194
- 007fd374 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ff9f4 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd374 bytes 082400b0
+ 007ff9f4 bytes 082400d0
- 007fd378 ["COPY", "tmp:0:8", ["const:460:8"]]
- 007fd378 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd378 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd378 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ff9f8 ["COPY", "tmp:0:8", ["const:e00:8"]]
+ 007ff9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ff9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd378 bytes 08811191
+ 007ff9f8 bytes 08013891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-256320e10d2db77e6fda5f0e520e71ef"></a>

### [`007fd3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd3a8.md) → [`007ffa28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa28.md) FUN_007ffa28

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ffa4c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd3cc",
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
      "007ffa4c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ffa4c",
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

- 旧版 [`007fd3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd3a8.md#insn-007fd3cc) · [`007fd3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd3a8.md#insn-007fd3d8)
- 新版 [`007ffa4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa28.md#insn-007ffa4c) · [`007ffa58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa28.md#insn-007ffa58)

~~~diff
- 007fd3cc ["INT_ADD", "register:40f0:8", ["const:7fd3cc:8", "const:4:8"]]
- 007fd3cc ["CALL", null, ["ram:47b064:8"]]
+ 007ffa4c ["INT_ADD", "register:40f0:8", ["const:7ffa4c:8", "const:4:8"]]
+ 007ffa4c ["CALL", null, ["ram:47d294:8"]]
- 007fd3cc bytes 26f7f197
+ 007ffa4c bytes 12f6f197
- 007fd3d8 ["INT_ADD", "register:40f0:8", ["const:7fd3d8:8", "const:4:8"]]
- 007fd3d8 ["CALL", null, ["callee:0047f374:8"]]
+ 007ffa58 ["INT_ADD", "register:40f0:8", ["const:7ffa58:8", "const:4:8"]]
+ 007ffa58 ["CALL", null, ["callee:0047f374:8"]]
- 007fd3d8 bytes 5bfff197
+ 007ffa58 bytes 47fef197
~~~


<a id="compare-2b240409271b12ad3ba3bb80d113d9ed"></a>

### [`007fd41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd41c.md) → [`007ffa9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa9c.md) FUN_007ffa9c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ffac0",
      "incomplete_value": false,
      "site": "007ffac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd440",
      "incomplete_value": false,
      "site": "007fd440",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:4e0:8"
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
      "007ffac0",
      "DATA",
      [
        "storage",
        "00c7e4e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ffac0",
      "DATA",
      [
        "storage",
        "00c81e80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd41c.md#insn-007fd430) · [`007fd438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd41c.md#insn-007fd438) · [`007fd43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd41c.md#insn-007fd43c)
- 新版 [`007ffab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa9c.md#insn-007ffab0) · [`007ffab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa9c.md#insn-007ffab8) · [`007ffabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffa9c.md#insn-007ffabc)

~~~diff
- 007fd430 ["INT_ADD", "register:40f0:8", ["const:7fd430:8", "const:4:8"]]
- 007fd430 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ffab0 ["INT_ADD", "register:40f0:8", ["const:7ffab0:8", "const:4:8"]]
+ 007ffab0 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd430 bytes 646f1194
+ 007ffab0 bytes 0c741194
- 007fd438 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ffab8 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd438 bytes 082400b0
+ 007ffab8 bytes 082400d0
- 007fd43c ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 007fd43c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd43c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd43c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ffabc ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 007ffabc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffabc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffabc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd43c bytes 08811391
+ 007ffabc bytes 08013a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f8df7e4d736effd44bd110c06faf336"></a>

### [`007fd46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd46c.md) → [`007ffaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffaec.md) FUN_007ffaec

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ffb10",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd490",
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
      "007ffb10",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ffb10",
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

- 旧版 [`007fd490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd46c.md#insn-007fd490) · [`007fd49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd46c.md#insn-007fd49c)
- 新版 [`007ffb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffaec.md#insn-007ffb10) · [`007ffb1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffaec.md#insn-007ffb1c)

~~~diff
- 007fd490 ["INT_ADD", "register:40f0:8", ["const:7fd490:8", "const:4:8"]]
- 007fd490 ["CALL", null, ["ram:47b064:8"]]
+ 007ffb10 ["INT_ADD", "register:40f0:8", ["const:7ffb10:8", "const:4:8"]]
+ 007ffb10 ["CALL", null, ["ram:47d294:8"]]
- 007fd490 bytes f5f6f197
+ 007ffb10 bytes e1f5f197
- 007fd49c ["INT_ADD", "register:40f0:8", ["const:7fd49c:8", "const:4:8"]]
- 007fd49c ["CALL", null, ["callee:0047f374:8"]]
+ 007ffb1c ["INT_ADD", "register:40f0:8", ["const:7ffb1c:8", "const:4:8"]]
+ 007ffb1c ["CALL", null, ["callee:0047f374:8"]]
- 007fd49c bytes 2afff197
+ 007ffb1c bytes 16fef197
~~~


<a id="compare-f2eb2d6b5dc410022533639b1a6cbf8e"></a>

### [`007fd4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd4e0.md) → [`007ffb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb60.md) FUN_007ffb60

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ffb74",
      "incomplete_value": false,
      "site": "007ffb78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd4f4",
      "incomplete_value": false,
      "site": "007fd4f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "007ffb78",
      "DATA",
      [
        "storage",
        "00c7e560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ffb78",
      "DATA",
      [
        "storage",
        "00c81f00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd4e0.md#insn-007fd4ec) · [`007fd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd4e0.md#insn-007fd4f0) · [`007fd4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd4e0.md#insn-007fd4f4)
- 新版 [`007ffb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb60.md#insn-007ffb6c) · [`007ffb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb60.md#insn-007ffb70) · [`007ffb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb60.md#insn-007ffb74)

~~~diff
- 007fd4ec ["INT_ADD", "register:40f0:8", ["const:7fd4ec:8", "const:4:8"]]
- 007fd4ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ffb6c ["INT_ADD", "register:40f0:8", ["const:7ffb6c:8", "const:4:8"]]
+ 007ffb6c ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd4ec bytes 356f1194
+ 007ffb6c bytes dd731194
- 007fd4f0 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ffb70 ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd4f0 bytes 082400b0
+ 007ffb70 bytes 082400d0
- 007fd4f4 ["COPY", "tmp:0:8", ["const:560:8"]]
- 007fd4f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd4f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd4f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ffb74 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 007ffb74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffb74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffb74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd4f4 bytes 08811591
+ 007ffb74 bytes 08013c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-605ef9a0684f8d37068719f5570ce321"></a>

### [`007fd51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd51c.md) → [`007ffb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb9c.md) FUN_007ffb9c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007ffbc0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd540",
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
      "007ffbc0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007ffbc0",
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

- 旧版 [`007fd540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd51c.md#insn-007fd540) · [`007fd54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd51c.md#insn-007fd54c)
- 新版 [`007ffbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb9c.md#insn-007ffbc0) · [`007ffbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffb9c.md#insn-007ffbcc)

~~~diff
- 007fd540 ["INT_ADD", "register:40f0:8", ["const:7fd540:8", "const:4:8"]]
- 007fd540 ["CALL", null, ["ram:47b064:8"]]
+ 007ffbc0 ["INT_ADD", "register:40f0:8", ["const:7ffbc0:8", "const:4:8"]]
+ 007ffbc0 ["CALL", null, ["ram:47d294:8"]]
- 007fd540 bytes c9f6f197
+ 007ffbc0 bytes b5f5f197
- 007fd54c ["INT_ADD", "register:40f0:8", ["const:7fd54c:8", "const:4:8"]]
- 007fd54c ["CALL", null, ["callee:0047f374:8"]]
+ 007ffbcc ["INT_ADD", "register:40f0:8", ["const:7ffbcc:8", "const:4:8"]]
+ 007ffbcc ["CALL", null, ["callee:0047f374:8"]]
- 007fd54c bytes fefef197
+ 007ffbcc bytes eafdf197
~~~


<a id="compare-519ec527afb9fa1bdaca8c77920edaf9"></a>

### [`007fd590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd590.md) → [`007ffc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffc10.md) FUN_007ffc10

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ffc34",
      "incomplete_value": false,
      "site": "007ffc34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd5b4",
      "incomplete_value": false,
      "site": "007fd5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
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
      "007ffc34",
      "DATA",
      [
        "storage",
        "00c7e5e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ffc34",
      "DATA",
      [
        "storage",
        "00c81f80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd590.md#insn-007fd5a4) · [`007fd5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd590.md#insn-007fd5ac) · [`007fd5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd590.md#insn-007fd5b0)
- 新版 [`007ffc24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffc10.md#insn-007ffc24) · [`007ffc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffc10.md#insn-007ffc2c) · [`007ffc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffc10.md#insn-007ffc30)

~~~diff
- 007fd5a4 ["INT_ADD", "register:40f0:8", ["const:7fd5a4:8", "const:4:8"]]
- 007fd5a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ffc24 ["INT_ADD", "register:40f0:8", ["const:7ffc24:8", "const:4:8"]]
+ 007ffc24 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd5a4 bytes 076f1194
+ 007ffc24 bytes af731194
- 007fd5ac ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ffc2c ["COPY", "register:4040:8", ["const:c81000:8"]]
- 007fd5ac bytes 082400b0
+ 007ffc2c bytes 082400d0
- 007fd5b0 ["COPY", "tmp:0:8", ["const:5e0:8"]]
- 007fd5b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd5b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd5b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ffc30 ["COPY", "tmp:0:8", ["const:f80:8"]]
+ 007ffc30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffc30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffc30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd5b0 bytes 08811791
+ 007ffc30 bytes 08013e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-953063c8bd68fd193b8f74b1379a6929"></a>

### [`007fd69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd69c.md) → [`007ffd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffd1c.md) FUN_007ffd1c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ffd30",
      "incomplete_value": false,
      "site": "007ffd34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd6b0",
      "incomplete_value": false,
      "site": "007fd6b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:660:8"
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
      "007ffd34",
      "DATA",
      [
        "storage",
        "00c7e660",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ffd34",
      "DATA",
      [
        "storage",
        "00c82000",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd69c.md#insn-007fd6a8) · [`007fd6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd69c.md#insn-007fd6ac) · [`007fd6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd69c.md#insn-007fd6b0)
- 新版 [`007ffd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffd1c.md#insn-007ffd28) · [`007ffd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffd1c.md#insn-007ffd2c) · [`007ffd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffd1c.md#insn-007ffd30)

~~~diff
- 007fd6a8 ["INT_ADD", "register:40f0:8", ["const:7fd6a8:8", "const:4:8"]]
- 007fd6a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ffd28 ["INT_ADD", "register:40f0:8", ["const:7ffd28:8", "const:4:8"]]
+ 007ffd28 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd6a8 bytes c66e1194
+ 007ffd28 bytes 6e731194
- 007fd6ac ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ffd2c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fd6ac bytes 082400b0
+ 007ffd2c bytes 082400f0
- 007fd6b0 ["COPY", "tmp:0:8", ["const:660:8"]]
- 007fd6b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd6b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd6b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ffd30 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 007ffd30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffd30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffd30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd6b0 bytes 08811991
+ 007ffd30 bytes 08010091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f7bdf9c6f46d2bba0be85322025a365"></a>

### [`007fd77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd77c.md) → [`007ffdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffdfc.md) FUN_007ffdfc

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007ffe10",
      "incomplete_value": false,
      "site": "007ffe14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd790",
      "incomplete_value": false,
      "site": "007fd794",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "007ffe14",
      "DATA",
      [
        "storage",
        "00c7e6e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007ffe14",
      "DATA",
      [
        "storage",
        "00c82080",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd77c.md#insn-007fd788) · [`007fd78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd77c.md#insn-007fd78c) · [`007fd790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd77c.md#insn-007fd790)
- 新版 [`007ffe08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffdfc.md#insn-007ffe08) · [`007ffe0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffdfc.md#insn-007ffe0c) · [`007ffe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffdfc.md#insn-007ffe10)

~~~diff
- 007fd788 ["INT_ADD", "register:40f0:8", ["const:7fd788:8", "const:4:8"]]
- 007fd788 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007ffe08 ["INT_ADD", "register:40f0:8", ["const:7ffe08:8", "const:4:8"]]
+ 007ffe08 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd788 bytes 8e6e1194
+ 007ffe08 bytes 36731194
- 007fd78c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007ffe0c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fd78c bytes 082400b0
+ 007ffe0c bytes 082400f0
- 007fd790 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 007fd790 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd790 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd790 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007ffe10 ["COPY", "tmp:0:8", ["const:80:8"]]
+ 007ffe10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffe10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007ffe10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd790 bytes 08811b91
+ 007ffe10 bytes 08010291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38e4cd97ea8af102bc070b5f0e420d13"></a>

### [`007fd8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd8cc.md) → [`007fff4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff4c.md) FUN_007fff4c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007fff60",
      "incomplete_value": false,
      "site": "007fff64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd8e0",
      "incomplete_value": false,
      "site": "007fd8e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:760:8"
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
      "007fff64",
      "DATA",
      [
        "storage",
        "00c7e760",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007fff64",
      "DATA",
      [
        "storage",
        "00c82100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd8cc.md#insn-007fd8d8) · [`007fd8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd8cc.md#insn-007fd8dc) · [`007fd8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd8cc.md#insn-007fd8e0)
- 新版 [`007fff58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff4c.md#insn-007fff58) · [`007fff5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff4c.md#insn-007fff5c) · [`007fff60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff4c.md#insn-007fff60)

~~~diff
- 007fd8d8 ["INT_ADD", "register:40f0:8", ["const:7fd8d8:8", "const:4:8"]]
- 007fd8d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007fff58 ["INT_ADD", "register:40f0:8", ["const:7fff58:8", "const:4:8"]]
+ 007fff58 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd8d8 bytes 3a6e1194
+ 007fff58 bytes e2721194
- 007fd8dc ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 007fff5c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fd8dc bytes 082400b0
+ 007fff5c bytes 082400f0
- 007fd8e0 ["COPY", "tmp:0:8", ["const:760:8"]]
- 007fd8e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd8e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd8e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007fff60 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 007fff60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007fff60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007fff60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd8e0 bytes 08811d91
+ 007fff60 bytes 08010491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b93648a266f847f02ce075fd2ba15202"></a>

### [`007fd908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd908.md) → [`007fff88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff88.md) FUN_007fff88

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "007fffac",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd92c",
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
      "007fffac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "007fffac",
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

- 旧版 [`007fd92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd908.md#insn-007fd92c) · [`007fd938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd908.md#insn-007fd938)
- 新版 [`007fffac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff88.md#insn-007fffac) · [`007fffb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007fff88.md#insn-007fffb8)

~~~diff
- 007fd92c ["INT_ADD", "register:40f0:8", ["const:7fd92c:8", "const:4:8"]]
- 007fd92c ["CALL", null, ["ram:47b064:8"]]
+ 007fffac ["INT_ADD", "register:40f0:8", ["const:7fffac:8", "const:4:8"]]
+ 007fffac ["CALL", null, ["ram:47d294:8"]]
- 007fd92c bytes cef5f197
+ 007fffac bytes baf4f197
- 007fd938 ["INT_ADD", "register:40f0:8", ["const:7fd938:8", "const:4:8"]]
- 007fd938 ["CALL", null, ["callee:0047f374:8"]]
+ 007fffb8 ["INT_ADD", "register:40f0:8", ["const:7fffb8:8", "const:4:8"]]
+ 007fffb8 ["CALL", null, ["callee:0047f374:8"]]
- 007fd938 bytes 03fef197
+ 007fffb8 bytes effcf197
~~~


<a id="compare-cb3de11b73485632cb1dcb61d8af06f0"></a>

### [`007fd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd97c.md) → [`007ffffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffffc.md) FUN_007ffffc

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00800010",
      "incomplete_value": false,
      "site": "00800014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:180:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fd990",
      "incomplete_value": false,
      "site": "007fd994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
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
      "00800014",
      "DATA",
      [
        "storage",
        "00c7e7e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00800014",
      "DATA",
      [
        "storage",
        "00c82180",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fd988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd97c.md#insn-007fd988) · [`007fd98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd97c.md#insn-007fd98c) · [`007fd990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd97c.md#insn-007fd990)
- 新版 [`00800008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffffc.md#insn-00800008) · [`0080000c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffffc.md#insn-0080000c) · [`00800010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ff/007ffffc.md#insn-00800010)

~~~diff
- 007fd988 ["INT_ADD", "register:40f0:8", ["const:7fd988:8", "const:4:8"]]
- 007fd988 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00800008 ["INT_ADD", "register:40f0:8", ["const:800008:8", "const:4:8"]]
+ 00800008 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fd988 bytes 0e6e1194
+ 00800008 bytes b6721194
- 007fd98c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 0080000c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fd98c bytes 082400b0
+ 0080000c bytes 082400d0
- 007fd990 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 007fd990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fd990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fd990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00800010 ["COPY", "tmp:0:8", ["const:180:8"]]
+ 00800010 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00800010 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00800010 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fd990 bytes 08811f91
+ 00800010 bytes 08010691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a82e7c05dec2c246e4b9ba800e03e519"></a>

### [`007fd9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd9b8.md) → [`00800038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800038.md) FUN_00800038

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "0080005c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fd9dc",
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
      "0080005c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0080005c",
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

- 旧版 [`007fd9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd9b8.md#insn-007fd9dc) · [`007fd9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fd9b8.md#insn-007fd9e8)
- 新版 [`0080005c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800038.md#insn-0080005c) · [`00800068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800038.md#insn-00800068)

~~~diff
- 007fd9dc ["INT_ADD", "register:40f0:8", ["const:7fd9dc:8", "const:4:8"]]
- 007fd9dc ["CALL", null, ["ram:47b064:8"]]
+ 0080005c ["INT_ADD", "register:40f0:8", ["const:80005c:8", "const:4:8"]]
+ 0080005c ["CALL", null, ["ram:47d294:8"]]
- 007fd9dc bytes a2f5f197
+ 0080005c bytes 8ef4f197
- 007fd9e8 ["INT_ADD", "register:40f0:8", ["const:7fd9e8:8", "const:4:8"]]
- 007fd9e8 ["CALL", null, ["callee:0047f374:8"]]
+ 00800068 ["INT_ADD", "register:40f0:8", ["const:800068:8", "const:4:8"]]
+ 00800068 ["CALL", null, ["callee:0047f374:8"]]
- 007fd9e8 bytes d7fdf197
+ 00800068 bytes c3fcf197
~~~


<a id="compare-1ed7b2156d2626ad6e20b475b52309c3"></a>

### [`007fda2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fda2c.md) → [`008000ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008000ac.md) FUN_008000ac

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008000c0",
      "incomplete_value": false,
      "site": "008000c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fda40",
      "incomplete_value": false,
      "site": "007fda44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:860:8"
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
      "008000c4",
      "DATA",
      [
        "storage",
        "00c7e860",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008000c4",
      "DATA",
      [
        "storage",
        "00c82200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fda38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fda2c.md#insn-007fda38) · [`007fda3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fda2c.md#insn-007fda3c) · [`007fda40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fda2c.md#insn-007fda40)
- 新版 [`008000b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008000ac.md#insn-008000b8) · [`008000bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008000ac.md#insn-008000bc) · [`008000c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008000ac.md#insn-008000c0)

~~~diff
- 007fda38 ["INT_ADD", "register:40f0:8", ["const:7fda38:8", "const:4:8"]]
- 007fda38 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008000b8 ["INT_ADD", "register:40f0:8", ["const:8000b8:8", "const:4:8"]]
+ 008000b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fda38 bytes e26d1194
+ 008000b8 bytes 8a721194
- 007fda3c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 008000bc ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fda3c bytes 082400b0
+ 008000bc bytes 082400d0
- 007fda40 ["COPY", "tmp:0:8", ["const:860:8"]]
- 007fda40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fda40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fda40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008000c0 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 008000c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008000c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008000c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fda40 bytes 08812191
+ 008000c0 bytes 08010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e49247267bcf17b53df2ef4e5bbe690c"></a>

### [`007fdb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdb18.md) → [`00800198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800198.md) FUN_00800198

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008001bc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fdb3c",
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
      "008001bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008001bc",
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

- 旧版 [`007fdb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdb18.md#insn-007fdb3c) · [`007fdb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdb18.md#insn-007fdb48)
- 新版 [`008001bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800198.md#insn-008001bc) · [`008001c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800198.md#insn-008001c8)

~~~diff
- 007fdb3c ["INT_ADD", "register:40f0:8", ["const:7fdb3c:8", "const:4:8"]]
- 007fdb3c ["CALL", null, ["ram:47b064:8"]]
+ 008001bc ["INT_ADD", "register:40f0:8", ["const:8001bc:8", "const:4:8"]]
+ 008001bc ["CALL", null, ["ram:47d294:8"]]
- 007fdb3c bytes 4af5f197
+ 008001bc bytes 36f4f197
- 007fdb48 ["INT_ADD", "register:40f0:8", ["const:7fdb48:8", "const:4:8"]]
- 007fdb48 ["CALL", null, ["callee:0047f374:8"]]
+ 008001c8 ["INT_ADD", "register:40f0:8", ["const:8001c8:8", "const:4:8"]]
+ 008001c8 ["CALL", null, ["callee:0047f374:8"]]
- 007fdb48 bytes 7ffdf197
+ 008001c8 bytes 6bfcf197
~~~


<a id="compare-8d2575e2a57bc7a502d2242fd8ffe67c"></a>

### [`007fdcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdcc4.md) → [`00800344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800344.md) FUN_00800344

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00800364",
      "incomplete_value": false,
      "site": "00800368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:380:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fdce4",
      "incomplete_value": false,
      "site": "007fdce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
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
      "00800368",
      "DATA",
      [
        "storage",
        "00c7e9e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00800368",
      "DATA",
      [
        "storage",
        "00c82380",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fdcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdcc4.md#insn-007fdcd8) · [`007fdce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdcc4.md#insn-007fdce0) · [`007fdce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdcc4.md#insn-007fdce4)
- 新版 [`00800358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800344.md#insn-00800358) · [`00800360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800344.md#insn-00800360) · [`00800364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800344.md#insn-00800364)

~~~diff
- 007fdcd8 ["INT_ADD", "register:40f0:8", ["const:7fdcd8:8", "const:4:8"]]
- 007fdcd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00800358 ["INT_ADD", "register:40f0:8", ["const:800358:8", "const:4:8"]]
+ 00800358 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fdcd8 bytes 3a6d1194
+ 00800358 bytes e2711194
- 007fdce0 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00800360 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fdce0 bytes 082400b0
+ 00800360 bytes 082400d0
- 007fdce4 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 007fdce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fdce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fdce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00800364 ["COPY", "tmp:0:8", ["const:380:8"]]
+ 00800364 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00800364 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00800364 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fdce4 bytes 08812791
+ 00800364 bytes 08010e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43e34283f519b19b4a48c175d4afed45"></a>

### [`007fde50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fde50.md) → [`008004d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008004d0.md) FUN_008004d0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008004f4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fde74",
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
      "008004f4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008004f4",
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

- 旧版 [`007fde74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fde50.md#insn-007fde74) · [`007fde80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fde50.md#insn-007fde80)
- 新版 [`008004f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008004d0.md#insn-008004f4) · [`00800500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008004d0.md#insn-00800500)

~~~diff
- 007fde74 ["INT_ADD", "register:40f0:8", ["const:7fde74:8", "const:4:8"]]
- 007fde74 ["CALL", null, ["ram:47b064:8"]]
+ 008004f4 ["INT_ADD", "register:40f0:8", ["const:8004f4:8", "const:4:8"]]
+ 008004f4 ["CALL", null, ["ram:47d294:8"]]
- 007fde74 bytes 7cf4f197
+ 008004f4 bytes 68f3f197
- 007fde80 ["INT_ADD", "register:40f0:8", ["const:7fde80:8", "const:4:8"]]
- 007fde80 ["CALL", null, ["callee:0047f374:8"]]
+ 00800500 ["INT_ADD", "register:40f0:8", ["const:800500:8", "const:4:8"]]
+ 00800500 ["CALL", null, ["callee:0047f374:8"]]
- 007fde80 bytes b1fcf197
+ 00800500 bytes 9dfbf197
~~~


<a id="compare-a23f8d5a050b296be476d7c93c0e5d38"></a>

### [`007fdf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdf1c.md) → [`0080059c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080059c.md) FUN_0080059c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008005c0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fdf40",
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
      "008005c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008005c0",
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

- 旧版 [`007fdf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdf1c.md#insn-007fdf40) · [`007fdf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdf1c.md#insn-007fdf4c)
- 新版 [`008005c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080059c.md#insn-008005c0) · [`008005cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080059c.md#insn-008005cc)

~~~diff
- 007fdf40 ["INT_ADD", "register:40f0:8", ["const:7fdf40:8", "const:4:8"]]
- 007fdf40 ["CALL", null, ["ram:47b064:8"]]
+ 008005c0 ["INT_ADD", "register:40f0:8", ["const:8005c0:8", "const:4:8"]]
+ 008005c0 ["CALL", null, ["ram:47d294:8"]]
- 007fdf40 bytes 49f4f197
+ 008005c0 bytes 35f3f197
- 007fdf4c ["INT_ADD", "register:40f0:8", ["const:7fdf4c:8", "const:4:8"]]
- 007fdf4c ["CALL", null, ["callee:0047f374:8"]]
+ 008005cc ["INT_ADD", "register:40f0:8", ["const:8005cc:8", "const:4:8"]]
+ 008005cc ["CALL", null, ["callee:0047f374:8"]]
- 007fdf4c bytes 7efcf197
+ 008005cc bytes 6afbf197
~~~


<a id="compare-1d54d157a1d879c1118cad0a887a63ed"></a>

### [`007fdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdfe8.md) → [`00800668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800668.md) FUN_00800668

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`007f0da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0da4.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`007f3414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3414.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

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
      "site": "00800690",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fe010",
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
      "00800690",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008006cc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007f0da4"
      ]
    ]
  ],
  "added": [
    [
      "00800690",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008006cc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007f3414"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdfe8.md#insn-007fe010) · [`007fe01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdfe8.md#insn-007fe01c) · [`007fe04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fd/007fdfe8.md#insn-007fe04c)
- 新版 [`00800690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800668.md#insn-00800690) · [`0080069c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800668.md#insn-0080069c) · [`008006cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800668.md#insn-008006cc)

~~~diff
- 007fe010 ["INT_ADD", "register:40f0:8", ["const:7fe010:8", "const:4:8"]]
- 007fe010 ["CALL", null, ["ram:47b064:8"]]
+ 00800690 ["INT_ADD", "register:40f0:8", ["const:800690:8", "const:4:8"]]
+ 00800690 ["CALL", null, ["ram:47d294:8"]]
- 007fe010 bytes 15f4f197
+ 00800690 bytes 01f3f197
- 007fe01c ["INT_ADD", "register:40f0:8", ["const:7fe01c:8", "const:4:8"]]
- 007fe01c ["CALL", null, ["callee:0047f374:8"]]
+ 0080069c ["INT_ADD", "register:40f0:8", ["const:80069c:8", "const:4:8"]]
+ 0080069c ["CALL", null, ["callee:0047f374:8"]]
- 007fe01c bytes 4afcf197
+ 0080069c bytes 36fbf197
- 007fe04c ["BRANCH", null, ["ram:7f0da4:8"]]
+ 008006cc ["BRANCH", null, ["ram:7f3414:8"]]
- 007fe04c bytes 56cbff17
+ 008006cc bytes 52cbff17
~~~


<a id="compare-04844cee97c33ab1e56a79ece155c376"></a>

### [`007fe0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe0d8.md) → [`00800758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800758.md) FUN_00800758

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`007f0da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0da4.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`007f3414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3414.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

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
      "site": "00800780",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fe100",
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
      "00800780",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008007bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007f0da4"
      ]
    ]
  ],
  "added": [
    [
      "00800780",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008007bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007f3414"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe0d8.md#insn-007fe100) · [`007fe10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe0d8.md#insn-007fe10c) · [`007fe13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe0d8.md#insn-007fe13c)
- 新版 [`00800780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800758.md#insn-00800780) · [`0080078c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800758.md#insn-0080078c) · [`008007bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800758.md#insn-008007bc)

~~~diff
- 007fe100 ["INT_ADD", "register:40f0:8", ["const:7fe100:8", "const:4:8"]]
- 007fe100 ["CALL", null, ["ram:47b064:8"]]
+ 00800780 ["INT_ADD", "register:40f0:8", ["const:800780:8", "const:4:8"]]
+ 00800780 ["CALL", null, ["ram:47d294:8"]]
- 007fe100 bytes d9f3f197
+ 00800780 bytes c5f2f197
- 007fe10c ["INT_ADD", "register:40f0:8", ["const:7fe10c:8", "const:4:8"]]
- 007fe10c ["CALL", null, ["callee:0047f374:8"]]
+ 0080078c ["INT_ADD", "register:40f0:8", ["const:80078c:8", "const:4:8"]]
+ 0080078c ["CALL", null, ["callee:0047f374:8"]]
- 007fe10c bytes 0efcf197
+ 0080078c bytes fafaf197
- 007fe13c ["BRANCH", null, ["ram:7f0da4:8"]]
+ 008007bc ["BRANCH", null, ["ram:7f3414:8"]]
- 007fe13c bytes 1acbff17
+ 008007bc bytes 16cbff17
~~~


<a id="compare-11f4402546cc0525a17555e24240b9a2"></a>

### [`007fe170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe170.md) → [`008007f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008007f0.md) FUN_008007f0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00800804",
      "incomplete_value": false,
      "site": "00800808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:600:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fe184",
      "incomplete_value": false,
      "site": "007fe188",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:c60:8"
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
      "00800808",
      "DATA",
      [
        "storage",
        "00c7ec60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00800808",
      "DATA",
      [
        "storage",
        "00c82600",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe170.md#insn-007fe17c) · [`007fe180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe170.md#insn-007fe180) · [`007fe184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe170.md#insn-007fe184)
- 新版 [`008007fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008007f0.md#insn-008007fc) · [`00800800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008007f0.md#insn-00800800) · [`00800804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008007f0.md#insn-00800804)

~~~diff
- 007fe17c ["INT_ADD", "register:40f0:8", ["const:7fe17c:8", "const:4:8"]]
- 007fe17c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008007fc ["INT_ADD", "register:40f0:8", ["const:8007fc:8", "const:4:8"]]
+ 008007fc ["CALL", null, ["callee:00c5cae0:8"]]
- 007fe17c bytes 116c1194
+ 008007fc bytes b9701194
- 007fe180 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00800800 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fe180 bytes 08240090
+ 00800800 bytes 082400d0
- 007fe184 ["COPY", "tmp:0:8", ["const:c60:8"]]
- 007fe184 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fe184 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fe184 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00800804 ["COPY", "tmp:0:8", ["const:600:8"]]
+ 00800804 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00800804 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00800804 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fe184 bytes 08813191
+ 00800804 bytes 08011891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c46a8772d7e5ee3633d0c988061f7dd6"></a>

### [`007fe1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe1ac.md) → [`0080082c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080082c.md) FUN_0080082c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 60.00% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe1d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00800854",
      "incomplete_value": false,
      "site": "0080085c",
      "value": [
        "leaf",
        "const:b:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00800850"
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
      "unmatched:007fe1d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00800850",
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

- 旧版 [`007fe1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe1ac.md#insn-007fe1d0) · [`007fe1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe1ac.md#insn-007fe1dc)
- 新版 [`0080085c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080082c.md#insn-0080085c) · [`00800850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/0080082c.md#insn-00800850)

~~~diff
- 007fe1d0 ["INT_ADD", "register:40f0:8", ["const:7fe1d0:8", "const:4:8"]]
- 007fe1d0 ["CALL", null, ["ram:47b064:8"]]
- 007fe1d0 bytes a5f3f197
- 007fe1dc ["INT_ADD", "register:40f0:8", ["const:7fe1dc:8", "const:4:8"]]
- 007fe1dc ["CALL", null, ["callee:0047f374:8"]]
+ 0080085c ["INT_ADD", "register:40f0:8", ["const:80085c:8", "const:4:8"]]
+ 0080085c ["CALL", null, ["callee:0047f374:8"]]
- 007fe1dc bytes dafbf197
+ 0080085c bytes c6faf197
+ 00800850 ["INT_ADD", "register:40f0:8", ["const:800850:8", "const:4:8"]]
+ 00800850 ["CALL", null, ["ram:47d294:8"]]
+ 00800850 bytes 91f2f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c16fd452c515e625884a93986260a206"></a>

### [`007fe220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe220.md) → [`008008a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008008a0.md) FUN_008008a0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008008c4",
      "incomplete_value": false,
      "site": "008008c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fe244",
      "incomplete_value": false,
      "site": "007fe248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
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
      "008008c8",
      "DATA",
      [
        "storage",
        "00c7ece0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008008c8",
      "DATA",
      [
        "storage",
        "00c82680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe220.md#insn-007fe234) · [`007fe240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe220.md#insn-007fe240) · [`007fe244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe220.md#insn-007fe244)
- 新版 [`008008b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008008a0.md#insn-008008b4) · [`008008c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008008a0.md#insn-008008c0) · [`008008c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/008008a0.md#insn-008008c4)

~~~diff
- 007fe234 ["INT_ADD", "register:40f0:8", ["const:7fe234:8", "const:4:8"]]
- 007fe234 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008008b4 ["INT_ADD", "register:40f0:8", ["const:8008b4:8", "const:4:8"]]
+ 008008b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fe234 bytes e36b1194
+ 008008b4 bytes 8b701194
- 007fe240 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 008008c0 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fe240 bytes 08240090
+ 008008c0 bytes 082400d0
- 007fe244 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 007fe244 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fe244 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fe244 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008008c4 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 008008c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008008c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008008c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fe244 bytes 08813391
+ 008008c4 bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd77582fa9c60de08ec71555c67999eb"></a>

### [`007fe420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe420.md) → [`00800aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800aa0.md) FUN_00800aa0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00800ac0",
      "incomplete_value": false,
      "site": "00800ac4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:700:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fe440",
      "incomplete_value": false,
      "site": "007fe444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00800ac4",
      "DATA",
      [
        "storage",
        "00c7ed60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00800ac4",
      "DATA",
      [
        "storage",
        "00c82700",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe420.md#insn-007fe434) · [`007fe43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe420.md#insn-007fe43c) · [`007fe440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe420.md#insn-007fe440)
- 新版 [`00800ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800aa0.md#insn-00800ab4) · [`00800abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800aa0.md#insn-00800abc) · [`00800ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800aa0.md#insn-00800ac0)

~~~diff
- 007fe434 ["INT_ADD", "register:40f0:8", ["const:7fe434:8", "const:4:8"]]
- 007fe434 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00800ab4 ["INT_ADD", "register:40f0:8", ["const:800ab4:8", "const:4:8"]]
+ 00800ab4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fe434 bytes 636b1194
+ 00800ab4 bytes 0b701194
- 007fe43c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00800abc ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fe43c bytes 08240090
+ 00800abc bytes 082400d0
- 007fe440 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 007fe440 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fe440 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fe440 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00800ac0 ["COPY", "tmp:0:8", ["const:700:8"]]
+ 00800ac0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00800ac0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00800ac0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fe440 bytes 08813591
+ 00800ac0 bytes 08011c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9eac822b919035868bf481ba5c86b5f5"></a>

### [`007fe478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md) → [`00800af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800af8.md) FUN_00800af8

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 12件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md) [`007fe6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6e4.md) [`007fe6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6e8.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0047f3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md) [`00800d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d64.md) [`00800d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d68.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.84% / 新版 76.84%

CFGの説明率　旧版 66.67% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe47c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe47c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe480"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007fe47c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007fe480",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007fe484",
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
      "00800afc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00800b00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00800b04",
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

- 旧版 [`007fe47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md#insn-007fe47c) · [`007fe480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md#insn-007fe480) · [`007fe484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md#insn-007fe484)

~~~diff
- 007fe47c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007fe47c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007fe47c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 007fe47c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007fe47c bytes fd7b06a9
- 007fe480 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:70:8"]]
- 007fe480 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 007fe480 bytes f53b00f9
- 007fe484 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007fe484 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007fe484 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 007fe484 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007fe484 bytes f44f08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-701ca2c6112d886e1b7105992bba895c"></a>

### [`007fe6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6cc.md) → [`00800d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d4c.md) FUN_00800d4c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00800d50",
      "incomplete_value": false,
      "site": "00800d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fe6d0",
      "incomplete_value": false,
      "site": "007fe6d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:dd0:8"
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
      "00800d54",
      "DATA",
      [
        "storage",
        "00c7edd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00800d54",
      "DATA",
      [
        "storage",
        "00c82770",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6cc.md#insn-007fe6cc) · [`007fe6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6cc.md#insn-007fe6d0)
- 新版 [`00800d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d4c.md#insn-00800d4c) · [`00800d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d4c.md#insn-00800d50)

~~~diff
- 007fe6cc ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00800d4c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fe6cc bytes 08240090
+ 00800d4c bytes 082400d0
- 007fe6d0 ["COPY", "tmp:0:8", ["const:dd0:8"]]
- 007fe6d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fe6d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fe6d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00800d50 ["COPY", "tmp:0:8", ["const:770:8"]]
+ 00800d50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00800d50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00800d50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fe6d0 bytes 08413791
+ 00800d50 bytes 08c11d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06ac1d561d595a1e5429f687659e1cd7"></a>

### [`007fe6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md) → [`00800d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d6c.md) FUN_00800d6c

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 23件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f4a8.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0059a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a46c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.00% / 新版 68.00%

CFGの説明率　旧版 23.91% / 新版 19.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 10件, `unresolved_store_alignment` 21件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe754"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe81c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007fe820"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00800dc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:007fe754",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "unmatched:007fe758",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a86070"
      ]
    ]
  ],
  "added": [
    [
      "00800dc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00800dd4",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "00800dd8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a893c8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fe754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md#insn-007fe754) · [`007fe81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md#insn-007fe81c) · [`007fe820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md#insn-007fe820)

~~~diff
- 007fe754 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 007fe754 ["COPY", "tmp:1:4", ["const:0:4"]]
- 007fe754 ["COPY", "tmp:2:4", ["tmp:1:4"]]
- 007fe754 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:2:2"]]
- 007fe754 bytes ff430079
- 007fe81c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 007fe81c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:8:8"]]
- 007fe81c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 007fe81c bytes e8230039
- 007fe820 ["COPY", "tmp:0:4", ["const:0:4"]]
- 007fe820 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 007fe820 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:17:8"]]
- 007fe820 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 007fe820 bytes ff5f0039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-053f6ece5de56dd48744472d4017904c"></a>

### [`007fed1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed1c.md) → [`0080139c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080139c.md) FUN_0080139c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008013b0",
      "incomplete_value": false,
      "site": "008013b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fed30",
      "incomplete_value": false,
      "site": "007fed34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:e40:8"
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
      "008013b4",
      "DATA",
      [
        "storage",
        "00c7ee40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008013b4",
      "DATA",
      [
        "storage",
        "00c827e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fed28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed1c.md#insn-007fed28) · [`007fed2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed1c.md#insn-007fed2c) · [`007fed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed1c.md#insn-007fed30)
- 新版 [`008013a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080139c.md#insn-008013a8) · [`008013ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080139c.md#insn-008013ac) · [`008013b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080139c.md#insn-008013b0)

~~~diff
- 007fed28 ["INT_ADD", "register:40f0:8", ["const:7fed28:8", "const:4:8"]]
- 007fed28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008013a8 ["INT_ADD", "register:40f0:8", ["const:8013a8:8", "const:4:8"]]
+ 008013a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fed28 bytes 26691194
+ 008013a8 bytes ce6d1194
- 007fed2c ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 008013ac ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fed2c bytes 08240090
+ 008013ac bytes 082400b0
- 007fed30 ["COPY", "tmp:0:8", ["const:e40:8"]]
- 007fed30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fed30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fed30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008013b0 ["COPY", "tmp:0:8", ["const:7e0:8"]]
+ 008013b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008013b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008013b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fed30 bytes 08013991
+ 008013b0 bytes 08811f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac95758fd52e17eb01087eab541c12fd"></a>

### [`007fed58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed58.md) → [`008013d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008013d8.md) FUN_008013d8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008013fc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fed7c",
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
      "008013fc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008013fc",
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

- 旧版 [`007fed7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed58.md#insn-007fed7c) · [`007fed88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fed58.md#insn-007fed88)
- 新版 [`008013fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008013d8.md#insn-008013fc) · [`00801408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008013d8.md#insn-00801408)

~~~diff
- 007fed7c ["INT_ADD", "register:40f0:8", ["const:7fed7c:8", "const:4:8"]]
- 007fed7c ["CALL", null, ["ram:47b064:8"]]
+ 008013fc ["INT_ADD", "register:40f0:8", ["const:8013fc:8", "const:4:8"]]
+ 008013fc ["CALL", null, ["ram:47d294:8"]]
- 007fed7c bytes baf0f197
+ 008013fc bytes a6eff197
- 007fed88 ["INT_ADD", "register:40f0:8", ["const:7fed88:8", "const:4:8"]]
- 007fed88 ["CALL", null, ["callee:0047f374:8"]]
+ 00801408 ["INT_ADD", "register:40f0:8", ["const:801408:8", "const:4:8"]]
+ 00801408 ["CALL", null, ["callee:0047f374:8"]]
- 007fed88 bytes eff8f197
+ 00801408 bytes dbf7f197
~~~


<a id="compare-07e955cadcd6ec607b8395f1e421b3e6"></a>

### [`007fedcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fedcc.md) → [`0080144c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080144c.md) FUN_0080144c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00801460",
      "incomplete_value": false,
      "site": "00801464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fede0",
      "incomplete_value": false,
      "site": "007fede4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:ec0:8"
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
      "00801464",
      "DATA",
      [
        "storage",
        "00c7eec0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00801464",
      "DATA",
      [
        "storage",
        "00c82860",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fedd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fedcc.md#insn-007fedd8) · [`007feddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fedcc.md#insn-007feddc) · [`007fede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fedcc.md#insn-007fede0)
- 新版 [`00801458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080144c.md#insn-00801458) · [`0080145c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080144c.md#insn-0080145c) · [`00801460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080144c.md#insn-00801460)

~~~diff
- 007fedd8 ["INT_ADD", "register:40f0:8", ["const:7fedd8:8", "const:4:8"]]
- 007fedd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00801458 ["INT_ADD", "register:40f0:8", ["const:801458:8", "const:4:8"]]
+ 00801458 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fedd8 bytes fa681194
+ 00801458 bytes a26d1194
- 007feddc ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 0080145c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007feddc bytes 08240090
+ 0080145c bytes 082400b0
- 007fede0 ["COPY", "tmp:0:8", ["const:ec0:8"]]
- 007fede0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fede0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fede0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00801460 ["COPY", "tmp:0:8", ["const:860:8"]]
+ 00801460 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00801460 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00801460 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fede0 bytes 08013b91
+ 00801460 bytes 08812191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efdc68d4ee0a23e57ab6b8a4ad1b2556"></a>

### [`007fee08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee08.md) → [`00801488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801488.md) FUN_00801488

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008014ac",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007fee2c",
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
      "008014ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008014ac",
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

- 旧版 [`007fee2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee08.md#insn-007fee2c) · [`007fee38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee08.md#insn-007fee38)
- 新版 [`008014ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801488.md#insn-008014ac) · [`008014b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801488.md#insn-008014b8)

~~~diff
- 007fee2c ["INT_ADD", "register:40f0:8", ["const:7fee2c:8", "const:4:8"]]
- 007fee2c ["CALL", null, ["ram:47b064:8"]]
+ 008014ac ["INT_ADD", "register:40f0:8", ["const:8014ac:8", "const:4:8"]]
+ 008014ac ["CALL", null, ["ram:47d294:8"]]
- 007fee2c bytes 8ef0f197
+ 008014ac bytes 7aeff197
- 007fee38 ["INT_ADD", "register:40f0:8", ["const:7fee38:8", "const:4:8"]]
- 007fee38 ["CALL", null, ["callee:0047f374:8"]]
+ 008014b8 ["INT_ADD", "register:40f0:8", ["const:8014b8:8", "const:4:8"]]
+ 008014b8 ["CALL", null, ["callee:0047f374:8"]]
- 007fee38 bytes c3f8f197
+ 008014b8 bytes aff7f197
~~~


<a id="compare-37fbadf60625bc3d61924ae29edc3066"></a>

### [`007fee7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee7c.md) → [`008014fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008014fc.md) FUN_008014fc

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0080151c",
      "incomplete_value": false,
      "site": "00801520",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fee9c",
      "incomplete_value": false,
      "site": "007feea0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:f60:8"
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
      "00801520",
      "DATA",
      [
        "storage",
        "00c7ef60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00801520",
      "DATA",
      [
        "storage",
        "00c82900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fee90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee7c.md#insn-007fee90) · [`007fee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee7c.md#insn-007fee98) · [`007fee9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fee7c.md#insn-007fee9c)
- 新版 [`00801510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008014fc.md#insn-00801510) · [`00801518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008014fc.md#insn-00801518) · [`0080151c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/008014fc.md#insn-0080151c)

~~~diff
- 007fee90 ["INT_ADD", "register:40f0:8", ["const:7fee90:8", "const:4:8"]]
- 007fee90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00801510 ["INT_ADD", "register:40f0:8", ["const:801510:8", "const:4:8"]]
+ 00801510 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fee90 bytes cc681194
+ 00801510 bytes 746d1194
- 007fee98 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00801518 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fee98 bytes 08240090
+ 00801518 bytes 082400b0
- 007fee9c ["COPY", "tmp:0:8", ["const:f60:8"]]
- 007fee9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fee9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fee9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0080151c ["COPY", "tmp:0:8", ["const:900:8"]]
+ 0080151c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0080151c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0080151c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fee9c bytes 08813d91
+ 0080151c bytes 08012491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93129e495036705117a1941464e8c0bf"></a>

### [`007fefb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fefb0.md) → [`00801630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801630.md) FUN_00801630

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00801644",
      "incomplete_value": false,
      "site": "00801648",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:980:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fefc4",
      "incomplete_value": false,
      "site": "007fefc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7e000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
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
      "00801648",
      "DATA",
      [
        "storage",
        "00c7efe0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00801648",
      "DATA",
      [
        "storage",
        "00c82980",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fefbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fefb0.md#insn-007fefbc) · [`007fefc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fefb0.md#insn-007fefc0) · [`007fefc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fefb0.md#insn-007fefc4)
- 新版 [`0080163c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801630.md#insn-0080163c) · [`00801640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801630.md#insn-00801640) · [`00801644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801630.md#insn-00801644)

~~~diff
- 007fefbc ["INT_ADD", "register:40f0:8", ["const:7fefbc:8", "const:4:8"]]
- 007fefbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0080163c ["INT_ADD", "register:40f0:8", ["const:80163c:8", "const:4:8"]]
+ 0080163c ["CALL", null, ["callee:00c5cae0:8"]]
- 007fefbc bytes 81681194
+ 0080163c bytes 296d1194
- 007fefc0 ["COPY", "register:4040:8", ["const:c7e000:8"]]
+ 00801640 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fefc0 bytes 08240090
+ 00801640 bytes 082400b0
- 007fefc4 ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 007fefc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fefc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fefc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00801644 ["COPY", "tmp:0:8", ["const:980:8"]]
+ 00801644 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00801644 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00801644 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fefc4 bytes 08813f91
+ 00801644 bytes 08012691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9e14264ac31961ed924282381638121"></a>

### [`007ff1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1a4.md) → [`00801824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801824.md) FUN_00801824

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00801844",
      "incomplete_value": false,
      "site": "00801848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:a80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ff1c4",
      "incomplete_value": false,
      "site": "007ff1c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:e0:8"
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
      "00801848",
      "DATA",
      [
        "storage",
        "00c7f0e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00801848",
      "DATA",
      [
        "storage",
        "00c82a80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ff1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1a4.md#insn-007ff1b8) · [`007ff1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1a4.md#insn-007ff1c0) · [`007ff1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1a4.md#insn-007ff1c4)
- 新版 [`00801838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801824.md#insn-00801838) · [`00801840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801824.md#insn-00801840) · [`00801844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801824.md#insn-00801844)

~~~diff
- 007ff1b8 ["INT_ADD", "register:40f0:8", ["const:7ff1b8:8", "const:4:8"]]
- 007ff1b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00801838 ["INT_ADD", "register:40f0:8", ["const:801838:8", "const:4:8"]]
+ 00801838 ["CALL", null, ["callee:00c5cae0:8"]]
- 007ff1b8 bytes 02681194
+ 00801838 bytes aa6c1194
- 007ff1c0 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00801840 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007ff1c0 bytes 08240090
+ 00801840 bytes 082400b0
- 007ff1c4 ["COPY", "tmp:0:8", ["const:e0:8"]]
- 007ff1c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007ff1c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007ff1c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00801844 ["COPY", "tmp:0:8", ["const:a80:8"]]
+ 00801844 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00801844 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00801844 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007ff1c4 bytes 08810391
+ 00801844 bytes 08012a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-deff86d6c66f50522de8354727b57a38"></a>

### [`007ff1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1fc.md) → [`0080187c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080187c.md) FUN_0080187c

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 17件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ada4.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046bbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046bbfc.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.43% / 新版 88.43%

CFGの説明率　旧版 39.13% / 新版 26.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 15件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff324"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008019a4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "008018d8",
      "incomplete_value": true,
      "site": "008018d8",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ff258",
      "incomplete_value": true,
      "site": "007ff258",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008018d4",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "008018e0",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008018e8",
      "PARAM",
      [
        "storage",
        "00c72cc0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "008018d4",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008018e0",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008018e8",
      "PARAM",
      [
        "storage",
        "00c765e0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ff270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1fc.md#insn-007ff270) · [`007ff29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1fc.md#insn-007ff29c) · [`007ff324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff1fc.md#insn-007ff324)
- 新版 [`008018f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080187c.md#insn-008018f0) · [`0080191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/0080187c.md#insn-0080191c)

~~~diff
- 007ff270 ["INT_ADD", "register:40f0:8", ["const:7ff270:8", "const:4:8"]]
- 007ff270 ["CALL", null, ["callee:00c5d260:8"]]
+ 008018f0 ["INT_ADD", "register:40f0:8", ["const:8018f0:8", "const:4:8"]]
+ 008018f0 ["CALL", null, ["callee:00c5d260:8"]]
- 007ff270 bytes b4691194
+ 008018f0 bytes 5c6e1194
- 007ff29c ["INT_ADD", "register:40f0:8", ["const:7ff29c:8", "const:4:8"]]
- 007ff29c ["CALL", null, ["callee:0064fa8c:8"]]
+ 0080191c ["INT_ADD", "register:40f0:8", ["const:80191c:8", "const:4:8"]]
+ 0080191c ["CALL", null, ["callee:0064fa8c:8"]]
- 007ff29c bytes e939f997
+ 0080191c bytes 5c38f997
- 007ff324 ["COPY", "tmp:0:8", ["register:8:8"]]
- 007ff324 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 007ff324 bytes f70300f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2b06a95497ef84517e644dfacddb87d"></a>

### [`007ff6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6b8.md) → [`00801d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801d38.md) FUN_00801d38

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00801d44",
      "incomplete_value": false,
      "site": "00801d48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ff6c4",
      "incomplete_value": false,
      "site": "007ff6c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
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
      "00801d48",
      "DATA",
      [
        "storage",
        "00c7f1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00801d48",
      "DATA",
      [
        "storage",
        "00c82b80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ff6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6b8.md#insn-007ff6c0) · [`007ff6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6b8.md#insn-007ff6c4)
- 新版 [`00801d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801d38.md#insn-00801d40) · [`00801d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801d38.md#insn-00801d44)

~~~diff
- 007ff6c0 ["COPY", "register:4048:8", ["const:c7f000:8"]]
+ 00801d40 ["COPY", "register:4048:8", ["const:c82000:8"]]
- 007ff6c0 bytes 09240090
+ 00801d40 bytes 092400b0
- 007ff6c4 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 007ff6c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 007ff6c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 007ff6c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00801d44 ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 00801d44 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00801d44 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00801d44 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 007ff6c4 bytes 29810791
+ 00801d44 bytes 29012e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-373b1ccbe7b8e717179a5350d48cc16b"></a>

### [`007ff6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6dc.md) → [`00801d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801d5c.md) FUN_00801d5c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff6e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff6f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff6f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ff6e8",
      "DATA",
      [
        "storage",
        "00c7f1e0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007ff6ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00801d98"
      ]
    ],
    [
      "unmatched:007ff6f0",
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
      "00801d68",
      "DATA",
      [
        "storage",
        "00c82b80",
        null,
        "undefined *"
      ]
    ],
    [
      "00801d6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00801d98"
      ]
    ],
    [
      "00801d70",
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

- 旧版 [`007ff6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6dc.md#insn-007ff6e8) · [`007ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6dc.md#insn-007ff6ec) · [`007ff6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff6dc.md#insn-007ff6f0)

~~~diff
- 007ff6e8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 007ff6e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 007ff6e8 bytes 090000f9
- 007ff6ec ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 007ff6ec ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 007ff6ec bytes 680100b4
- 007ff6f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007ff6f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007ff6f0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 007ff6f0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007ff6f0 bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25c8445d3cec7b9a0013fbe63b8d6320"></a>

### [`007ff71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff71c.md) → [`00801d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801d9c.md) FUN_00801d9c

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff71c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff71c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff720"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ff71c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:007ff720",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007ff724",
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
      "00801d9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00801da0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00801da4",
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

- 旧版 [`007ff71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff71c.md#insn-007ff71c) · [`007ff720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff71c.md#insn-007ff720) · [`007ff724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff71c.md#insn-007ff724)

~~~diff
- 007ff71c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007ff71c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007ff71c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 007ff71c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007ff71c bytes fd7bbca9
- 007ff720 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007ff720 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 007ff720 bytes f70b00f9
- 007ff724 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 007ff724 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007ff724 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007ff724 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007ff724 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05735bc00890aa6d0e260759d74c0d19"></a>

### [`007ff7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff7e0.md) → [`00801e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801e60.md) FUN_00801e60

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff800"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff818"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ff818"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ff818",
      "DATA",
      [
        "storage",
        "00c7f1e0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007ff820",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00801ecc"
      ]
    ],
    [
      "00801ea4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007ff868"
      ]
    ]
  ],
  "added": [
    [
      "00801e98",
      "DATA",
      [
        "storage",
        "00c82b80",
        null,
        "undefined *"
      ]
    ],
    [
      "00801ea0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00801ecc"
      ]
    ],
    [
      "00801ea4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00801ee8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ff800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff7e0.md#insn-007ff800) · [`007ff818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff7e0.md#insn-007ff818) · [`007ff820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff7e0.md#insn-007ff820)

~~~diff
- 007ff800 ["COPY", "tmp:0:8", ["const:0:8"]]
- 007ff800 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 007ff800 ["INT_ADD", "register:40a8:8", ["register:40a8:8", "const:10:8"]]
- 007ff800 ["STORE", null, ["const:1b1:8", "register:40a8:8", "tmp:1:8"]]
- 007ff800 bytes bf0e01f8
- 007ff818 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 007ff818 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 007ff818 ["COPY", "tmp:2:8", ["register:4008:8"]]
- 007ff818 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007ff818 bytes 2a2000a9
- 007ff820 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 007ff820 bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30312833e9705af15c6f3f649d682547"></a>

### [`007ff890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff890.md) → [`00801f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801f10.md) FUN_00801f10

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007ff898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007ff890.md#insn-007ff898)
- 新版 [`00801f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00801/00801f10.md#insn-00801f18)

~~~diff
- 007ff898 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 007ff898 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00801f18 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00801f18 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 007ff898 bytes 600000b4
+ 00801f18 bytes 600000b4
~~~


<a id="compare-f759e0b84f8fdfe83140ee24de36d8c6"></a>

### [`007fffc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007fffc8.md) → [`00802648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802648.md) FUN_00802648

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0080265c",
      "incomplete_value": false,
      "site": "00802660",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007fffdc",
      "incomplete_value": false,
      "site": "007fffe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:250:8"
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
      "00802660",
      "DATA",
      [
        "storage",
        "00c7f250",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00802660",
      "DATA",
      [
        "storage",
        "00c82bf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007fffd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007fffc8.md#insn-007fffd4) · [`007fffd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007fffc8.md#insn-007fffd8) · [`007fffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ff/007fffc8.md#insn-007fffdc)
- 新版 [`00802654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802648.md#insn-00802654) · [`00802658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802648.md#insn-00802658) · [`0080265c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802648.md#insn-0080265c)

~~~diff
- 007fffd4 ["INT_ADD", "register:40f0:8", ["const:7fffd4:8", "const:4:8"]]
- 007fffd4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00802654 ["INT_ADD", "register:40f0:8", ["const:802654:8", "const:4:8"]]
+ 00802654 ["CALL", null, ["callee:00c5cae0:8"]]
- 007fffd4 bytes 7b641194
+ 00802654 bytes 23691194
- 007fffd8 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00802658 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 007fffd8 bytes 08240090
+ 00802658 bytes 08240090
- 007fffdc ["COPY", "tmp:0:8", ["const:250:8"]]
- 007fffdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007fffdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007fffdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0080265c ["COPY", "tmp:0:8", ["const:bf0:8"]]
+ 0080265c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0080265c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0080265c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007fffdc bytes 08410991
+ 0080265c bytes 08c12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d595045a5ab24e2b9ad8017296bb42f8"></a>

### [`00800048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800048.md) → [`008026c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/008026c8.md) FUN_008026c8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800060"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008026e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008026d0",
      "incomplete_value": false,
      "site": "008026d4",
      "value": [
        "leaf",
        "const:10:8"
      ]
    },
    "old": null,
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
      "unmatched:00800060",
      "DATA",
      [
        "storage",
        "00c7f2d0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00800064",
      "DATA",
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
      "008026e0",
      "DATA",
      [
        "storage",
        "00c82c70",
        null,
        "undefined *"
      ]
    ],
    [
      "008026e4",
      "DATA",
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

- 旧版 [`00800054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800048.md#insn-00800054) · [`00800060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800048.md#insn-00800060) · [`00800068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800048.md#insn-00800068)
- 新版 [`008026d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/008026c8.md#insn-008026d4)

~~~diff
- 00800054 ["INT_ADD", "register:40f0:8", ["const:800054:8", "const:4:8"]]
- 00800054 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008026d4 ["INT_ADD", "register:40f0:8", ["const:8026d4:8", "const:4:8"]]
+ 008026d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00800054 bytes 5b641194
+ 008026d4 bytes 03691194
- 00800060 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00800060 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00800060 bytes 080000f9
- 00800068 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00800068 ["RETURN", null, ["register:0:8"]]
- 00800068 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1e9c98aaf0d63686fd11cc3caa7c4ea"></a>

### [`008000c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008000c4.md) → [`00802744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802744.md) FUN_00802744

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00802750",
      "incomplete_value": false,
      "site": "00802754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008000d0",
      "incomplete_value": false,
      "site": "008000d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:360:8"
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
      "00802754",
      "DATA",
      [
        "storage",
        "00c7f360",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00802754",
      "DATA",
      [
        "storage",
        "00c82d00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008000cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008000c4.md#insn-008000cc) · [`008000d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008000c4.md#insn-008000d0)
- 新版 [`0080274c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802744.md#insn-0080274c) · [`00802750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802744.md#insn-00802750)

~~~diff
- 008000cc ["COPY", "register:4048:8", ["const:c7f000:8"]]
+ 0080274c ["COPY", "register:4048:8", ["const:c82000:8"]]
- 008000cc bytes e92300f0
+ 0080274c bytes 09240090
- 008000d0 ["COPY", "tmp:0:8", ["const:360:8"]]
- 008000d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008000d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008000d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00802750 ["COPY", "tmp:0:8", ["const:d00:8"]]
+ 00802750 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00802750 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00802750 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008000d0 bytes 29810d91
+ 00802750 bytes 29013491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc3e8957e595a24ebb54a6285f0453dc"></a>

### [`00800278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800278.md) → [`008028f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/008028f8.md) FUN_008028f8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00800280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800278.md#insn-00800280)
- 新版 [`00802900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/008028f8.md#insn-00802900)

~~~diff
- 00800280 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00800280 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00802900 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00802900 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00800280 bytes 600000b4
+ 00802900 bytes 600000b4
~~~


<a id="compare-a5b963f906dcf482a92932c22e9256ed"></a>

### [`00800290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800290.md) → [`00802910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802910.md) FUN_00802910

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`007ca218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ca/007ca218.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007cd07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cd/007cd07c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00800294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800290.md#insn-00800294) · [`008002b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800290.md#insn-008002b0)
- 新版 [`00802914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802910.md#insn-00802914) · [`00802930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802910.md#insn-00802930)

~~~diff
- 00800294 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00800294 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00802914 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00802914 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00800294 bytes 680100b4
+ 00802914 bytes 680100b4
- 008002b0 ["INT_ADD", "register:40f0:8", ["const:8002b0:8", "const:4:8"]]
- 008002b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00802930 ["INT_ADD", "register:40f0:8", ["const:802930:8", "const:4:8"]]
+ 00802930 ["CALL", null, ["callee:00c5cb00:8"]]
- 008002b0 bytes cc631194
+ 00802930 bytes 74681194
~~~


<a id="compare-c60e91d91a932d578c38d06ea6f414ee"></a>

### [`008003d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008003d0.md) → [`00802a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802a50.md) FUN_00802a50

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00802a70",
      "incomplete_value": false,
      "site": "00802a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008003f0",
      "incomplete_value": false,
      "site": "008003f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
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
      "00802a74",
      "DATA",
      [
        "storage",
        "00c7f3e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00802a74",
      "DATA",
      [
        "storage",
        "00c82d80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008003e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008003d0.md#insn-008003e4) · [`008003ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008003d0.md#insn-008003ec) · [`008003f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008003d0.md#insn-008003f0)
- 新版 [`00802a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802a50.md#insn-00802a64) · [`00802a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802a50.md#insn-00802a6c) · [`00802a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802a50.md#insn-00802a70)

~~~diff
- 008003e4 ["INT_ADD", "register:40f0:8", ["const:8003e4:8", "const:4:8"]]
- 008003e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00802a64 ["INT_ADD", "register:40f0:8", ["const:802a64:8", "const:4:8"]]
+ 00802a64 ["CALL", null, ["callee:00c5cae0:8"]]
- 008003e4 bytes 77631194
+ 00802a64 bytes 1f681194
- 008003ec ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00802a6c ["COPY", "register:4040:8", ["const:c82000:8"]]
- 008003ec bytes e82300f0
+ 00802a6c bytes 08240090
- 008003f0 ["COPY", "tmp:0:8", ["const:3e0:8"]]
- 008003f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008003f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008003f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00802a70 ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 00802a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00802a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00802a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008003f0 bytes 08810f91
+ 00802a70 bytes 08013691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8266439a551307b938df4728bc6cf13"></a>

### [`00800668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800668.md) → [`00802ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802ce8.md) FUN_00802ce8

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00802d08",
      "incomplete_value": false,
      "site": "00802d0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800688",
      "incomplete_value": false,
      "site": "0080068c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:450:8"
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
      "00802d0c",
      "DATA",
      [
        "storage",
        "00c7f450",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00802d0c",
      "DATA",
      [
        "storage",
        "00c82df0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0080067c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800668.md#insn-0080067c) · [`00800684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800668.md#insn-00800684) · [`00800688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800668.md#insn-00800688)
- 新版 [`00802cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802ce8.md#insn-00802cfc) · [`00802d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802ce8.md#insn-00802d04) · [`00802d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802ce8.md#insn-00802d08)

~~~diff
- 0080067c ["INT_ADD", "register:40f0:8", ["const:80067c:8", "const:4:8"]]
- 0080067c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00802cfc ["INT_ADD", "register:40f0:8", ["const:802cfc:8", "const:4:8"]]
+ 00802cfc ["CALL", null, ["callee:00c5cae0:8"]]
- 0080067c bytes d1621194
+ 00802cfc bytes 79671194
- 00800684 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00802d04 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 00800684 bytes e82300f0
+ 00802d04 bytes 08240090
- 00800688 ["COPY", "tmp:0:8", ["const:450:8"]]
- 00800688 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00800688 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00800688 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00802d08 ["COPY", "tmp:0:8", ["const:df0:8"]]
+ 00802d08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00802d08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00802d08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00800688 bytes 08411191
+ 00802d08 bytes 08c13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f94f18a9f71479e029f6e42437d8622"></a>

### [`008006c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008006c0.md) → [`00802d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802d40.md) FUN_00802d40

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "00802d64",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008006e4",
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
      "00802d64",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00802d64",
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

- 旧版 [`008006e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008006c0.md#insn-008006e4) · [`008006f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/008006c0.md#insn-008006f0)
- 新版 [`00802d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802d40.md#insn-00802d64) · [`00802d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802d40.md#insn-00802d70)

~~~diff
- 008006e4 ["INT_ADD", "register:40f0:8", ["const:8006e4:8", "const:4:8"]]
- 008006e4 ["CALL", null, ["ram:47b064:8"]]
+ 00802d64 ["INT_ADD", "register:40f0:8", ["const:802d64:8", "const:4:8"]]
+ 00802d64 ["CALL", null, ["ram:47d294:8"]]
- 008006e4 bytes 60eaf197
+ 00802d64 bytes 4ce9f197
- 008006f0 ["INT_ADD", "register:40f0:8", ["const:8006f0:8", "const:4:8"]]
- 008006f0 ["CALL", null, ["callee:0047f374:8"]]
+ 00802d70 ["INT_ADD", "register:40f0:8", ["const:802d70:8", "const:4:8"]]
+ 00802d70 ["CALL", null, ["callee:0047f374:8"]]
- 008006f0 bytes 95f2f197
+ 00802d70 bytes 81f1f197
~~~


<a id="compare-0f3808883c810fb2aa7ec1eb2642c356"></a>

### [`00800734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800734.md) → [`00802db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802db4.md) FUN_00802db4

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00802dd4",
      "incomplete_value": false,
      "site": "00802dd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:e80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800754",
      "incomplete_value": false,
      "site": "00800758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:4e0:8"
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
      "00802dd8",
      "DATA",
      [
        "storage",
        "00c7f4e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00802dd8",
      "DATA",
      [
        "storage",
        "00c82e80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800734.md#insn-00800748) · [`00800750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800734.md#insn-00800750) · [`00800754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800734.md#insn-00800754)
- 新版 [`00802dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802db4.md#insn-00802dc8) · [`00802dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802db4.md#insn-00802dd0) · [`00802dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802db4.md#insn-00802dd4)

~~~diff
- 00800748 ["INT_ADD", "register:40f0:8", ["const:800748:8", "const:4:8"]]
- 00800748 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00802dc8 ["INT_ADD", "register:40f0:8", ["const:802dc8:8", "const:4:8"]]
+ 00802dc8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00800748 bytes 9e621194
+ 00802dc8 bytes 46671194
- 00800750 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00802dd0 ["COPY", "register:4040:8", ["const:c82000:8"]]
- 00800750 bytes e82300f0
+ 00802dd0 bytes 08240090
- 00800754 ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 00800754 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00800754 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00800754 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00802dd4 ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 00802dd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00802dd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00802dd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00800754 bytes 08811391
+ 00802dd4 bytes 08013a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5feabc18666fff1361a5aab15a111654"></a>

### [`0080078c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/0080078c.md) → [`00802e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802e0c.md) FUN_00802e0c

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00800994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800994.md) [`00800998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800998.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00803014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803014.md) [`00803018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803018.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.05% / 新版 82.05%

CFGの説明率　旧版 40.00% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008007a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0080082c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0080082c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008007a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008007bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00802e60"
      ]
    ],
    [
      "00802e44",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00802e28",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00802e3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00802e60"
      ]
    ],
    [
      "00802e44",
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

- 旧版 [`008007a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/0080078c.md#insn-008007a8) · [`008007bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/0080078c.md#insn-008007bc) · [`008007c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/0080078c.md#insn-008007c4)
- 新版 [`00802e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00802/00802e0c.md#insn-00802e44)

~~~diff
- 008007a8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008007a8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008007a8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008007a8 bytes a8831ff8
- 008007bc ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 008007bc bytes 20010054
- 008007c4 ["INT_ADD", "register:40f0:8", ["const:8007c4:8", "const:4:8"]]
- 008007c4 ["CALL", null, ["ram:47b064:8"]]
+ 00802e44 ["INT_ADD", "register:40f0:8", ["const:802e44:8", "const:4:8"]]
+ 00802e44 ["CALL", null, ["ram:47d294:8"]]
- 008007c4 bytes 28eaf197
+ 00802e44 bytes 14e9f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfdbad6b286b2a9392ab0808f2c39985"></a>

### [`00800980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800980.md) → [`00803000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803000.md) FUN_00803000

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0080300c",
      "incomplete_value": false,
      "site": "0080300c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0080098c",
      "incomplete_value": false,
      "site": "0080098c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:550:8"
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
      "0080300c",
      "DATA",
      [
        "storage",
        "00c7f550",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0080300c",
      "DATA",
      [
        "storage",
        "00c82ef0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800980.md#insn-00800984) · [`00800988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800980.md#insn-00800988)
- 新版 [`00803004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803000.md#insn-00803004) · [`00803008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803000.md#insn-00803008)

~~~diff
- 00800984 ["COPY", "register:4048:8", ["const:c7f000:8"]]
+ 00803004 ["COPY", "register:4048:8", ["const:c82000:8"]]
- 00800984 bytes e92300f0
+ 00803004 bytes e92300f0
- 00800988 ["COPY", "tmp:0:8", ["const:550:8"]]
- 00800988 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00800988 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00800988 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00803008 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 00803008 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00803008 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00803008 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00800988 bytes 29411591
+ 00803008 bytes 29c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b9ef23dee78c15dc3274942801566ba"></a>

### [`00800b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b00.md) → [`00803180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803180.md) FUN_00803180

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00803188",
      "incomplete_value": false,
      "site": "0080318c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c83000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800b08",
      "incomplete_value": false,
      "site": "00800b0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:660:8"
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
      "0080318c",
      "DATA",
      [
        "storage",
        "00c7f660",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0080318c",
      "DATA",
      [
        "storage",
        "00c83000",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b00.md#insn-00800b04) · [`00800b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b00.md#insn-00800b08)
- 新版 [`00803184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803180.md#insn-00803184) · [`00803188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803180.md#insn-00803188)

~~~diff
- 00800b04 ["COPY", "register:4048:8", ["const:c7f000:8"]]
+ 00803184 ["COPY", "register:4048:8", ["const:c83000:8"]]
- 00800b04 bytes e92300f0
+ 00803184 bytes 09240090
- 00800b08 ["COPY", "tmp:0:8", ["const:660:8"]]
- 00800b08 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00800b08 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00800b08 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00803188 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 00803188 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00803188 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00803188 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00800b08 bytes 29811991
+ 00803188 bytes 29010091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-142df91bf9626597279cd75c4d013254"></a>

### [`00800b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b20.md) → [`008031a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008031a0.md) FUN_008031a0

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008031a8",
      "incomplete_value": false,
      "site": "008031ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c83000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800b28",
      "incomplete_value": false,
      "site": "00800b2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:660:8"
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
      "008031ac",
      "DATA",
      [
        "storage",
        "00c7f660",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008031ac",
      "DATA",
      [
        "storage",
        "00c83000",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b20.md#insn-00800b24) · [`00800b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b20.md#insn-00800b28) · [`00800b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800b20.md#insn-00800b4c)
- 新版 [`008031a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008031a0.md#insn-008031a4) · [`008031a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008031a0.md#insn-008031a8) · [`008031cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008031a0.md#insn-008031cc)

~~~diff
- 00800b24 ["COPY", "register:4048:8", ["const:c7f000:8"]]
+ 008031a4 ["COPY", "register:4048:8", ["const:c83000:8"]]
- 00800b24 bytes e92300f0
+ 008031a4 bytes 09240090
- 00800b28 ["COPY", "tmp:0:8", ["const:660:8"]]
- 00800b28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00800b28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00800b28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008031a8 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 008031a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008031a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008031a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00800b28 bytes 29811991
+ 008031a8 bytes 29010091
- 00800b4c ["INT_ADD", "register:40f0:8", ["const:800b4c:8", "const:4:8"]]
- 00800b4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 008031cc ["INT_ADD", "register:40f0:8", ["const:8031cc:8", "const:4:8"]]
+ 008031cc ["CALL", null, ["callee:00c5cb00:8"]]
- 00800b4c bytes a5611194
+ 008031cc bytes 4d661194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d207f85ed74693bda5888ccc58132dfb"></a>

### [`00800be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800be4.md) → [`00803264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803264.md) FUN_00803264

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00803268",
      "incomplete_value": false,
      "site": "0080326c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c83000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800be8",
      "incomplete_value": false,
      "site": "00800bec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:660:8"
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
      "0080326c",
      "DATA",
      [
        "storage",
        "00c7f660",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0080326c",
      "DATA",
      [
        "storage",
        "00c83000",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800be4.md#insn-00800be4) · [`00800be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800be4.md#insn-00800be8)
- 新版 [`00803264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803264.md#insn-00803264) · [`00803268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803264.md#insn-00803268)

~~~diff
- 00800be4 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00803264 ["COPY", "register:4040:8", ["const:c83000:8"]]
- 00800be4 bytes e82300f0
+ 00803264 bytes 08240090
- 00800be8 ["COPY", "tmp:0:8", ["const:660:8"]]
- 00800be8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00800be8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00800be8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00803268 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 00803268 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00803268 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00803268 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00800be8 bytes 08811991
+ 00803268 bytes 08010091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db76951c132e7f2cbe6dd0c6f479985d"></a>

### [`00800c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c78.md) → [`008032f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008032f8.md) FUN_008032f8

採用 · 移動量 `+0x2680` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00800ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ef0.md) [`00800ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ef4.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00803570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803570.md) [`00803574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803574.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.39% / 新版 87.39%

CFGの説明率　旧版 74.19% / 新版 79.31%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_destination` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800d4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800d54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00803414",
      "incomplete_value": true,
      "site": "00803414",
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
            "const:33a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800d94",
      "incomplete_value": true,
      "site": "00800d94",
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
            "const:3398:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00800ccc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00803368",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:00800d4c",
      "DATA",
      [
        "storage",
        "00c7f6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0080334c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00803368",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008033cc",
      "DATA",
      [
        "storage",
        "00c83070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c78.md#insn-00800ccc) · [`00800ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c78.md#insn-00800ce8) · [`00800d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c78.md#insn-00800d4c)
- 新版 [`00803368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008032f8.md#insn-00803368)

~~~diff
- 00800ccc ["INT_ADD", "register:40f0:8", ["const:800ccc:8", "const:4:8"]]
- 00800ccc ["CALL", null, ["ram:47b064:8"]]
- 00800ccc bytes e6e8f197
- 00800ce8 ["INT_ADD", "register:40f0:8", ["const:800ce8:8", "const:4:8"]]
- 00800ce8 ["CALL", null, ["ram:47b064:8"]]
+ 00803368 ["INT_ADD", "register:40f0:8", ["const:803368:8", "const:4:8"]]
+ 00803368 ["CALL", null, ["ram:47d294:8"]]
- 00800ce8 bytes dfe8f197
+ 00803368 bytes cbe7f197
- 00800d4c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00800d4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00800d4c bytes e81300f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0301e34827c43de11ea5dbbcf17b46d0"></a>

### [`00800ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ebc.md) → [`0080353c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/0080353c.md) FUN_0080353c

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00803550",
      "incomplete_value": false,
      "site": "00803554",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c83000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800ed0",
      "incomplete_value": false,
      "site": "00800ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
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
      "00803554",
      "DATA",
      [
        "storage",
        "00c7f6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00803554",
      "DATA",
      [
        "storage",
        "00c83070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ebc.md#insn-00800ec8) · [`00800ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ebc.md#insn-00800ecc) · [`00800ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ebc.md#insn-00800ed0)
- 新版 [`00803548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/0080353c.md#insn-00803548) · [`0080354c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/0080353c.md#insn-0080354c) · [`00803550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/0080353c.md#insn-00803550)

~~~diff
- 00800ec8 ["INT_ADD", "register:40f0:8", ["const:800ec8:8", "const:4:8"]]
- 00800ec8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00803548 ["INT_ADD", "register:40f0:8", ["const:803548:8", "const:4:8"]]
+ 00803548 ["CALL", null, ["callee:00c5cae0:8"]]
- 00800ec8 bytes be601194
+ 00803548 bytes 66651194
- 00800ecc ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 0080354c ["COPY", "register:4040:8", ["const:c83000:8"]]
- 00800ecc bytes e82300f0
+ 0080354c bytes 08240090
- 00800ed0 ["COPY", "tmp:0:8", ["const:6d0:8"]]
- 00800ed0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00800ed0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00800ed0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00803550 ["COPY", "tmp:0:8", ["const:70:8"]]
+ 00803550 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00803550 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00803550 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00800ed0 bytes 08411b91
+ 00803550 bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a78dd1b96b26fc3590858704068efa5"></a>

### [`00800ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ee0.md) → [`00803560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803560.md) FUN_00803560

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00803564",
      "incomplete_value": false,
      "site": "00803568",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c83000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00800ee4",
      "incomplete_value": false,
      "site": "00800ee8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c7f000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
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
      "00803568",
      "DATA",
      [
        "storage",
        "00c7f6d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00803568",
      "DATA",
      [
        "storage",
        "00c83070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00800ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ee0.md#insn-00800ee0) · [`00800ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800ee0.md#insn-00800ee4)
- 新版 [`00803560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803560.md#insn-00803560) · [`00803564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803560.md#insn-00803564)

~~~diff
- 00800ee0 ["COPY", "register:4040:8", ["const:c7f000:8"]]
+ 00803560 ["COPY", "register:4040:8", ["const:c83000:8"]]
- 00800ee0 bytes e82300f0
+ 00803560 bytes 08240090
- 00800ee4 ["COPY", "tmp:0:8", ["const:6d0:8"]]
- 00800ee4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00800ee4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00800ee4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00803564 ["COPY", "tmp:0:8", ["const:70:8"]]
+ 00803564 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00803564 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00803564 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00800ee4 bytes 08411b91
+ 00803564 bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec0d8dafccb24654240059c8e0646536"></a>

### [`00800f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800f38.md) → [`008035b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/008035b8.md) _INIT_146

採用 · 移動量 `+0x2680` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.85% / 新版 50.85%

CFGの説明率　旧版 67.65% / 新版 71.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800f68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800f7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00800f80"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00800f68",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00800f74",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00800f7c",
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
      "008035e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008035f4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008035fc",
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

- 旧版 [`00800f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800f38.md#insn-00800f68) · [`00800f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800f38.md#insn-00800f7c) · [`00800f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800f38.md#insn-00800f80)

~~~diff
- 00800f68 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00800f68 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00800f68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00800f68 bytes a9831ff8
- 00800f7c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00800f7c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00800f7c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00800f7c bytes ea130278
- 00800f80 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00800f80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00800f80 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d1bbeecedd09b3afd143bf4f317eab9"></a>

### [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) → [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) FUN_00803af4

採用 · 移動量 `+0x2680` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 74件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`00615d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md) [`0063dd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063d/0063dd14.md) [`006759b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/006759b8.md) · 呼出先 0件 
- 新版 呼出元 74件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00617d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00617/00617d5c.md) [`0063fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063f/0063fd70.md) [`006779fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/006779fc.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 93.33% / 新版 96.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00803d88",
      "incomplete_value": false,
      "site": "00803d8c",
      "value": [
        "leaf",
        "const:ffffffe7:8"
      ]
    },
    "old": null,
    "ordinal": 28,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00801704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md#insn-00801704)
- 新版 [`00803d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md#insn-00803d84)

~~~diff
- 00801704 ["CBRANCH", null, ["local:b59:8", "register:102:1"]]
+ 00803d84 ["CBRANCH", null, ["local:b58:8", "register:102:1"]]
- 00801704 bytes 62000054
+ 00803d84 bytes 62000054
~~~



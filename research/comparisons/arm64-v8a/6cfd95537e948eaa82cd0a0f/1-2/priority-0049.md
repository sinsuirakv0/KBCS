# v16.0.4 → v16.1.0 · 最優先の変更候補 (49)

[一覧の目次](README.md)

<a id="compare-ff53dba13d1558cd1d2a5882becad6c4"></a>

### [`008dc984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc984.md) → [`008df168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008df/008df168.md) FUN_008df168

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008dc870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc870.md) [`008de45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de45c.md) · 呼出先 4件 [`00666720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666720.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`008df054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008df/008df054.md) [`008e0c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0c40.md) · 呼出先 4件 [`0066876c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/0066876c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.81% / 新版 64.81%

CFGの説明率　旧版 5.56% / 新版 5.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc988"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc988"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc98c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008dc988",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc98c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc990",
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
      "008df16c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008df170",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008df174",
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

- 旧版 [`008dc988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc984.md#insn-008dc988) · [`008dc98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc984.md#insn-008dc98c) · [`008dc990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc984.md#insn-008dc990)

~~~diff
- 008dc988 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008dc988 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008dc988 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 008dc988 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008dc988 bytes fd7b02a9
- 008dc98c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 008dc98c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 008dc98c bytes f51b00f9
- 008dc990 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008dc990 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008dc990 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 008dc990 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008dc990 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0785e1b391895e76516abddaf3b9092"></a>

### [`008dd9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dd/008dd9cc.md) → [`008e01b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e01b0.md) FUN_008e01b0

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008ded6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008ded6c.md) · 呼出先 9件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00469078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469078.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md)
- 新版 呼出元 1件 [`008e1550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e1/008e1550.md) · 呼出先 9件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046b2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b2a8.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046bbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046bbfc.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 59.44% / 新版 59.44%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dd9e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dd9e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008e01c8"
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
      "unmatched:008dd9e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dd9f8",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:008dda00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008e020c"
      ]
    ]
  ],
  "added": [
    [
      "008e01c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "008e01dc",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e01e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008e020c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dd9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dd/008dd9cc.md#insn-008dd9e4) · [`008dda00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dd/008dd9cc.md#insn-008dda00) · [`008dda1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dd/008dd9cc.md#insn-008dda1c)
- 新版 [`008e0200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e01b0.md#insn-008e0200)

~~~diff
- 008dd9e4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008dd9e4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008dd9e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 008dd9e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008dd9e4 bytes f44f06a9
- 008dda00 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 008dda00 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 008dda00 bytes 480100b4
- 008dda1c ["INT_ADD", "register:40f0:8", ["const:8dda1c:8", "const:4:8"]]
- 008dda1c ["CALL", null, ["callee:00c5d260:8"]]
+ 008e0200 ["INT_ADD", "register:40f0:8", ["const:8e0200:8", "const:4:8"]]
+ 008e0200 ["CALL", null, ["callee:00c5d260:8"]]
- 008dda1c bytes c9ef0d94
+ 008e0200 bytes 18f40d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62755db206ad069b699ff893a12129ff"></a>

### [`008de398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de398.md) → [`008e0b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0b7c.md) FUN_008e0b7c

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008de45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de45c.md) · 呼出先 3件 [`008e0780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e0/008e0780.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb80.md)
- 新版 呼出元 1件 [`008e0c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0c40.md) · 呼出先 3件 [`008e2f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e2/008e2f5c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4a0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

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
      "site": "008e0bf4",
      "value": [
        "leaf",
        "ram:8e2f5c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008de410",
      "value": [
        "leaf",
        "ram:8e0780:8"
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
      "008e0bac",
      "READ",
      [
        "storage",
        "00c9c850",
        null,
        "pointer"
      ]
    ],
    [
      "008e0bb4",
      "PARAM",
      [
        "storage",
        "00310521",
        "_ZSt7nothrow",
        "undefined1"
      ]
    ],
    [
      "008e0bf4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008e0780"
      ]
    ]
  ],
  "added": [
    [
      "008e0bac",
      "READ",
      [
        "storage",
        "00ca0570",
        null,
        "pointer"
      ]
    ],
    [
      "008e0bb4",
      "PARAM",
      [
        "storage",
        "00311a79",
        "_ZSt7nothrow",
        "undefined1"
      ]
    ],
    [
      "008e0bf4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008e2f5c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008de410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de398.md#insn-008de410) · [`008de3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de398.md#insn-008de3c0) · [`008de3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008de398.md#insn-008de3c8)
- 新版 [`008e0bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0b7c.md#insn-008e0bf4) · [`008e0ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0b7c.md#insn-008e0ba4) · [`008e0bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e0b7c.md#insn-008e0bac)

~~~diff
- 008de410 ["INT_ADD", "register:40f0:8", ["const:8de410:8", "const:4:8"]]
- 008de410 ["CALL", null, ["ram:8e0780:8"]]
+ 008e0bf4 ["INT_ADD", "register:40f0:8", ["const:8e0bf4:8", "const:4:8"]]
+ 008e0bf4 ["CALL", null, ["ram:8e2f5c:8"]]
- 008de410 bytes dc080094
+ 008e0bf4 bytes da080094
- 008de3c0 ["COPY", "register:40b8:8", ["const:c9c000:8"]]
+ 008e0ba4 ["COPY", "register:40b8:8", ["const:ca0000:8"]]
- 008de3c0 bytes f71d00d0
+ 008e0ba4 bytes 171e0090
- 008de3c8 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:850:8"]]
- 008de3c8 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
+ 008e0bac ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:570:8"]]
+ 008e0bac ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 008de3c8 bytes f72a44f9
+ 008e0bac bytes f7ba42f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e2b72c68ad19fcc0846770f3cea5797"></a>

### [`008ded6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008ded6c.md) → [`008e1550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e1/008e1550.md) FUN_008e1550

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008dfdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008df/008dfdc0.md) · 呼出先 8件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008dd9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dd/008dd9cc.md)
- 新版 呼出元 1件 [`008e259c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e2/008e259c.md) · 呼出先 8件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046bbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046bbfc.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008e01b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e0/008e01b0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 80.54% / 新版 80.54%

CFGの説明率　旧版 36.84% / 新版 38.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ded7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ded7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008e1560"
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
      "unmatched:008ded7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ded8c",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:008ded90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008e159c"
      ]
    ]
  ],
  "added": [
    [
      "008e1560",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "008e1570",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e1574",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008e159c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ded7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008ded6c.md#insn-008ded7c) · [`008ded90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008ded6c.md#insn-008ded90) · [`008dedac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008de/008ded6c.md#insn-008dedac)
- 新版 [`008e1590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e1/008e1550.md#insn-008e1590)

~~~diff
- 008ded7c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008ded7c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008ded7c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 008ded7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ded7c bytes f44f04a9
- 008ded90 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 008ded90 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 008ded90 bytes 480100b4
- 008dedac ["INT_ADD", "register:40f0:8", ["const:8dedac:8", "const:4:8"]]
- 008dedac ["CALL", null, ["callee:00c5d260:8"]]
+ 008e1590 ["INT_ADD", "register:40f0:8", ["const:8e1590:8", "const:4:8"]]
+ 008e1590 ["CALL", null, ["callee:00c5d260:8"]]
- 008dedac bytes e5ea0d94
+ 008e1590 bytes 34ef0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-890162b830e48ff601d241f1bb8b0a25"></a>

### [`008e1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d94.md) → [`008e4570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4570.md) FUN_008e4570

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008e195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e195c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`008e4138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4138.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008e457c",
      "incomplete_value": false,
      "site": "008e4580",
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
      "definition_site": "008e1da0",
      "incomplete_value": false,
      "site": "008e1da4",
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
      "008e457c",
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
      "008e457c",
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

- 旧版 [`008e1da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d94.md#insn-008e1da4) · [`008e1d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d94.md#insn-008e1d9c) · [`008e1da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1d94.md#insn-008e1da0)
- 新版 [`008e4580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4570.md#insn-008e4580) · [`008e4578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4570.md#insn-008e4578) · [`008e457c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4570.md#insn-008e457c)

~~~diff
- 008e1da4 ["INT_ADD", "register:40f0:8", ["const:8e1da4:8", "const:4:8"]]
- 008e1da4 ["CALL", null, ["callee:0043dd18:8"]]
+ 008e4580 ["INT_ADD", "register:40f0:8", ["const:8e4580:8", "const:4:8"]]
+ 008e4580 ["CALL", null, ["callee:0043dd18:8"]]
- 008e1da4 bytes 5167ed97
+ 008e4580 bytes e665ed97
- 008e1d9c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008e4578 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e1d9c bytes a0ceffd0
+ 008e4578 bytes a0ceff90
- 008e1da0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e1da0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e1da0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e1da0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008e457c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008e457c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008e457c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008e457c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e1da0 bytes 001c3f91
+ 008e457c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65a636cb763cb637c2c259a40970ec63"></a>

### [`008e1f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1f98.md) → [`008e4774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4774.md) FUN_008e4774

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008df01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008df/008df01c.md) · 呼出先 13件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`007585e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007585e4.md) [`00864a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00864/00864a48.md)
- 新版 呼出元 1件 [`008e1800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e1/008e1800.md) · 呼出先 13件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`0075a6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075a/0075a6d0.md) [`00867238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00867/00867238.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.69% / 新版 82.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 36件, `store_destination` 7件, `store_value` 27件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e47ac",
      "incomplete_value": false,
      "site": "008e47b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e1fd0",
      "incomplete_value": false,
      "site": "008e1fdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e47f4",
      "incomplete_value": true,
      "site": "008e47f4",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:15e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2018",
      "incomplete_value": true,
      "site": "008e2018",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:37e:8"
              ]
            ]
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
      "definition_site": "008e480c",
      "incomplete_value": true,
      "site": "008e480c",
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
                "const:bc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2030",
      "incomplete_value": true,
      "site": "008e2030",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:f06:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e47b8",
      "DATA",
      [
        "storage",
        "00c863f0",
        null,
        "pointer"
      ]
    ],
    [
      "008e47c4",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "008e47e4",
      "READ",
      [
        "storage",
        "002b637e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e47b8",
      "DATA",
      [
        "storage",
        "00c89d90",
        null,
        "pointer"
      ]
    ],
    [
      "008e47c4",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008e47e4",
      "READ",
      [
        "storage",
        "002b715e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e1fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1f98.md#insn-008e1fc8) · [`008e1fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1f98.md#insn-008e1fcc) · [`008e1fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e1/008e1f98.md#insn-008e1fd0)
- 新版 [`008e47a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4774.md#insn-008e47a4) · [`008e47a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4774.md#insn-008e47a8) · [`008e47ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e4/008e4774.md#insn-008e47ac)

~~~diff
- 008e1fc8 ["INT_ADD", "register:40f0:8", ["const:8e1fc8:8", "const:4:8"]]
- 008e1fc8 ["CALL", null, ["callee:0075a6d0:8"]]
+ 008e47a4 ["INT_ADD", "register:40f0:8", ["const:8e47a4:8", "const:4:8"]]
+ 008e47a4 ["CALL", null, ["callee:0075a6d0:8"]]
- 008e1fc8 bytes 87d9f997
+ 008e47a4 bytes cbd7f997
- 008e1fcc ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008e47a8 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008e1fcc bytes 281d00b0
+ 008e47a8 bytes 281d00b0
- 008e1fd0 ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 008e1fd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008e1fd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008e1fd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008e47ac ["COPY", "tmp:0:8", ["const:d90:8"]]
+ 008e47ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008e47ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008e47ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008e1fd0 bytes 08c10f91
+ 008e47ac bytes 08413691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bd55db8bd51785d3916ca736aa3a22b"></a>

### [`008e2c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2c7c.md) → [`008e5458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5458.md) FUN_008e5458

採用 · 移動量 `+0x27dc` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5470",
      "incomplete_value": false,
      "site": "008e5474",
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
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2c94",
      "incomplete_value": false,
      "site": "008e2c98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c79000:8"
          ],
          [
            "leaf",
            "const:660:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e54ac",
      "incomplete_value": false,
      "site": "008e54b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c79000:8"
          ],
          [
            "leaf",
            "const:460:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2cd0",
      "incomplete_value": false,
      "site": "008e2cd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:b40:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e5474",
      "DATA",
      [
        "storage",
        "00c79660",
        null,
        "pointer"
      ]
    ],
    [
      "008e54b0",
      "DATA",
      [
        "storage",
        "00c75b40",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008e5474",
      "DATA",
      [
        "storage",
        "00c7cf80",
        null,
        "pointer"
      ]
    ],
    [
      "008e54b0",
      "DATA",
      [
        "storage",
        "00c79460",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e2c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2c7c.md#insn-008e2c90) · [`008e2c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2c7c.md#insn-008e2c94) · [`008e2ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2c7c.md#insn-008e2ca8)
- 新版 [`008e546c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5458.md#insn-008e546c) · [`008e5470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5458.md#insn-008e5470) · [`008e5484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5458.md#insn-008e5484)

~~~diff
- 008e2c90 ["COPY", "register:4040:8", ["const:c79000:8"]]
+ 008e546c ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 008e2c90 bytes a81c00f0
+ 008e546c bytes a81c00f0
- 008e2c94 ["COPY", "tmp:0:8", ["const:660:8"]]
- 008e2c94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008e2c94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008e2c94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008e5470 ["COPY", "tmp:0:8", ["const:f80:8"]]
+ 008e5470 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008e5470 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008e5470 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008e2c94 bytes 08811991
+ 008e5470 bytes 08013e91
- 008e2ca8 ["INT_ADD", "register:40f0:8", ["const:8e2ca8:8", "const:4:8"]]
- 008e2ca8 ["CALL", null, ["callee:00c58950:8"]]
+ 008e5484 ["INT_ADD", "register:40f0:8", ["const:8e5484:8", "const:4:8"]]
+ 008e5484 ["CALL", null, ["callee:00c58950:8"]]
- 008e2ca8 bytes dec80d94
+ 008e5484 bytes 33cd0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a11ff379fbda424176456882e7eb35d"></a>

### [`008e2d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2d1c.md) → [`008e54f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e54f8.md) _INIT_173

採用 · 移動量 `+0x27dc` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5534",
      "incomplete_value": true,
      "site": "008e5550",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2d58",
      "incomplete_value": true,
      "site": "008e2d74",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5558",
      "incomplete_value": true,
      "site": "008e5574",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2d7c",
      "incomplete_value": true,
      "site": "008e2d98",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5578",
      "incomplete_value": true,
      "site": "008e5594",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e2d9c",
      "incomplete_value": true,
      "site": "008e2db8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e5534",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "008e5558",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "008e5578",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e5534",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008e5558",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "008e5578",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2d1c.md#insn-008e2e7c) · [`008e2f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2d1c.md#insn-008e2f50) · [`008e2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e2/008e2d1c.md#insn-008e2d44)
- 新版 [`008e5658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e54f8.md#insn-008e5658) · [`008e572c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e54f8.md#insn-008e572c) · [`008e5520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e54f8.md#insn-008e5520)

~~~diff
- 008e2e7c ["INT_ADD", "register:40f0:8", ["const:8e2e7c:8", "const:4:8"]]
- 008e2e7c ["CALL", null, ["callee:0043dd98:8"]]
+ 008e5658 ["INT_ADD", "register:40f0:8", ["const:8e5658:8", "const:4:8"]]
+ 008e5658 ["CALL", null, ["callee:0043dd98:8"]]
- 008e2e7c bytes 3b63ed97
+ 008e5658 bytes d061ed97
- 008e2f50 ["INT_ADD", "register:40f0:8", ["const:8e2f50:8", "const:4:8"]]
- 008e2f50 ["CALL", null, ["callee:00c5ca80:8"]]
+ 008e572c ["INT_ADD", "register:40f0:8", ["const:8e572c:8", "const:4:8"]]
+ 008e572c ["CALL", null, ["callee:00c5ca80:8"]]
- 008e2f50 bytes 84d80d94
+ 008e572c bytes d5dc0d94
- 008e2d44 ["COPY", "register:4098:8", ["const:1124000:8"]]
+ 008e5520 ["COPY", "register:4098:8", ["const:1153000:8"]]
- 008e2d44 bytes 134200d0
+ 008e5520 bytes 734300d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e2365676841d479637e8e35cebe2c17"></a>

### [`008e30ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e30ac.md) → [`008e5888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5888.md) FUN_008e5888

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008e72e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`008e9ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9ac0.md) · 呼出先 13件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 88.55% / 新版 88.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 7件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e58d4",
      "incomplete_value": false,
      "site": "008e58dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e30f8",
      "incomplete_value": false,
      "site": "008e3100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5900",
      "incomplete_value": true,
      "site": "008e5910",
      "value": [
        "LOAD",
        "16",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:15:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e3124",
      "incomplete_value": true,
      "site": "008e3134",
      "value": [
        "LOAD",
        "16",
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
                "const:2b4000:8"
              ],
              [
                "leaf",
                "const:256:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e5914",
      "incomplete_value": true,
      "site": "008e5914",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e3138",
      "incomplete_value": true,
      "site": "008e3138",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e58dc",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "008e5900",
      "READ",
      [
        "storage",
        "002b4256",
        null,
        "string"
      ]
    ],
    [
      "008e5904",
      "READ",
      [
        "storage",
        "002b4265",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e58dc",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "008e5900",
      "READ",
      [
        "storage",
        "002b5015",
        null,
        "string"
      ]
    ],
    [
      "008e5904",
      "READ",
      [
        "storage",
        "002b5024",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e30e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e30ac.md#insn-008e30e4) · [`008e30f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e30ac.md#insn-008e30f4) · [`008e30f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e30ac.md#insn-008e30f8)
- 新版 [`008e58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5888.md#insn-008e58c0) · [`008e58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5888.md#insn-008e58d0) · [`008e58d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e5/008e5888.md#insn-008e58d4)

~~~diff
- 008e30e4 ["INT_ADD", "register:40f0:8", ["const:8e30e4:8", "const:4:8"]]
- 008e30e4 ["CALL", null, ["callee:0048a3c0:8"]]
+ 008e58c0 ["INT_ADD", "register:40f0:8", ["const:8e58c0:8", "const:4:8"]]
+ 008e58c0 ["CALL", null, ["callee:0048a3c0:8"]]
- 008e30e4 bytes 2b94ee97
+ 008e58c0 bytes c092ee97
- 008e30f4 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 008e58d0 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 008e30f4 bytes 081c00f0
+ 008e58d0 bytes 281c0090
- 008e30f8 ["COPY", "tmp:0:8", ["const:68:8"]]
- 008e30f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008e30f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008e30f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008e58d4 ["COPY", "tmp:0:8", ["const:988:8"]]
+ 008e58d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008e58d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008e58d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008e30f8 bytes 08a10191
+ 008e58d4 bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-021c1539551fe2e926fcac9a76769a98"></a>

### [`008e3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md) → [`008e6400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md) FUN_008e6400

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008e72e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md) · 呼出先 23件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`008e9ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9ac0.md) · 呼出先 23件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 93.70% / 新版 93.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 11件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e6444",
      "incomplete_value": false,
      "site": "008e644c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e3c68",
      "incomplete_value": false,
      "site": "008e3c70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e6464",
      "incomplete_value": true,
      "site": "008e6470",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:4b1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e3c88",
      "incomplete_value": true,
      "site": "008e3c94",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:79e:8"
              ]
            ]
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
      "definition_site": "008e6590",
      "incomplete_value": true,
      "site": "008e6590",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:893:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e3db4",
      "incomplete_value": true,
      "site": "008e3db4",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:c13:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e644c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "008e6464",
      "READ",
      [
        "storage",
        "002b879e",
        null,
        "string"
      ]
    ],
    [
      "008e6580",
      "READ",
      [
        "storage",
        "002abc13",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e644c",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "008e6464",
      "READ",
      [
        "storage",
        "002b94b1",
        null,
        "string"
      ]
    ],
    [
      "008e6580",
      "READ",
      [
        "storage",
        "002ac893",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e3c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md#insn-008e3c5c) · [`008e3c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md#insn-008e3c64) · [`008e3c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md#insn-008e3c68)
- 新版 [`008e6438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md#insn-008e6438) · [`008e6440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md#insn-008e6440) · [`008e6444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md#insn-008e6444)

~~~diff
- 008e3c5c ["INT_ADD", "register:40f0:8", ["const:8e3c5c:8", "const:4:8"]]
- 008e3c5c ["CALL", null, ["callee:0048a3c0:8"]]
+ 008e6438 ["INT_ADD", "register:40f0:8", ["const:8e6438:8", "const:4:8"]]
+ 008e6438 ["CALL", null, ["callee:0048a3c0:8"]]
- 008e3c5c bytes 4d91ee97
+ 008e6438 bytes e28fee97
- 008e3c64 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 008e6440 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 008e3c64 bytes 081c00f0
+ 008e6440 bytes 081c00f0
- 008e3c68 ["COPY", "tmp:0:8", ["const:68:8"]]
- 008e3c68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008e3c68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008e3c68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008e6444 ["COPY", "tmp:0:8", ["const:988:8"]]
+ 008e6444 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008e6444 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008e6444 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008e3c68 bytes 08a10191
+ 008e6444 bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3eb6b1aee113ef79a1cb96bb7999edba"></a>

### [`008e4714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e4714.md) → [`008e6ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6ef0.md) FUN_008e6ef0

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008e7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e7a14.md) · 呼出先 22件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`005d8fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d8fc8.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b829c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b829c.md) [`008b8358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8358.md)
- 新版 呼出元 1件 [`008ea1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008ea1f0.md) · 呼出先 22件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`005db1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db1f4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008baa7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa7c.md) [`008bab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008bab38.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.08% / 新版 95.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 5件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e71b8",
      "incomplete_value": false,
      "site": "008e71b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e49dc",
      "incomplete_value": false,
      "site": "008e49dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008e7310",
      "incomplete_value": false,
      "site": "008e7310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e4b34",
      "incomplete_value": false,
      "site": "008e4b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:490:8"
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e7500",
      "incomplete_value": true,
      "site": "008e7500",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e4d24",
      "incomplete_value": true,
      "site": "008e4d24",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 60,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e6f34",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e6f40",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008e6f48",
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
      "008e6f34",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e6f40",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008e6f48",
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

- 旧版 [`008e4774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e4714.md#insn-008e4774) · [`008e4a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e4714.md#insn-008e4a04) · [`008e4b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e4714.md#insn-008e4b58)
- 新版 [`008e6f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6ef0.md#insn-008e6f50) · [`008e71e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6ef0.md#insn-008e71e0) · [`008e7334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6ef0.md#insn-008e7334)

~~~diff
- 008e4774 ["INT_ADD", "register:40f0:8", ["const:8e4774:8", "const:4:8"]]
- 008e4774 ["CALL", null, ["callee:00c5d260:8"]]
+ 008e6f50 ["INT_ADD", "register:40f0:8", ["const:8e6f50:8", "const:4:8"]]
+ 008e6f50 ["CALL", null, ["callee:00c5d260:8"]]
- 008e4774 bytes 73d40d94
+ 008e6f50 bytes c4d80d94
- 008e4a04 ["INT_ADD", "register:40f0:8", ["const:8e4a04:8", "const:4:8"]]
- 008e4a04 ["CALL", null, ["callee:008bab38:8"]]
+ 008e71e0 ["INT_ADD", "register:40f0:8", ["const:8e71e0:8", "const:4:8"]]
+ 008e71e0 ["CALL", null, ["callee:008bab38:8"]]
- 008e4a04 bytes 554eff97
+ 008e71e0 bytes 564eff97
- 008e4b58 ["INT_ADD", "register:40f0:8", ["const:8e4b58:8", "const:4:8"]]
- 008e4b58 ["CALL", null, ["callee:008bab38:8"]]
+ 008e7334 ["INT_ADD", "register:40f0:8", ["const:8e7334:8", "const:4:8"]]
+ 008e7334 ["CALL", null, ["callee:008bab38:8"]]
- 008e4b58 bytes 004eff97
+ 008e7334 bytes 014eff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f16d62d2194ad07d2039b98ba479fb1"></a>

### [`008e50b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e50b8.md) → [`008e7894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7894.md) FUN_008e7894

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) · 呼出先 21件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046a5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046a5c0.md)
- 新版 呼出元 1件 [`006b58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b58d0.md) · 呼出先 21件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c7f0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.16% / 新版 93.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "008e78e0",
      "incomplete_value": true,
      "site": "008e78e0",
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
      "definition_site": "008e5104",
      "incomplete_value": true,
      "site": "008e5104",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008e78e8",
      "incomplete_value": false,
      "site": "008e78f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e510c",
      "incomplete_value": false,
      "site": "008e511c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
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
    "new": {
      "definition_site": "008e78f0",
      "incomplete_value": false,
      "site": "008e78f8",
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
            "const:460:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e5114",
      "incomplete_value": false,
      "site": "008e511c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:b40:8"
          ]
        ]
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
      "008e78dc",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e78e8",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008e78f0",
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
      "008e78dc",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008e78e8",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008e78f0",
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

- 旧版 [`008e511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e50b8.md#insn-008e511c) · [`008e53c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e50b8.md#insn-008e53c4) · [`008e5470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e50b8.md#insn-008e5470)
- 新版 [`008e78f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7894.md#insn-008e78f8) · [`008e7ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7894.md#insn-008e7ba0) · [`008e7c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e7/008e7894.md#insn-008e7c4c)

~~~diff
- 008e511c ["INT_ADD", "register:40f0:8", ["const:8e511c:8", "const:4:8"]]
- 008e511c ["CALL", null, ["callee:00c5d260:8"]]
+ 008e78f8 ["INT_ADD", "register:40f0:8", ["const:8e78f8:8", "const:4:8"]]
+ 008e78f8 ["CALL", null, ["callee:00c5d260:8"]]
- 008e511c bytes 09d20d94
+ 008e78f8 bytes 5ad60d94
- 008e53c4 ["INT_ADD", "register:40f0:8", ["const:8e53c4:8", "const:4:8"]]
- 008e53c4 ["CALL", null, ["callee:00b40ae4:8"]]
+ 008e7ba0 ["INT_ADD", "register:40f0:8", ["const:8e7ba0:8", "const:4:8"]]
+ 008e7ba0 ["CALL", null, ["callee:00b40ae4:8"]]
- 008e53c4 bytes 795f0994
+ 008e7ba0 bytes d1630994
- 008e5470 ["INT_ADD", "register:40f0:8", ["const:8e5470:8", "const:4:8"]]
- 008e5470 ["CALL", null, ["callee:0046d77c:8"]]
+ 008e7c4c ["INT_ADD", "register:40f0:8", ["const:8e7c4c:8", "const:4:8"]]
+ 008e7c4c ["CALL", null, ["callee:0046d77c:8"]]
- 008e5470 bytes 3718ee97
+ 008e7c4c bytes cc16ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dfe5070a968ed29e71e20a7b637bcbe"></a>

### [`008e5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md) → [`008e84e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e84e4.md) FUN_008e84e4

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008eaff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaff4.md) · 呼出先 26件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 1件 [`008ed7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed7d0.md) · 呼出先 26件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.15% / 新版 82.15%

CFGの説明率　旧版 69.70% / 新版 68.66%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e5e98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e5ea0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e5ea4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e8658",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:008e5e90",
      "READ",
      [
        "storage",
        "002aeb04",
        null,
        "string"
      ]
    ],
    [
      "unmatched:008e5e94",
      "READ",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e8658",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008e866c",
      "READ",
      [
        "storage",
        "002af7bb",
        null,
        "string"
      ]
    ],
    [
      "008e8670",
      "READ",
      [
        "storage",
        "002af7c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e5e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md#insn-008e5e98) · [`008e5ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md#insn-008e5ea0) · [`008e5ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md#insn-008e5ea4)

~~~diff
- 008e5e98 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 008e5e98 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:20:8"]]
- 008e5e98 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 008e5e98 bytes e8830039
- 008e5ea0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 008e5ea0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 008e5ea0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:36:8"]]
- 008e5ea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 008e5ea0 bytes ffdb0039
- 008e5ea4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:21:8"]]
- 008e5ea4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008e5ea4 bytes e013823c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f90e8e6b6e8b8f63e982c951d9e0250e"></a>

### [`008e654c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md) → [`008e8d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md) FUN_008e8d28

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008eb624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb624.md) · 呼出先 20件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`006df958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006df/006df958.md)
- 新版 呼出元 1件 [`008ede00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ede00.md) · 呼出先 20件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`006e1a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e1/006e1a3c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 2件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e8d98",
      "incomplete_value": true,
      "site": "008e8da8",
      "value": [
        "LOAD",
        "16",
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
                "const:2fa000:8"
              ],
              [
                "leaf",
                "const:938:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e65bc",
      "incomplete_value": true,
      "site": "008e65cc",
      "value": [
        "LOAD",
        "16",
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
                "const:2f9000:8"
              ],
              [
                "leaf",
                "const:b10:8"
              ]
            ]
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
      "definition_site": "008e8d98",
      "incomplete_value": true,
      "site": "008e8da8",
      "value": [
        "LOAD",
        "16",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e65bc",
      "incomplete_value": true,
      "site": "008e65cc",
      "value": [
        "LOAD",
        "16",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e8f9c",
      "incomplete_value": true,
      "site": "008e8fb8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:4c2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e67c0",
      "incomplete_value": true,
      "site": "008e67dc",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:7af:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008e8d98",
      "READ",
      [
        "storage",
        "002f9b10",
        null,
        null
      ]
    ],
    [
      "008e8d98",
      "READ",
      [
        "storage",
        "002f9b20",
        null,
        null
      ]
    ],
    [
      "008e8f9c",
      "READ",
      [
        "storage",
        "002b87af",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e8d98",
      "READ",
      [
        "storage",
        "002fa938",
        null,
        null
      ]
    ],
    [
      "008e8d98",
      "READ",
      [
        "storage",
        "002fa948",
        null,
        null
      ]
    ],
    [
      "008e8f9c",
      "READ",
      [
        "storage",
        "002b94c2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e6598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md#insn-008e6598) · [`008e680c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md#insn-008e680c) · [`008e6af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e6/008e654c.md#insn-008e6af4)
- 新版 [`008e8d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md#insn-008e8d74) · [`008e8fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md#insn-008e8fe8) · [`008e92d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e8d28.md#insn-008e92d0)

~~~diff
- 008e6598 ["INT_ADD", "register:40f0:8", ["const:8e6598:8", "const:4:8"]]
- 008e6598 ["CALL", null, ["callee:00b40b70:8"]]
+ 008e8d74 ["INT_ADD", "register:40f0:8", ["const:8e8d74:8", "const:4:8"]]
+ 008e8d74 ["CALL", null, ["callee:00b40b70:8"]]
- 008e6598 bytes 275b0994
+ 008e8d74 bytes 7f5f0994
- 008e680c ["INT_ADD", "register:40f0:8", ["const:8e680c:8", "const:4:8"]]
- 008e680c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 008e8fe8 ["INT_ADD", "register:40f0:8", ["const:8e8fe8:8", "const:4:8"]]
+ 008e8fe8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 008e680c bytes a1ca0d94
+ 008e8fe8 bytes f2ce0d94
- 008e6af4 ["INT_ADD", "register:40f0:8", ["const:8e6af4:8", "const:4:8"]]
- 008e6af4 ["CALL", null, ["callee:006e1a3c:8"]]
+ 008e92d0 ["INT_ADD", "register:40f0:8", ["const:8e92d0:8", "const:4:8"]]
+ 008e92d0 ["CALL", null, ["callee:006e1a3c:8"]]
- 008e6af4 bytes 99e3f797
+ 008e92d0 bytes dbe1f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7648d5c5a7afed388b8c6156fa6358ea"></a>

### [`008e70bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e70bc.md) → [`008e9898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9898.md) FUN_008e9898

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 53.85% / 新版 63.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008e70d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e70bc.md#insn-008e70d0) · [`008e70e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e70bc.md#insn-008e70e8) · [`008e70f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e70bc.md#insn-008e70f4)
- 新版 [`008e98ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9898.md#insn-008e98ac) · [`008e98c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9898.md#insn-008e98c4) · [`008e98d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9898.md#insn-008e98d0)

~~~diff
- 008e70d0 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 008e70d0 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
+ 008e98ac ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
+ 008e98ac ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 008e70d0 bytes b40200b4
+ 008e98ac bytes b40200b4
- 008e70e8 ["BRANCH", null, ["local:b8:8"]]
+ 008e98c4 ["BRANCH", null, ["local:b7:8"]]
- 008e70e8 bytes 0a000014
+ 008e98c4 bytes 0a000014
- 008e70f4 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
+ 008e98d0 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 008e70f4 bytes c0000054
+ 008e98d0 bytes c0000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67514e517feed01f73423dc917dd222e"></a>

### [`008e72e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md) → [`008e9ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e9/008e9ac0.md) FUN_008e9ac0

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b2dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b2/006b2dc0.md) · 呼出先 24件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md)
- 新版 呼出元 1件 [`006b4df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b4/006b4df8.md) · 呼出先 24件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00449c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00449/00449c94.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.06% / 新版 85.06%

CFGの説明率　旧版 71.43% / 新版 72.07%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 6件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e7360"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008e9b6c",
      "incomplete_value": true,
      "site": "008e9b6c",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:bd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008e7390",
      "incomplete_value": true,
      "site": "008e7390",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:f71:8"
              ]
            ]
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
      "definition_site": "008e9b70",
      "incomplete_value": true,
      "site": "008e9b70",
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
      "definition_site": "008e7394",
      "incomplete_value": true,
      "site": "008e7394",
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008e736c",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:008e7370",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ea0e0"
      ]
    ],
    [
      "008e9b5c",
      "READ",
      [
        "storage",
        "002a7f71",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008e9b48",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008e9b4c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ea0e0"
      ]
    ],
    [
      "008e9b5c",
      "READ",
      [
        "storage",
        "002a8bd0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e7360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md#insn-008e7360) · [`008e7370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md#insn-008e7370) · [`008e749c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e7/008e72e4.md#insn-008e749c)

~~~diff
- 008e7360 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:200:8"]]
- 008e7360 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 008e7360 bytes 680202b9
- 008e7370 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 008e7370 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 008e7370 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 008e7370 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 008e7370 bytes a82c0036
- 008e749c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:2f8:8"]]
- 008e749c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 008e749c bytes 68fa02b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-564cea28c4e803ab746c10f977e590d9"></a>

### [`008e8738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8738.md) → [`008eaf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008eaf14.md) FUN_008eaf14

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) · 呼出先 15件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`004692bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692bc.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b27c.md)
- 新版 呼出元 1件 [`006b58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b58d0.md) · 呼出先 15件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046b4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b4ec.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046d4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d4ac.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 76.07% / 新版 76.07%

CFGの説明率　旧版 29.03% / 新版 23.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 10件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "008eaf58",
      "incomplete_value": true,
      "site": "008eaf58",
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
      "definition_site": "008e877c",
      "incomplete_value": true,
      "site": "008e877c",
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
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008e8ab8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008e8b5c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008eaf54",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "008eaf60",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008eaf68",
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
      "008eaf54",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008eaf60",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008eaf68",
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

- 旧版 [`008e8794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8738.md#insn-008e8794) · [`008e88c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8738.md#insn-008e88c4) · [`008e8930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8738.md#insn-008e8930)
- 新版 [`008eaf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008eaf14.md#insn-008eaf70) · [`008eb0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ea/008eaf14.md#insn-008eb0a0)

~~~diff
- 008e8794 ["INT_ADD", "register:40f0:8", ["const:8e8794:8", "const:4:8"]]
- 008e8794 ["CALL", null, ["callee:00c5d260:8"]]
+ 008eaf70 ["INT_ADD", "register:40f0:8", ["const:8eaf70:8", "const:4:8"]]
+ 008eaf70 ["CALL", null, ["callee:00c5d260:8"]]
- 008e8794 bytes 6bc40d94
+ 008eaf70 bytes bcc80d94
- 008e88c4 ["INT_ADD", "register:40f0:8", ["const:8e88c4:8", "const:4:8"]]
- 008e88c4 ["CALL", null, ["callee:00472654:8"]]
+ 008eb0a0 ["INT_ADD", "register:40f0:8", ["const:8eb0a0:8", "const:4:8"]]
+ 008eb0a0 ["CALL", null, ["callee:00472654:8"]]
- 008e88c4 bytes d81eee97
+ 008eb0a0 bytes 6d1dee97
- 008e8930 ["INT_ADD", "register:40f0:8", ["const:8e8930:8", "const:4:8"]]
- 008e8930 ["CALL", null, ["callee:00854db4:8"]]
- 008e8930 bytes 49a7fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50bd4a05c50ad8d55efc756784feab23"></a>

### [`008e8dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8dd0.md) → [`008eb5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008eb5ac.md) FUN_008eb5ac

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`006b3898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3898.md) · 呼出先 15件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046ac58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ac58.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md)
- 新版 呼出元 1件 [`006b58d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b58d0.md) · 呼出先 15件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046ce88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046ce88.md) [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.47% / 新版 78.47%

CFGの説明率　旧版 46.41% / 新版 48.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_condition` 1件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 11件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e8f60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e9128"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008e919c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008e8ee4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008eb6cc"
      ]
    ],
    [
      "unmatched:008e8f08",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ebda4"
      ]
    ],
    [
      "unmatched:008e8f98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ebb9c"
      ]
    ]
  ],
  "added": [
    [
      "008eb6c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008eb6cc"
      ]
    ],
    [
      "008eb6e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ebda4"
      ]
    ],
    [
      "008eb774",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ebb9c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008e8e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8dd0.md#insn-008e8e90) · [`008e8e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8dd0.md#insn-008e8e9c) · [`008e8ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8dd0.md#insn-008e8ee4)

~~~diff
- 008e8e90 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 008e8e90 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 008e8e90 ["COPY", "tmp:2:8", ["register:4048:8"]]
- 008e8e90 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 008e8e90 bytes 29859f9a
- 008e8e9c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008e8e9c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 008e8e9c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 008e8e9c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 008e8e9c bytes 2831889a
- 008e8ee4 ["CBRANCH", null, ["local:b23:8", "register:102:1"]]
- 008e8ee4 bytes 62000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33eb7a2947d31acb5f42b69617d84223"></a>

### [`008e95cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95cc.md) → [`008ebda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebda8.md) FUN_008ebda8

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`008e445c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e4/008e445c.md) [`008e5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5d08.md) [`008e99b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99b8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`008e6c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6c38.md) [`008e84e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e84e4.md) [`008ec194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec194.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ebdb4",
      "incomplete_value": false,
      "site": "008ebdb8",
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
      "definition_site": "008e95d8",
      "incomplete_value": false,
      "site": "008e95dc",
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
      "008ebdb4",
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
      "008ebdb4",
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

- 旧版 [`008e95dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95cc.md#insn-008e95dc) · [`008e95d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95cc.md#insn-008e95d4) · [`008e95d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e95cc.md#insn-008e95d8)
- 新版 [`008ebdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebda8.md#insn-008ebdb8) · [`008ebdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebda8.md#insn-008ebdb0) · [`008ebdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebda8.md#insn-008ebdb4)

~~~diff
- 008e95dc ["INT_ADD", "register:40f0:8", ["const:8e95dc:8", "const:4:8"]]
- 008e95dc ["CALL", null, ["callee:0043dd18:8"]]
+ 008ebdb8 ["INT_ADD", "register:40f0:8", ["const:8ebdb8:8", "const:4:8"]]
+ 008ebdb8 ["CALL", null, ["callee:0043dd18:8"]]
- 008e95dc bytes 4349ed97
+ 008ebdb8 bytes d847ed97
- 008e95d4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ebdb0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e95d4 bytes 60ceffd0
+ 008ebdb0 bytes 60ceffb0
- 008e95d8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e95d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e95d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e95d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ebdb4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ebdb4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ebdb4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ebdb4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e95d8 bytes 001c3f91
+ 008ebdb4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afbe97e23b55332006094789f3c4024a"></a>

### [`008e98b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98b4.md) → [`008ec090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec090.md) FUN_008ec090

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008e96d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e96d0.md) [`008ea1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea1a8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`008ebeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008eb/008ebeac.md) [`008ec984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec984.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ec09c",
      "incomplete_value": false,
      "site": "008ec0a0",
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
      "definition_site": "008e98c0",
      "incomplete_value": false,
      "site": "008e98c4",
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
      "008ec09c",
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
      "008ec09c",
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

- 旧版 [`008e98c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98b4.md#insn-008e98c4) · [`008e98bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98b4.md#insn-008e98bc) · [`008e98c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e98b4.md#insn-008e98c0)
- 新版 [`008ec0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec090.md#insn-008ec0a0) · [`008ec098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec090.md#insn-008ec098) · [`008ec09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec090.md#insn-008ec09c)

~~~diff
- 008e98c4 ["INT_ADD", "register:40f0:8", ["const:8e98c4:8", "const:4:8"]]
- 008e98c4 ["CALL", null, ["callee:0043dd18:8"]]
+ 008ec0a0 ["INT_ADD", "register:40f0:8", ["const:8ec0a0:8", "const:4:8"]]
+ 008ec0a0 ["CALL", null, ["callee:0043dd18:8"]]
- 008e98c4 bytes 8948ed97
+ 008ec0a0 bytes 1e47ed97
- 008e98bc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ec098 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e98bc bytes 60ceffd0
+ 008ec098 bytes 60ceff90
- 008e98c0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e98c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e98c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e98c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ec09c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ec09c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec09c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec09c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e98c0 bytes 001c3f91
+ 008ec09c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57efc7b9ae2f0f8a317065859055f336"></a>

### [`008e99a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md) → [`008ec180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md) FUN_008ec180

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) [`008ea020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea020.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) [`008ec7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec7fc.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ec18c",
      "incomplete_value": false,
      "site": "008ec190",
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
      "definition_site": "008e99b0",
      "incomplete_value": false,
      "site": "008e99b4",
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
      "008ec18c",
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
      "008ec18c",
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

- 旧版 [`008e99b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md#insn-008e99b4) · [`008e99ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md#insn-008e99ac) · [`008e99b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md#insn-008e99b0)
- 新版 [`008ec190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md#insn-008ec190) · [`008ec188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md#insn-008ec188) · [`008ec18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md#insn-008ec18c)

~~~diff
- 008e99b4 ["INT_ADD", "register:40f0:8", ["const:8e99b4:8", "const:4:8"]]
- 008e99b4 ["CALL", null, ["callee:0043dd18:8"]]
+ 008ec190 ["INT_ADD", "register:40f0:8", ["const:8ec190:8", "const:4:8"]]
+ 008ec190 ["CALL", null, ["callee:0043dd18:8"]]
- 008e99b4 bytes 4d48ed97
+ 008ec190 bytes e246ed97
- 008e99ac ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ec188 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e99ac bytes 60ceffd0
+ 008ec188 bytes 60ceff90
- 008e99b0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e99b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e99b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e99b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ec18c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ec18c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec18c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec18c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e99b0 bytes 001c3f91
+ 008ec18c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5da73620189c65edf6284e7bd3d96a1a"></a>

### [`008e9b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b74.md) → [`008ec350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec350.md) FUN_008ec350

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008e3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md) [`008e58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e58f8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`008e6400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md) [`008e80d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e80d4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ec35c",
      "incomplete_value": false,
      "site": "008ec360",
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
      "definition_site": "008e9b80",
      "incomplete_value": false,
      "site": "008e9b84",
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
      "008ec35c",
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
      "008ec35c",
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

- 旧版 [`008e9b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b74.md#insn-008e9b84) · [`008e9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b74.md#insn-008e9b7c) · [`008e9b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b74.md#insn-008e9b80)
- 新版 [`008ec360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec350.md#insn-008ec360) · [`008ec358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec350.md#insn-008ec358) · [`008ec35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec350.md#insn-008ec35c)

~~~diff
- 008e9b84 ["INT_ADD", "register:40f0:8", ["const:8e9b84:8", "const:4:8"]]
- 008e9b84 ["CALL", null, ["callee:0043dd18:8"]]
+ 008ec360 ["INT_ADD", "register:40f0:8", ["const:8ec360:8", "const:4:8"]]
+ 008ec360 ["CALL", null, ["callee:0043dd18:8"]]
- 008e9b84 bytes d947ed97
+ 008ec360 bytes 6e46ed97
- 008e9b7c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ec358 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e9b7c bytes 60ceffd0
+ 008ec358 bytes 60ceff90
- 008e9b80 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e9b80 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e9b80 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e9b80 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ec35c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ec35c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec35c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec35c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e9b80 bytes 001c3f91
+ 008ec35c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9af714429a4fcf9964ee974c087c40bd"></a>

### [`008e9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md) → [`008ec548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md) FUN_008ec548

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`008e9b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9b88.md) [`008ea2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md) [`008eb900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb900.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`008ec364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec364.md) [`008ecacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecacc.md) [`008ee0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee0dc.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ec554",
      "incomplete_value": false,
      "site": "008ec558",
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
      "definition_site": "008e9d78",
      "incomplete_value": false,
      "site": "008e9d7c",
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
      "008ec554",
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
      "008ec554",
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

- 旧版 [`008e9d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md#insn-008e9d7c) · [`008e9d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md#insn-008e9d74) · [`008e9d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md#insn-008e9d78)
- 新版 [`008ec558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md#insn-008ec558) · [`008ec550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md#insn-008ec550) · [`008ec554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md#insn-008ec554)

~~~diff
- 008e9d7c ["INT_ADD", "register:40f0:8", ["const:8e9d7c:8", "const:4:8"]]
- 008e9d7c ["CALL", null, ["callee:0043dd18:8"]]
+ 008ec558 ["INT_ADD", "register:40f0:8", ["const:8ec558:8", "const:4:8"]]
+ 008ec558 ["CALL", null, ["callee:0043dd18:8"]]
- 008e9d7c bytes 5b47ed97
+ 008ec558 bytes f045ed97
- 008e9d74 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ec550 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e9d74 bytes 60ceffd0
+ 008ec550 bytes 60ceff90
- 008e9d78 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e9d78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e9d78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e9d78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ec554 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ec554 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec554 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec554 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e9d78 bytes 001c3f91
+ 008ec554 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a398b34d41323006d1592e2063a41e2f"></a>

### [`008e9fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md) → [`008ec794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md) FUN_008ec794

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`008e9dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9dd4.md) [`008ea4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea4a0.md) [`008eb704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb704.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`008ec5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec5b0.md) [`008ecc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecc7c.md) [`008edee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edee0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008ec7a0",
      "incomplete_value": false,
      "site": "008ec7a4",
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
      "definition_site": "008e9fc4",
      "incomplete_value": false,
      "site": "008e9fc8",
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
      "008ec7a0",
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
      "008ec7a0",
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

- 旧版 [`008e9fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md#insn-008e9fc8) · [`008e9fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md#insn-008e9fc0) · [`008e9fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9fb8.md#insn-008e9fc4)
- 新版 [`008ec7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md#insn-008ec7a4) · [`008ec79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md#insn-008ec79c) · [`008ec7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec794.md#insn-008ec7a0)

~~~diff
- 008e9fc8 ["INT_ADD", "register:40f0:8", ["const:8e9fc8:8", "const:4:8"]]
- 008e9fc8 ["CALL", null, ["callee:0043dd18:8"]]
+ 008ec7a4 ["INT_ADD", "register:40f0:8", ["const:8ec7a4:8", "const:4:8"]]
+ 008ec7a4 ["CALL", null, ["callee:0043dd18:8"]]
- 008e9fc8 bytes c846ed97
+ 008ec7a4 bytes 5d45ed97
- 008e9fc0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008ec79c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008e9fc0 bytes 60ceffd0
+ 008ec79c bytes 60ceff90
- 008e9fc4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008e9fc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008e9fc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008e9fc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008ec7a0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008ec7a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec7a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008ec7a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008e9fc4 bytes 001c3f91
+ 008ec7a0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca721ea33788529cceee6639da04a70d"></a>

### [`008ea020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea020.md) → [`008ec7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec7fc.md) FUN_008ec7fc

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008e3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008e99a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e99a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e6400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`008ec180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec180.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 80.61% / 新版 80.61%

CFGの説明率　旧版 45.83% / 新版 37.93%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ea0e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ea0f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ea0f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ea060",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec978"
      ]
    ],
    [
      "unmatched:008ea100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec94c"
      ]
    ],
    [
      "unmatched:008ea144",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec8e8"
      ]
    ]
  ],
  "added": [
    [
      "008ec83c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec978"
      ]
    ],
    [
      "008ec8dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec94c"
      ]
    ],
    [
      "008ec920",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ec8e8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea020.md#insn-008ea060) · [`008ea090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea020.md#insn-008ea090) · [`008ea0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea020.md#insn-008ea0e4)

~~~diff
- 008ea060 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 008ea060 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 008ea060 ["CBRANCH", null, ["local:b16:8", "tmp:1:1"]]
- 008ea060 bytes e8090054
- 008ea090 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008ea090 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 008ea090 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 008ea090 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 008ea090 bytes 3631889a
- 008ea0e4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:8:8"]]
- 008ea0e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 008ea0e4 bytes 280900b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-817fee072c7fccab198817ddfe8a6a22"></a>

### [`008ea2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md) → [`008ecacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecacc.md) FUN_008ecacc

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008e3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e3/008e3c24.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008e9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e9/008e9d6c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`008e6400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e6/008e6400.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`008ec548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ec548.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 40.74% / 新版 39.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ea38c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ea3b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008ecb68"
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
      "unmatched:008ea31c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecc08"
      ]
    ],
    [
      "unmatched:008ea348",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecb3c"
      ]
    ],
    [
      "unmatched:008ea3d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecb84"
      ]
    ]
  ],
  "added": [
    [
      "008ecaf8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecc08"
      ]
    ],
    [
      "008ecb24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecb3c"
      ]
    ],
    [
      "008ecbb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008ecb84"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md#insn-008ea31c) · [`008ea348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md#insn-008ea348) · [`008ea38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea2f0.md#insn-008ea38c)

~~~diff
- 008ea31c ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 008ea31c ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 008ea31c bytes 8a0800b5
- 008ea348 ["INT_EQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
- 008ea348 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 008ea348 bytes d60000b4
- 008ea38c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:18:8"]]
- 008ea38c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008ea38c bytes 280d00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d0c5d2c3bb5d6b6cae37ab10d3568c0"></a>

### [`008ea654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea654.md) → [`008ece30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece30.md) FUN_008ece30

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ece54",
      "incomplete_value": false,
      "site": "008ece54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea678",
      "incomplete_value": false,
      "site": "008ea678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:410:8"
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
      "008ece54",
      "DATA",
      [
        "storage",
        "00c86410",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ece54",
      "DATA",
      [
        "storage",
        "00c89db0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea654.md#insn-008ea668) · [`008ea670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea654.md#insn-008ea670) · [`008ea674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea654.md#insn-008ea674)
- 新版 [`008ece44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece30.md#insn-008ece44) · [`008ece4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece30.md#insn-008ece4c) · [`008ece50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece30.md#insn-008ece50)

~~~diff
- 008ea668 ["INT_ADD", "register:40f0:8", ["const:8ea668:8", "const:4:8"]]
- 008ea668 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ece44 ["INT_ADD", "register:40f0:8", ["const:8ece44:8", "const:4:8"]]
+ 008ece44 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ea668 bytes d6ba0d94
+ 008ece44 bytes 27bf0d94
- 008ea670 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ece4c ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008ea670 bytes e81c0090
+ 008ece4c bytes e81c00b0
- 008ea674 ["COPY", "tmp:0:8", ["const:410:8"]]
- 008ea674 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ea674 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ea674 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ece50 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 008ece50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ece50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ece50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ea674 bytes 08411091
+ 008ece50 bytes 08c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0a6f71a1f336012be5136465e075425"></a>

### [`008ea688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea688.md) → [`008ece64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece64.md) FUN_008ece64

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ece70",
      "incomplete_value": false,
      "site": "008ece70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea694",
      "incomplete_value": false,
      "site": "008ea694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:410:8"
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
      "008ece70",
      "DATA",
      [
        "storage",
        "00c86410",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ece70",
      "DATA",
      [
        "storage",
        "00c89db0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea688.md#insn-008ea68c) · [`008ea690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea688.md#insn-008ea690)
- 新版 [`008ece68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece64.md#insn-008ece68) · [`008ece6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ece64.md#insn-008ece6c)

~~~diff
- 008ea68c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008ece68 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008ea68c bytes e91c0090
+ 008ece68 bytes e91c00b0
- 008ea690 ["COPY", "tmp:0:8", ["const:410:8"]]
- 008ea690 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008ea690 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008ea690 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008ece6c ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 008ece6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008ece6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008ece6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008ea690 bytes 29411091
+ 008ece6c bytes 29c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e155def2fdec9dc5f33b05f3e797ec89"></a>

### [`008ea7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea7d4.md) → [`008ecfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfb0.md) FUN_008ecfb0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ecfd4",
      "incomplete_value": false,
      "site": "008ecfd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea7f8",
      "incomplete_value": false,
      "site": "008ea7f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:490:8"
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
      "008ecfd4",
      "DATA",
      [
        "storage",
        "00c86490",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ecfd4",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea7d4.md#insn-008ea7e8) · [`008ea7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea7d4.md#insn-008ea7f0) · [`008ea7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea7d4.md#insn-008ea7f4)
- 新版 [`008ecfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfb0.md#insn-008ecfc4) · [`008ecfcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfb0.md#insn-008ecfcc) · [`008ecfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfb0.md#insn-008ecfd0)

~~~diff
- 008ea7e8 ["INT_ADD", "register:40f0:8", ["const:8ea7e8:8", "const:4:8"]]
- 008ea7e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ecfc4 ["INT_ADD", "register:40f0:8", ["const:8ecfc4:8", "const:4:8"]]
+ 008ecfc4 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ea7e8 bytes 76ba0d94
+ 008ecfc4 bytes c7be0d94
- 008ea7f0 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ecfcc ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008ea7f0 bytes e81c0090
+ 008ecfcc bytes e81c00b0
- 008ea7f4 ["COPY", "tmp:0:8", ["const:490:8"]]
- 008ea7f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ea7f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ea7f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ecfd0 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 008ecfd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ecfd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ecfd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ea7f4 bytes 08411291
+ 008ecfd0 bytes 08c13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa93ac47f50cc9b3f4773fe263edbf6b"></a>

### [`008ea808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea808.md) → [`008ecfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfe4.md) FUN_008ecfe4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ecff0",
      "incomplete_value": false,
      "site": "008ecff0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea814",
      "incomplete_value": false,
      "site": "008ea814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:490:8"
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
      "008ecff0",
      "DATA",
      [
        "storage",
        "00c86490",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ecff0",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea808.md#insn-008ea80c) · [`008ea810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea808.md#insn-008ea810)
- 新版 [`008ecfe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfe4.md#insn-008ecfe8) · [`008ecfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ec/008ecfe4.md#insn-008ecfec)

~~~diff
- 008ea80c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008ecfe8 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008ea80c bytes e91c0090
+ 008ecfe8 bytes e91c00b0
- 008ea810 ["COPY", "tmp:0:8", ["const:490:8"]]
- 008ea810 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008ea810 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008ea810 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008ecfec ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 008ecfec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008ecfec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008ecfec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008ea810 bytes 29411291
+ 008ecfec bytes 29c13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-191467b215be2d2ce8b08bb80a098e21"></a>

### [`008ea8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea8d0.md) → [`008ed0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0ac.md) FUN_008ed0ac

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed0cc",
      "incomplete_value": false,
      "site": "008ed0d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea8f0",
      "incomplete_value": false,
      "site": "008ea8f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:510:8"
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
      "008ed0d0",
      "DATA",
      [
        "storage",
        "00c86510",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed0d0",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea8d0.md#insn-008ea8e4) · [`008ea8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea8d0.md#insn-008ea8ec) · [`008ea8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea8d0.md#insn-008ea8f0)
- 新版 [`008ed0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0ac.md#insn-008ed0c0) · [`008ed0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0ac.md#insn-008ed0c8) · [`008ed0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0ac.md#insn-008ed0cc)

~~~diff
- 008ea8e4 ["INT_ADD", "register:40f0:8", ["const:8ea8e4:8", "const:4:8"]]
- 008ea8e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ed0c0 ["INT_ADD", "register:40f0:8", ["const:8ed0c0:8", "const:4:8"]]
+ 008ed0c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ea8e4 bytes 37ba0d94
+ 008ed0c0 bytes 88be0d94
- 008ea8ec ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed0c8 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008ea8ec bytes e81c0090
+ 008ed0c8 bytes e81c0090
- 008ea8f0 ["COPY", "tmp:0:8", ["const:510:8"]]
- 008ea8f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ea8f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ea8f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed0cc ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 008ed0cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed0cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed0cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ea8f0 bytes 08411491
+ 008ed0cc bytes 08c13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b14f93ab7264a0813a90fbc5c151bb2"></a>

### [`008ea908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea908.md) → [`008ed0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0e4.md) FUN_008ed0e4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed0e8",
      "incomplete_value": false,
      "site": "008ed0ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ea90c",
      "incomplete_value": false,
      "site": "008ea910",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:510:8"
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
      "008ed0ec",
      "DATA",
      [
        "storage",
        "00c86510",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed0ec",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea908.md#insn-008ea908) · [`008ea90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea908.md#insn-008ea90c)
- 新版 [`008ed0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0e4.md#insn-008ed0e4) · [`008ed0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed0e4.md#insn-008ed0e8)

~~~diff
- 008ea908 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed0e4 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008ea908 bytes e81c0090
+ 008ed0e4 bytes e81c0090
- 008ea90c ["COPY", "tmp:0:8", ["const:510:8"]]
- 008ea90c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ea90c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ea90c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed0e8 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 008ed0e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed0e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed0e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ea90c bytes 08411491
+ 008ed0e8 bytes 08c13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f84fdc9f44231dff918861dfa2176dcc"></a>

### [`008ea928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea928.md) → [`008ed104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed104.md) FUN_008ed104

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 17件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.34% / 新版 86.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 2件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ed234",
      "incomplete_value": true,
      "site": "008ed234",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:4d6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eaa58",
      "incomplete_value": true,
      "site": "008eaa58",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:7c3:8"
              ]
            ]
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
      "definition_site": "008ed258",
      "incomplete_value": false,
      "site": "008ed258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eaa7c",
      "incomplete_value": false,
      "site": "008eaa7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:600:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ed2b8",
      "incomplete_value": true,
      "site": "008ed2b8",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:23a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eaadc",
      "incomplete_value": true,
      "site": "008eaadc",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:5db:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008ed140",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008ed15c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008ed1d0",
      "DATA",
      [
        "storage",
        "004362dc",
        null,
        "byte[51]"
      ]
    ]
  ],
  "added": [
    [
      "008ed140",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008ed15c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008ed21c",
      "READ",
      [
        "storage",
        "002b94d6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ea964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea928.md#insn-008ea964) · [`008ea980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea928.md#insn-008ea980) · [`008ea9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008ea928.md#insn-008ea9cc)
- 新版 [`008ed140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed104.md#insn-008ed140) · [`008ed15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed104.md#insn-008ed15c) · [`008ed1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed104.md#insn-008ed1a8)

~~~diff
- 008ea964 ["INT_ADD", "register:40f0:8", ["const:8ea964:8", "const:4:8"]]
- 008ea964 ["CALL", null, ["ram:47b064:8"]]
+ 008ed140 ["INT_ADD", "register:40f0:8", ["const:8ed140:8", "const:4:8"]]
+ 008ed140 ["CALL", null, ["ram:47d294:8"]]
- 008ea964 bytes c041ee97
+ 008ed140 bytes 5540ee97
- 008ea980 ["INT_ADD", "register:40f0:8", ["const:8ea980:8", "const:4:8"]]
- 008ea980 ["CALL", null, ["ram:47b064:8"]]
+ 008ed15c ["INT_ADD", "register:40f0:8", ["const:8ed15c:8", "const:4:8"]]
+ 008ed15c ["CALL", null, ["ram:47d294:8"]]
- 008ea980 bytes b941ee97
+ 008ed15c bytes 4e40ee97
- 008ea9cc ["INT_ADD", "register:40f0:8", ["const:8ea9cc:8", "const:4:8"]]
- 008ea9cc ["CALL", null, ["callee:008e80d4:8"]]
+ 008ed1a8 ["INT_ADD", "register:40f0:8", ["const:8ed1a8:8", "const:4:8"]]
+ 008ed1a8 ["CALL", null, ["callee:008e80d4:8"]]
- 008ea9cc bytes cbebff97
+ 008ed1a8 bytes cbebff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b47f174ee192be058d3c11b7184a28f4"></a>

### [`008eae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae14.md) → [`008ed5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed5f0.md) FUN_008ed5f0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed610",
      "incomplete_value": false,
      "site": "008ed614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eae34",
      "incomplete_value": false,
      "site": "008eae38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:580:8"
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
      "008ed614",
      "DATA",
      [
        "storage",
        "00c86580",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed614",
      "DATA",
      [
        "storage",
        "00c89f20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae14.md#insn-008eae28) · [`008eae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae14.md#insn-008eae30) · [`008eae34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae14.md#insn-008eae34)
- 新版 [`008ed604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed5f0.md#insn-008ed604) · [`008ed60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed5f0.md#insn-008ed60c) · [`008ed610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed5f0.md#insn-008ed610)

~~~diff
- 008eae28 ["INT_ADD", "register:40f0:8", ["const:8eae28:8", "const:4:8"]]
- 008eae28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ed604 ["INT_ADD", "register:40f0:8", ["const:8ed604:8", "const:4:8"]]
+ 008ed604 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eae28 bytes e6b80d94
+ 008ed604 bytes 37bd0d94
- 008eae30 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed60c ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008eae30 bytes e81c0090
+ 008ed60c bytes e81c0090
- 008eae34 ["COPY", "tmp:0:8", ["const:580:8"]]
- 008eae34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eae34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eae34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed610 ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 008ed610 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed610 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed610 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eae34 bytes 08011691
+ 008ed610 bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fba8756afeafbad6e2f0a57e2f4c36a9"></a>

### [`008eae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae4c.md) → [`008ed628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed628.md) FUN_008ed628

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed62c",
      "incomplete_value": false,
      "site": "008ed630",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eae50",
      "incomplete_value": false,
      "site": "008eae54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:580:8"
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
      "008ed630",
      "DATA",
      [
        "storage",
        "00c86580",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed630",
      "DATA",
      [
        "storage",
        "00c89f20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae4c.md#insn-008eae4c) · [`008eae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae4c.md#insn-008eae50)
- 新版 [`008ed628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed628.md#insn-008ed628) · [`008ed62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed628.md#insn-008ed62c)

~~~diff
- 008eae4c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed628 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008eae4c bytes e81c0090
+ 008ed628 bytes e81c0090
- 008eae50 ["COPY", "tmp:0:8", ["const:580:8"]]
- 008eae50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eae50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eae50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed62c ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 008ed62c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed62c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed62c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eae50 bytes 08011691
+ 008ed62c bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36068ff8294ca28cdc320fe11c911592"></a>

### [`008eae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae6c.md) → [`008ed648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed648.md) FUN_008ed648

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008ed670",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008eae94",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008ed670",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008ed670",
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

- 旧版 [`008eae94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae6c.md#insn-008eae94) · [`008eae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eae6c.md#insn-008eae90)
- 新版 [`008ed670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed648.md#insn-008ed670) · [`008ed66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed648.md#insn-008ed66c)

~~~diff
- 008eae94 ["INT_ADD", "register:40f0:8", ["const:8eae94:8", "const:4:8"]]
- 008eae94 ["CALL", null, ["ram:47b064:8"]]
+ 008ed670 ["INT_ADD", "register:40f0:8", ["const:8ed670:8", "const:4:8"]]
+ 008ed670 ["CALL", null, ["ram:47d294:8"]]
- 008eae94 bytes 7440ee97
+ 008ed670 bytes 093fee97
- 008eae90 ["INT_ADD", "register:40f0:8", ["const:8eae90:8", "const:4:8"]]
- 008eae90 ["CALL", null, ["callee:008bccc4:8"]]
+ 008ed66c ["INT_ADD", "register:40f0:8", ["const:8ed66c:8", "const:4:8"]]
+ 008ed66c ["CALL", null, ["callee:008bccc4:8"]]
- 008eae90 bytes 953dff97
+ 008ed66c bytes 963dff97
~~~


<a id="compare-9f3c5b2f62b7e45079115fee1e7fe769"></a>

### [`008eaed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaed8.md) → [`008ed6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6b4.md) FUN_008ed6b4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed6d4",
      "incomplete_value": false,
      "site": "008ed6d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eaef8",
      "incomplete_value": false,
      "site": "008eaefc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "008ed6d8",
      "DATA",
      [
        "storage",
        "00c86600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed6d8",
      "DATA",
      [
        "storage",
        "00c89fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eaeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaed8.md#insn-008eaeec) · [`008eaef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaed8.md#insn-008eaef4) · [`008eaef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaed8.md#insn-008eaef8)
- 新版 [`008ed6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6b4.md#insn-008ed6c8) · [`008ed6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6b4.md#insn-008ed6d0) · [`008ed6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6b4.md#insn-008ed6d4)

~~~diff
- 008eaeec ["INT_ADD", "register:40f0:8", ["const:8eaeec:8", "const:4:8"]]
- 008eaeec ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ed6c8 ["INT_ADD", "register:40f0:8", ["const:8ed6c8:8", "const:4:8"]]
+ 008ed6c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eaeec bytes b5b80d94
+ 008ed6c8 bytes 06bd0d94
- 008eaef4 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed6d0 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008eaef4 bytes e81c0090
+ 008ed6d0 bytes e81c0090
- 008eaef8 ["COPY", "tmp:0:8", ["const:600:8"]]
- 008eaef8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eaef8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eaef8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed6d4 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 008ed6d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed6d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed6d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eaef8 bytes 08011891
+ 008ed6d4 bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b6481cf848a4a0f91a25974a7c101e8"></a>

### [`008eaf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf10.md) → [`008ed6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6ec.md) FUN_008ed6ec

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed6f0",
      "incomplete_value": false,
      "site": "008ed6f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eaf14",
      "incomplete_value": false,
      "site": "008eaf18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "008ed6f4",
      "DATA",
      [
        "storage",
        "00c86600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed6f4",
      "DATA",
      [
        "storage",
        "00c89fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eaf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf10.md#insn-008eaf10) · [`008eaf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf10.md#insn-008eaf14)
- 新版 [`008ed6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6ec.md#insn-008ed6ec) · [`008ed6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed6ec.md#insn-008ed6f0)

~~~diff
- 008eaf10 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed6ec ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008eaf10 bytes e81c0090
+ 008ed6ec bytes e81c0090
- 008eaf14 ["COPY", "tmp:0:8", ["const:600:8"]]
- 008eaf14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eaf14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eaf14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed6f0 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 008ed6f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed6f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed6f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eaf14 bytes 08011891
+ 008ed6f0 bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40ce51c5568858f895c3ba03962e75fb"></a>

### [`008eaf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf30.md) → [`008ed70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed70c.md) FUN_008ed70c

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008ed734",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008eaf58",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008ed734",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008ed734",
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

- 旧版 [`008eaf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf30.md#insn-008eaf58) · [`008eaf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf30.md#insn-008eaf54)
- 新版 [`008ed734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed70c.md#insn-008ed734) · [`008ed730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed70c.md#insn-008ed730)

~~~diff
- 008eaf58 ["INT_ADD", "register:40f0:8", ["const:8eaf58:8", "const:4:8"]]
- 008eaf58 ["CALL", null, ["ram:47b064:8"]]
+ 008ed734 ["INT_ADD", "register:40f0:8", ["const:8ed734:8", "const:4:8"]]
+ 008ed734 ["CALL", null, ["ram:47d294:8"]]
- 008eaf58 bytes 4340ee97
+ 008ed734 bytes d83eee97
- 008eaf54 ["INT_ADD", "register:40f0:8", ["const:8eaf54:8", "const:4:8"]]
- 008eaf54 ["CALL", null, ["callee:008bccc4:8"]]
+ 008ed730 ["INT_ADD", "register:40f0:8", ["const:8ed730:8", "const:4:8"]]
+ 008ed730 ["CALL", null, ["callee:008bccc4:8"]]
- 008eaf54 bytes 643dff97
+ 008ed730 bytes 653dff97
~~~


<a id="compare-f99b60749f44e5162b7659b1bcc90519"></a>

### [`008eaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf9c.md) → [`008ed778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed778.md) FUN_008ed778

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed798",
      "incomplete_value": false,
      "site": "008ed79c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eafbc",
      "incomplete_value": false,
      "site": "008eafc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:680:8"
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
      "008ed79c",
      "DATA",
      [
        "storage",
        "00c86680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed79c",
      "DATA",
      [
        "storage",
        "00c8a020",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eafb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf9c.md#insn-008eafb0) · [`008eafb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf9c.md#insn-008eafb8) · [`008eafbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eaf9c.md#insn-008eafbc)
- 新版 [`008ed78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed778.md#insn-008ed78c) · [`008ed794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed778.md#insn-008ed794) · [`008ed798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed778.md#insn-008ed798)

~~~diff
- 008eafb0 ["INT_ADD", "register:40f0:8", ["const:8eafb0:8", "const:4:8"]]
- 008eafb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ed78c ["INT_ADD", "register:40f0:8", ["const:8ed78c:8", "const:4:8"]]
+ 008ed78c ["CALL", null, ["callee:00c5cae0:8"]]
- 008eafb0 bytes 84b80d94
+ 008ed78c bytes d5bc0d94
- 008eafb8 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed794 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eafb8 bytes e81c0090
+ 008ed794 bytes e81c00b0
- 008eafbc ["COPY", "tmp:0:8", ["const:680:8"]]
- 008eafbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eafbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eafbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed798 ["COPY", "tmp:0:8", ["const:20:8"]]
+ 008ed798 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed798 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed798 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eafbc bytes 08011a91
+ 008ed798 bytes 08810091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90212784fd2809fad944538816ff87c7"></a>

### [`008eafd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eafd4.md) → [`008ed7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed7b0.md) FUN_008ed7b0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed7b4",
      "incomplete_value": false,
      "site": "008ed7b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eafd8",
      "incomplete_value": false,
      "site": "008eafdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:680:8"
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
      "008ed7b8",
      "DATA",
      [
        "storage",
        "00c86680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed7b8",
      "DATA",
      [
        "storage",
        "00c8a020",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eafd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eafd4.md#insn-008eafd4) · [`008eafd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ea/008eafd4.md#insn-008eafd8)
- 新版 [`008ed7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed7b0.md#insn-008ed7b0) · [`008ed7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed7b0.md#insn-008ed7b4)

~~~diff
- 008eafd4 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed7b0 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eafd4 bytes e81c0090
+ 008ed7b0 bytes e81c00b0
- 008eafd8 ["COPY", "tmp:0:8", ["const:680:8"]]
- 008eafd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eafd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eafd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed7b4 ["COPY", "tmp:0:8", ["const:20:8"]]
+ 008ed7b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed7b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed7b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eafd8 bytes 08011a91
+ 008ed7b4 bytes 08810091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb502cf9c174ab9abc80cdf327ea3f72"></a>

### [`008eb0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0c0.md) → [`008ed89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed89c.md) FUN_008ed89c

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed8c0",
      "incomplete_value": false,
      "site": "008ed8c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eb0e4",
      "incomplete_value": false,
      "site": "008eb0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:710:8"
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
      "008ed8c0",
      "DATA",
      [
        "storage",
        "00c86710",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed8c0",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eb0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0c0.md#insn-008eb0d4) · [`008eb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0c0.md#insn-008eb0dc) · [`008eb0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0c0.md#insn-008eb0e0)
- 新版 [`008ed8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed89c.md#insn-008ed8b0) · [`008ed8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed89c.md#insn-008ed8b8) · [`008ed8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed89c.md#insn-008ed8bc)

~~~diff
- 008eb0d4 ["INT_ADD", "register:40f0:8", ["const:8eb0d4:8", "const:4:8"]]
- 008eb0d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ed8b0 ["INT_ADD", "register:40f0:8", ["const:8ed8b0:8", "const:4:8"]]
+ 008ed8b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb0d4 bytes 3bb80d94
+ 008ed8b0 bytes 8cbc0d94
- 008eb0dc ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ed8b8 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eb0dc bytes c81c00f0
+ 008ed8b8 bytes e81c00b0
- 008eb0e0 ["COPY", "tmp:0:8", ["const:710:8"]]
- 008eb0e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eb0e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eb0e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ed8bc ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 008ed8bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed8bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ed8bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eb0e0 bytes 08411c91
+ 008ed8bc bytes 08c10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5d88346529d66ae98324c8c57999ab0"></a>

### [`008eb0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0f4.md) → [`008ed8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed8d0.md) FUN_008ed8d0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ed8dc",
      "incomplete_value": false,
      "site": "008ed8dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eb100",
      "incomplete_value": false,
      "site": "008eb100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:710:8"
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
      "008ed8dc",
      "DATA",
      [
        "storage",
        "00c86710",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ed8dc",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eb0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0f4.md#insn-008eb0f8) · [`008eb0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb0f4.md#insn-008eb0fc)
- 新版 [`008ed8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed8d0.md#insn-008ed8d4) · [`008ed8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008ed8d0.md#insn-008ed8d8)

~~~diff
- 008eb0f8 ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008ed8d4 ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 008eb0f8 bytes c91c00f0
+ 008ed8d4 bytes e91c00b0
- 008eb0fc ["COPY", "tmp:0:8", ["const:710:8"]]
- 008eb0fc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008eb0fc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008eb0fc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008ed8d8 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 008ed8d8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008ed8d8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008ed8d8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008eb0fc bytes 29411c91
+ 008ed8d8 bytes 29c10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-444d02df87be7e9f18e14aef1280c087"></a>

### [`008eb45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb45c.md) → [`008edc38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc38.md) FUN_008edc38

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008edc5c",
      "incomplete_value": false,
      "site": "008edc5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:120:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eb480",
      "incomplete_value": false,
      "site": "008eb480",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "008edc5c",
      "DATA",
      [
        "storage",
        "00c86780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008edc5c",
      "DATA",
      [
        "storage",
        "00c8a120",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eb470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb45c.md#insn-008eb470) · [`008eb478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb45c.md#insn-008eb478) · [`008eb47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb45c.md#insn-008eb47c)
- 新版 [`008edc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc38.md#insn-008edc4c) · [`008edc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc38.md#insn-008edc54) · [`008edc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc38.md#insn-008edc58)

~~~diff
- 008eb470 ["INT_ADD", "register:40f0:8", ["const:8eb470:8", "const:4:8"]]
- 008eb470 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008edc4c ["INT_ADD", "register:40f0:8", ["const:8edc4c:8", "const:4:8"]]
+ 008edc4c ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb470 bytes 54b70d94
+ 008edc4c bytes a5bb0d94
- 008eb478 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008edc54 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eb478 bytes c81c00f0
+ 008edc54 bytes e81c00b0
- 008eb47c ["COPY", "tmp:0:8", ["const:780:8"]]
- 008eb47c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eb47c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eb47c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008edc58 ["COPY", "tmp:0:8", ["const:120:8"]]
+ 008edc58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008edc58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008edc58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eb47c bytes 08011e91
+ 008edc58 bytes 08810491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a25c72036fd3c0ffdde380aa935a782e"></a>

### [`008eb4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb4ac.md) → [`008edc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc88.md) FUN_008edc88

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008edcb0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008eb4d4",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008edcb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008edcb0",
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

- 旧版 [`008eb4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb4ac.md#insn-008eb4d4) · [`008eb4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb4ac.md#insn-008eb4d0)
- 新版 [`008edcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc88.md#insn-008edcb0) · [`008edcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edc88.md#insn-008edcac)

~~~diff
- 008eb4d4 ["INT_ADD", "register:40f0:8", ["const:8eb4d4:8", "const:4:8"]]
- 008eb4d4 ["CALL", null, ["ram:47b064:8"]]
+ 008edcb0 ["INT_ADD", "register:40f0:8", ["const:8edcb0:8", "const:4:8"]]
+ 008edcb0 ["CALL", null, ["ram:47d294:8"]]
- 008eb4d4 bytes e43eee97
+ 008edcb0 bytes 793dee97
- 008eb4d0 ["INT_ADD", "register:40f0:8", ["const:8eb4d0:8", "const:4:8"]]
- 008eb4d0 ["CALL", null, ["callee:008bccc4:8"]]
+ 008edcac ["INT_ADD", "register:40f0:8", ["const:8edcac:8", "const:4:8"]]
+ 008edcac ["CALL", null, ["callee:008bccc4:8"]]
- 008eb4d0 bytes 053cff97
+ 008edcac bytes 063cff97
~~~


<a id="compare-93f6d9b34d27b53b84f99e07f54ebed8"></a>

### [`008eb518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb518.md) → [`008edcf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edcf4.md) FUN_008edcf4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008edd18",
      "incomplete_value": false,
      "site": "008edd18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eb53c",
      "incomplete_value": false,
      "site": "008eb53c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:800:8"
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
      "008edd18",
      "DATA",
      [
        "storage",
        "00c86800",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008edd18",
      "DATA",
      [
        "storage",
        "00c8a1a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eb52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb518.md#insn-008eb52c) · [`008eb534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb518.md#insn-008eb534) · [`008eb538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb518.md#insn-008eb538)
- 新版 [`008edd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edcf4.md#insn-008edd08) · [`008edd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edcf4.md#insn-008edd10) · [`008edd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edcf4.md#insn-008edd14)

~~~diff
- 008eb52c ["INT_ADD", "register:40f0:8", ["const:8eb52c:8", "const:4:8"]]
- 008eb52c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008edd08 ["INT_ADD", "register:40f0:8", ["const:8edd08:8", "const:4:8"]]
+ 008edd08 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb52c bytes 25b70d94
+ 008edd08 bytes 76bb0d94
- 008eb534 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008edd10 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eb534 bytes c81c00f0
+ 008edd10 bytes e81c00b0
- 008eb538 ["COPY", "tmp:0:8", ["const:800:8"]]
- 008eb538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eb538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eb538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008edd14 ["COPY", "tmp:0:8", ["const:1a0:8"]]
+ 008edd14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008edd14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008edd14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eb538 bytes 08012091
+ 008edd14 bytes 08810691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddbb8f81e67dbf7e00376797ec02901f"></a>

### [`008eb568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb568.md) → [`008edd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edd44.md) FUN_008edd44

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008edd6c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008eb590",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008edd6c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008edd6c",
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

- 旧版 [`008eb590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb568.md#insn-008eb590) · [`008eb58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb568.md#insn-008eb58c)
- 新版 [`008edd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edd44.md#insn-008edd6c) · [`008edd68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008edd44.md#insn-008edd68)

~~~diff
- 008eb590 ["INT_ADD", "register:40f0:8", ["const:8eb590:8", "const:4:8"]]
- 008eb590 ["CALL", null, ["ram:47b064:8"]]
+ 008edd6c ["INT_ADD", "register:40f0:8", ["const:8edd6c:8", "const:4:8"]]
+ 008edd6c ["CALL", null, ["ram:47d294:8"]]
- 008eb590 bytes b53eee97
+ 008edd6c bytes 4a3dee97
- 008eb58c ["INT_ADD", "register:40f0:8", ["const:8eb58c:8", "const:4:8"]]
- 008eb58c ["CALL", null, ["callee:008bccc4:8"]]
+ 008edd68 ["INT_ADD", "register:40f0:8", ["const:8edd68:8", "const:4:8"]]
+ 008edd68 ["CALL", null, ["callee:008bccc4:8"]]
- 008eb58c bytes d63bff97
+ 008edd68 bytes d73bff97
~~~


<a id="compare-82500aceee0ab284129df59f227d0b38"></a>

### [`008eb5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb5d4.md) → [`008eddb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008eddb0.md) FUN_008eddb0

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008eddd4",
      "incomplete_value": false,
      "site": "008eddd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:220:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008eb5f8",
      "incomplete_value": false,
      "site": "008eb5f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "008eddd4",
      "DATA",
      [
        "storage",
        "00c86880",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008eddd4",
      "DATA",
      [
        "storage",
        "00c8a220",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008eb5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb5d4.md#insn-008eb5e8) · [`008eb5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb5d4.md#insn-008eb5f0) · [`008eb5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008eb5d4.md#insn-008eb5f4)
- 新版 [`008eddc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008eddb0.md#insn-008eddc4) · [`008eddcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008eddb0.md#insn-008eddcc) · [`008eddd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ed/008eddb0.md#insn-008eddd0)

~~~diff
- 008eb5e8 ["INT_ADD", "register:40f0:8", ["const:8eb5e8:8", "const:4:8"]]
- 008eb5e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008eddc4 ["INT_ADD", "register:40f0:8", ["const:8eddc4:8", "const:4:8"]]
+ 008eddc4 ["CALL", null, ["callee:00c5cae0:8"]]
- 008eb5e8 bytes f6b60d94
+ 008eddc4 bytes 47bb0d94
- 008eb5f0 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008eddcc ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008eb5f0 bytes c81c00f0
+ 008eddcc bytes e81c00b0
- 008eb5f4 ["COPY", "tmp:0:8", ["const:880:8"]]
- 008eb5f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008eb5f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008eb5f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008eddd0 ["COPY", "tmp:0:8", ["const:220:8"]]
+ 008eddd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008eddd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008eddd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008eb5f4 bytes 08012291
+ 008eddd0 bytes 08810891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbb2c0f2871f946cd911a856836b458e"></a>

### [`008ebaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebaf8.md) → [`008ee2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee2d4.md) FUN_008ee2d4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ee2f8",
      "incomplete_value": false,
      "site": "008ee2f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:2b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ebb1c",
      "incomplete_value": false,
      "site": "008ebb1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:910:8"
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
      "008ee2f8",
      "DATA",
      [
        "storage",
        "00c86910",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ee2f8",
      "DATA",
      [
        "storage",
        "00c8a2b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ebb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebaf8.md#insn-008ebb0c) · [`008ebb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebaf8.md#insn-008ebb14) · [`008ebb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebaf8.md#insn-008ebb18)
- 新版 [`008ee2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee2d4.md#insn-008ee2e8) · [`008ee2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee2d4.md#insn-008ee2f0) · [`008ee2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee2d4.md#insn-008ee2f4)

~~~diff
- 008ebb0c ["INT_ADD", "register:40f0:8", ["const:8ebb0c:8", "const:4:8"]]
- 008ebb0c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ee2e8 ["INT_ADD", "register:40f0:8", ["const:8ee2e8:8", "const:4:8"]]
+ 008ee2e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ebb0c bytes adb50d94
+ 008ee2e8 bytes feb90d94
- 008ebb14 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ee2f0 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008ebb14 bytes c81c00f0
+ 008ee2f0 bytes e81c0090
- 008ebb18 ["COPY", "tmp:0:8", ["const:910:8"]]
- 008ebb18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ebb18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ebb18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ee2f4 ["COPY", "tmp:0:8", ["const:2b0:8"]]
+ 008ee2f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee2f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee2f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ebb18 bytes 08412491
+ 008ee2f4 bytes 08c10a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f036183c5d22275109aa22066eecd551"></a>

### [`008ebb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebb48.md) → [`008ee324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee324.md) FUN_008ee324

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008ee348",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008ebb6c",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008ee348",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008ee348",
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

- 旧版 [`008ebb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebb48.md#insn-008ebb6c) · [`008ebb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebb48.md#insn-008ebb68)
- 新版 [`008ee348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee324.md#insn-008ee348) · [`008ee344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee324.md#insn-008ee344)

~~~diff
- 008ebb6c ["INT_ADD", "register:40f0:8", ["const:8ebb6c:8", "const:4:8"]]
- 008ebb6c ["CALL", null, ["ram:47b064:8"]]
+ 008ee348 ["INT_ADD", "register:40f0:8", ["const:8ee348:8", "const:4:8"]]
+ 008ee348 ["CALL", null, ["ram:47d294:8"]]
- 008ebb6c bytes 3e3dee97
+ 008ee348 bytes d33bee97
- 008ebb68 ["INT_ADD", "register:40f0:8", ["const:8ebb68:8", "const:4:8"]]
- 008ebb68 ["CALL", null, ["callee:008bccc4:8"]]
+ 008ee344 ["INT_ADD", "register:40f0:8", ["const:8ee344:8", "const:4:8"]]
+ 008ee344 ["CALL", null, ["callee:008bccc4:8"]]
- 008ebb68 bytes 5f3aff97
+ 008ee344 bytes 603aff97
~~~


<a id="compare-83efe640424197547827fbd5077d3595"></a>

### [`008ebbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebbbc.md) → [`008ee398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee398.md) FUN_008ee398

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ee3bc",
      "incomplete_value": false,
      "site": "008ee3bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ebbe0",
      "incomplete_value": false,
      "site": "008ebbe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:990:8"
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
      "008ee3bc",
      "DATA",
      [
        "storage",
        "00c86990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ee3bc",
      "DATA",
      [
        "storage",
        "00c8a330",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ebbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebbbc.md#insn-008ebbd0) · [`008ebbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebbbc.md#insn-008ebbd8) · [`008ebbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebbbc.md#insn-008ebbdc)
- 新版 [`008ee3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee398.md#insn-008ee3ac) · [`008ee3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee398.md#insn-008ee3b4) · [`008ee3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee398.md#insn-008ee3b8)

~~~diff
- 008ebbd0 ["INT_ADD", "register:40f0:8", ["const:8ebbd0:8", "const:4:8"]]
- 008ebbd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ee3ac ["INT_ADD", "register:40f0:8", ["const:8ee3ac:8", "const:4:8"]]
+ 008ee3ac ["CALL", null, ["callee:00c5cae0:8"]]
- 008ebbd0 bytes 7cb50d94
+ 008ee3ac bytes cdb90d94
- 008ebbd8 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ee3b4 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008ebbd8 bytes c81c00f0
+ 008ee3b4 bytes e81c0090
- 008ebbdc ["COPY", "tmp:0:8", ["const:990:8"]]
- 008ebbdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ebbdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ebbdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ee3b8 ["COPY", "tmp:0:8", ["const:330:8"]]
+ 008ee3b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee3b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee3b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ebbdc bytes 08412691
+ 008ee3b8 bytes 08c10c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5b7d903bdc3909675c671f69e93a1f7"></a>

### [`008ebc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebc0c.md) → [`008ee3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee3e8.md) FUN_008ee3e8

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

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
      "site": "008ee40c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008ebc30",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008ee40c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008ee40c",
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

- 旧版 [`008ebc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebc0c.md#insn-008ebc30) · [`008ebc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebc0c.md#insn-008ebc2c)
- 新版 [`008ee40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee3e8.md#insn-008ee40c) · [`008ee408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee3e8.md#insn-008ee408)

~~~diff
- 008ebc30 ["INT_ADD", "register:40f0:8", ["const:8ebc30:8", "const:4:8"]]
- 008ebc30 ["CALL", null, ["ram:47b064:8"]]
+ 008ee40c ["INT_ADD", "register:40f0:8", ["const:8ee40c:8", "const:4:8"]]
+ 008ee40c ["CALL", null, ["ram:47d294:8"]]
- 008ebc30 bytes 0d3dee97
+ 008ee40c bytes a23bee97
- 008ebc2c ["INT_ADD", "register:40f0:8", ["const:8ebc2c:8", "const:4:8"]]
- 008ebc2c ["CALL", null, ["callee:008bccc4:8"]]
+ 008ee408 ["INT_ADD", "register:40f0:8", ["const:8ee408:8", "const:4:8"]]
+ 008ee408 ["CALL", null, ["callee:008bccc4:8"]]
- 008ebc2c bytes 2e3aff97
+ 008ee408 bytes 2f3aff97
~~~


<a id="compare-551dbf336de3d7f98bd1e82a00a32031"></a>

### [`008ebd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd00.md) → [`008ee4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee4dc.md) FUN_008ee4dc

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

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
      "site": "008ee4f8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008ebd1c",
      "value": [
        "leaf",
        "ram:47b064:8"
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
      "008ee4f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008ee4f8",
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

- 旧版 [`008ebd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd00.md#insn-008ebd1c) · [`008ebd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd00.md#insn-008ebd18)
- 新版 [`008ee4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee4dc.md#insn-008ee4f8) · [`008ee4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee4dc.md#insn-008ee4f4)

~~~diff
- 008ebd1c ["INT_ADD", "register:40f0:8", ["const:8ebd1c:8", "const:4:8"]]
- 008ebd1c ["CALL", null, ["ram:47b064:8"]]
+ 008ee4f8 ["INT_ADD", "register:40f0:8", ["const:8ee4f8:8", "const:4:8"]]
+ 008ee4f8 ["CALL", null, ["ram:47d294:8"]]
- 008ebd1c bytes d23cee97
+ 008ee4f8 bytes 673bee97
- 008ebd18 ["INT_ADD", "register:40f0:8", ["const:8ebd18:8", "const:4:8"]]
- 008ebd18 ["CALL", null, ["callee:008bccc4:8"]]
+ 008ee4f4 ["INT_ADD", "register:40f0:8", ["const:8ee4f4:8", "const:4:8"]]
+ 008ee4f4 ["CALL", null, ["callee:008bccc4:8"]]
- 008ebd18 bytes f339ff97
+ 008ee4f4 bytes f439ff97
~~~


<a id="compare-abd9f097df78acad553eea40f226896c"></a>

### [`008ebd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd60.md) → [`008ee53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee53c.md) FUN_008ee53c

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ee560",
      "incomplete_value": false,
      "site": "008ee560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:430:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ebd84",
      "incomplete_value": false,
      "site": "008ebd84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:a90:8"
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
      "008ee560",
      "DATA",
      [
        "storage",
        "00c86a90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ee560",
      "DATA",
      [
        "storage",
        "00c8a430",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ebd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd60.md#insn-008ebd74) · [`008ebd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd60.md#insn-008ebd7c) · [`008ebd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebd60.md#insn-008ebd80)
- 新版 [`008ee550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee53c.md#insn-008ee550) · [`008ee558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee53c.md#insn-008ee558) · [`008ee55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee53c.md#insn-008ee55c)

~~~diff
- 008ebd74 ["INT_ADD", "register:40f0:8", ["const:8ebd74:8", "const:4:8"]]
- 008ebd74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ee550 ["INT_ADD", "register:40f0:8", ["const:8ee550:8", "const:4:8"]]
+ 008ee550 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ebd74 bytes 13b50d94
+ 008ee550 bytes 64b90d94
- 008ebd7c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ee558 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008ebd7c bytes c81c00f0
+ 008ee558 bytes e81c0090
- 008ebd80 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 008ebd80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008ebd80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008ebd80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ee55c ["COPY", "tmp:0:8", ["const:430:8"]]
+ 008ee55c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee55c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ee55c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008ebd80 bytes 08412a91
+ 008ee55c bytes 08c11091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b9a2841f06a53c2e6cf29bd860a108e"></a>

### [`008ebdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebdb0.md) → [`008ee58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008ee58c.md) FUN_008ee58c

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 15件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.44% / 新版 87.44%

CFGの説明率　旧版 47.14% / 新版 47.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ebdb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ebdb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ebdb8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ebdb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ebdb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ebdbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008ee590",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008ee594",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "008ee598",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ebdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebdb0.md#insn-008ebdb4) · [`008ebdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebdb0.md#insn-008ebdb8) · [`008ebdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008eb/008ebdb0.md#insn-008ebdbc)

~~~diff
- 008ebdb4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008ebdb4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008ebdb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:140:8"]]
- 008ebdb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ebdb4 bytes fd7b14a9
- 008ebdb8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:150:8"]]
- 008ebdb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 008ebdb8 bytes fcab00f9
- 008ebdbc ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 008ebdbc ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 008ebdbc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:160:8"]]
- 008ebdbc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ebdbc bytes f85f16a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b96a38037185857954d1f1bc11e4151"></a>

### [`008ec268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec268.md) → [`008eea44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eea44.md) FUN_008eea44

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008eea50",
      "incomplete_value": false,
      "site": "008eea50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:4a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ec274",
      "incomplete_value": false,
      "site": "008ec274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:b00:8"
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
      "008eea50",
      "DATA",
      [
        "storage",
        "00c86b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008eea50",
      "DATA",
      [
        "storage",
        "00c8a4a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ec26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec268.md#insn-008ec26c) · [`008ec270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec268.md#insn-008ec270)
- 新版 [`008eea48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eea44.md#insn-008eea48) · [`008eea4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eea44.md#insn-008eea4c)

~~~diff
- 008ec26c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008eea48 ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 008ec26c bytes c91c00d0
+ 008eea48 bytes e91c0090
- 008ec270 ["COPY", "tmp:0:8", ["const:b00:8"]]
- 008ec270 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008ec270 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008ec270 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008eea4c ["COPY", "tmp:0:8", ["const:4a0:8"]]
+ 008eea4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008eea4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008eea4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008ec270 bytes 29012c91
+ 008eea4c bytes 29811291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35cdf26a23582769e3007484527d2854"></a>

### [`008ec284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec284.md) → [`008eea60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eea60.md) FUN_008eea60

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec28c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "008eea68"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec2a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ec28c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008eea90"
      ]
    ],
    [
      "unmatched:008ec2a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008eea68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008eea90"
      ]
    ],
    [
      "008eea7c",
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

- 旧版 [`008ec28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec284.md#insn-008ec28c) · [`008ec2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec284.md#insn-008ec2a0)
- 新版 [`008eea68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eea60.md#insn-008eea68)

~~~diff
- 008ec28c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 008ec28c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 008ec28c bytes 41010054
- 008ec2a0 ["INT_ADD", "register:40f0:8", ["const:8ec2a0:8", "const:4:8"]]
- 008ec2a0 ["CALL", null, ["ram:47b064:8"]]
- 008ec2a0 bytes 713bee97
+ 008eea68 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 008eea68 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 008eea68 bytes 41010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5907c677743349c3487823b5129d928"></a>

### [`008ec334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec334.md) → [`008eeb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eeb10.md) FUN_008eeb10

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bcddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcddc.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 18.18% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 6件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec334"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec334"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec338"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ec334",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ec338",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ec33c",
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
      "008eeb10",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008eeb14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008eeb18",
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

- 旧版 [`008ec334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec334.md#insn-008ec334) · [`008ec338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec334.md#insn-008ec338) · [`008ec33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec334.md#insn-008ec33c)

~~~diff
- 008ec334 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008ec334 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008ec334 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 008ec334 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 008ec334 bytes fd7bbda9
- 008ec338 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 008ec338 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 008ec338 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 008ec338 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ec338 bytes f65701a9
- 008ec33c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008ec33c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008ec33c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 008ec33c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ec33c bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab7cc052cff856a4a7b600cfe68d08dc"></a>

### [`008ec460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec460.md) → [`008eec3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eec3c.md) _INIT_174

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 52.54% / 新版 52.54%

CFGの説明率　旧版 87.50% / 新版 93.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec490"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec4a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec4a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ec490",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ec49c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:008ec4a4",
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
      "008eec6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008eec78",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008eec80",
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

- 旧版 [`008ec490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec460.md#insn-008ec490) · [`008ec4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec460.md#insn-008ec4a4) · [`008ec4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec460.md#insn-008ec4a8)

~~~diff
- 008ec490 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008ec490 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008ec490 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008ec490 bytes a9831ff8
- 008ec4a4 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 008ec4a4 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 008ec4a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 008ec4a4 bytes ea130278
- 008ec4a8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 008ec4a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 008ec4a8 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb30a11ff1cf5dfa5fa62ac9201a60c7"></a>

### [`008ec884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec884.md) → [`008ef060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef060.md) FUN_008ef060

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`008ec7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec7f0.md) [`008ed608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed608.md) [`008f6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6718.md) [`008f7e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7e50.md) · 呼出先 13件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) [`008f36e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md)
- 新版 呼出元 4件 [`008eefcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ee/008eefcc.md) [`008efde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efde4.md) [`008f8ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f8/008f8ef0.md) [`008fa61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa61c.md) · 呼出先 13件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00635c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/00635c2c.md) [`008f5eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f5/008f5eb8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.80% / 新版 80.80%

CFGの説明率　旧版 41.67% / 新版 43.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ec8bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ecac4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ecac8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ec8bc",
      "WRITE",
      [
        "storage",
        "Stack[-0xcc]",
        null,
        null
      ]
    ],
    [
      "008ef10c",
      "PARAM",
      [
        "storage",
        "002c8785",
        null,
        null
      ]
    ],
    [
      "008ef14c",
      "PARAM",
      [
        "storage",
        "002c8785",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008ef098",
      "WRITE",
      [
        "storage",
        "Stack[-0xcc]",
        null,
        null
      ]
    ],
    [
      "008ef10c",
      "PARAM",
      [
        "storage",
        "002c942d",
        null,
        null
      ]
    ],
    [
      "008ef14c",
      "PARAM",
      [
        "storage",
        "002c942d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ec8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec884.md#insn-008ec8bc) · [`008ec938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec884.md#insn-008ec938) · [`008ec988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec884.md#insn-008ec988)
- 新版 [`008ef114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef060.md#insn-008ef114)

~~~diff
- 008ec8bc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:14:8"]]
- 008ec8bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
- 008ec8bc bytes e11700b9
- 008ec938 ["INT_ADD", "register:40f0:8", ["const:8ec938:8", "const:4:8"]]
- 008ec938 ["CALL", null, ["callee:008fd744:8"]]
+ 008ef114 ["INT_ADD", "register:40f0:8", ["const:8ef114:8", "const:4:8"]]
+ 008ef114 ["CALL", null, ["callee:008fd744:8"]]
- 008ec938 bytes 91390094
+ 008ef114 bytes 8c390094
- 008ec988 ["INT_EQUAL", "tmp:0:1", ["register:40b8:8", "const:0:8"]]
- 008ec988 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 008ec988 bytes 770100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b24ab310eb707091571eed7489e85e1"></a>

### [`008ecee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ecee0.md) → [`008ef6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef6bc.md) FUN_008ef6bc

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008f7acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7acc.md) · 呼出先 14件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`008fa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa2a0.md) · 呼出先 14件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.04% / 新版 83.04%

CFGの説明率　旧版 71.74% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ecf3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ecf40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ecf64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ecf3c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:008ecf3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ecf48",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ]
  ],
  "added": [
    [
      "008ef718",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "008ef718",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "008ef724",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ecf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ecee0.md#insn-008ecf3c) · [`008ecf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ecee0.md#insn-008ecf40) · [`008ecf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ecee0.md#insn-008ecf48)

~~~diff
- 008ecf3c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 008ecf3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 008ecf3c bytes e91700f9
- 008ecf40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8:8"]]
- 008ecf40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008ecf40 bytes 880600f9
- 008ecf48 ["INT_ADD", "register:40f0:8", ["const:8ecf48:8", "const:4:8"]]
- 008ecf48 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ecf48 bytes 9eb00d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1b3fdc85f4d574df822ee73bf335098"></a>

### [`008ed1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed1dc.md) → [`008ef9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef9b8.md) FUN_008ef9b8

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`008f7acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7acc.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00801728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801728.md) [`00805170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00805/00805170.md) [`008f9d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d54.md)
- 新版 呼出元 1件 [`008fa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa2a0.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00803da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803da8.md) [`008077f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00807/008077f0.md) [`008fc51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc51c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.73% / 新版 98.73%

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
      "site": "008efa2c",
      "value": [
        "leaf",
        "ram:8077f0:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008ed250",
      "value": [
        "leaf",
        "ram:805170:8"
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
      "008efa2c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00805170"
      ]
    ]
  ],
  "added": [
    [
      "008efa2c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008077f0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ed250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed1dc.md#insn-008ed250) · [`008ed238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed1dc.md#insn-008ed238) · [`008ed244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed1dc.md#insn-008ed244)
- 新版 [`008efa2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef9b8.md#insn-008efa2c) · [`008efa14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef9b8.md#insn-008efa14) · [`008efa20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef9b8.md#insn-008efa20)

~~~diff
- 008ed250 ["INT_ADD", "register:40f0:8", ["const:8ed250:8", "const:4:8"]]
- 008ed250 ["CALL", null, ["ram:805170:8"]]
+ 008efa2c ["INT_ADD", "register:40f0:8", ["const:8efa2c:8", "const:4:8"]]
+ 008efa2c ["CALL", null, ["ram:8077f0:8"]]
- 008ed250 bytes c85ffc97
+ 008efa2c bytes 715ffc97
- 008ed238 ["INT_ADD", "register:40f0:8", ["const:8ed238:8", "const:4:8"]]
- 008ed238 ["CALL", null, ["callee:00803af4:8"]]
+ 008efa14 ["INT_ADD", "register:40f0:8", ["const:8efa14:8", "const:4:8"]]
+ 008efa14 ["CALL", null, ["callee:00803af4:8"]]
- 008ed238 bytes 8f50fc97
+ 008efa14 bytes 3850fc97
- 008ed244 ["INT_ADD", "register:40f0:8", ["const:8ed244:8", "const:4:8"]]
- 008ed244 ["CALL", null, ["callee:00803da8:8"]]
+ 008efa20 ["INT_ADD", "register:40f0:8", ["const:8efa20:8", "const:4:8"]]
+ 008efa20 ["CALL", null, ["callee:00803da8:8"]]
- 008ed244 bytes 3951fc97
+ 008efa20 bytes e250fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f11b89540ac4208ced5ffe63702c4277"></a>

### [`008ed318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed318.md) → [`008efaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efaf4.md) FUN_008efaf4

採用 · 移動量 `+0x27dc` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008f0d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md) · 呼出先 8件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md)
- 新版 呼出元 1件 [`008f3534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3534.md) · 呼出先 8件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`005cf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf71c.md) [`00666cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666cec.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008efb30",
      "incomplete_value": true,
      "site": "008efb40",
      "value": [
        "LOAD",
        "16",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:906:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ed354",
      "incomplete_value": true,
      "site": "008ed364",
      "value": [
        "LOAD",
        "16",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:c3b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008efb44",
      "incomplete_value": true,
      "site": "008efb44",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ed368",
      "incomplete_value": true,
      "site": "008ed368",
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
                "const:f:8"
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
      "definition_site": "008efb38",
      "incomplete_value": true,
      "site": "008efb48",
      "value": [
        "LOAD",
        "16",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ed35c",
      "incomplete_value": true,
      "site": "008ed36c",
      "value": [
        "LOAD",
        "16",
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
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:4e0:8"
              ]
            ]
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
      "008efb30",
      "READ",
      [
        "storage",
        "002a5c3b",
        null,
        "string"
      ]
    ],
    [
      "008efb34",
      "READ",
      [
        "storage",
        "002a5c4a",
        null,
        "string"
      ]
    ],
    [
      "008efb38",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008efb30",
      "READ",
      [
        "storage",
        "002a6906",
        null,
        "string"
      ]
    ],
    [
      "008efb34",
      "READ",
      [
        "storage",
        "002a6915",
        null,
        "string"
      ]
    ],
    [
      "008efb38",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ed38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed318.md#insn-008ed38c) · [`008ed344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed318.md#insn-008ed344) · [`008ed348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed318.md#insn-008ed348)
- 新版 [`008efb68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efaf4.md#insn-008efb68) · [`008efb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efaf4.md#insn-008efb20) · [`008efb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008efaf4.md#insn-008efb24)

~~~diff
- 008ed38c ["INT_ADD", "register:40f0:8", ["const:8ed38c:8", "const:4:8"]]
- 008ed38c ["CALL", null, ["ram:664ca0:8"]]
+ 008efb68 ["INT_ADD", "register:40f0:8", ["const:8efb68:8", "const:4:8"]]
+ 008efb68 ["CALL", null, ["ram:666cec:8"]]
- 008ed38c bytes 45def597
+ 008efb68 bytes 61dcf597
- 008ed344 ["INT_ADD", "register:40f0:8", ["const:8ed344:8", "const:4:8"]]
- 008ed344 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008efb20 ["INT_ADD", "register:40f0:8", ["const:8efb20:8", "const:4:8"]]
+ 008efb20 ["CALL", null, ["callee:00c5cae0:8"]]
- 008ed344 bytes 9faf0d94
+ 008efb20 bytes f0b30d94
- 008ed348 ["COPY", "register:4040:8", ["const:2a5000:8"]]
+ 008efb24 ["COPY", "register:4040:8", ["const:2a6000:8"]]
- 008ed348 bytes c8cdff90
+ 008efb24 bytes a8cdfff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf29458654fd4436d2ecee9cd104322b"></a>

### [`008ee520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md) → [`008f0cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f0/008f0cf8.md) FUN_008f0cf8

採用 · 移動量 `+0x27d8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008f0d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md) [`008f43ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f4/008f43ac.md) [`008f79fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md) · 呼出先 53件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eae0.md) [`0046eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eaf0.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md)
- 新版 呼出元 3件 [`008f3534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3534.md) [`008f6b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f6/008f6b84.md) [`008fa1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa1d0.md) · 呼出先 53件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00470d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d10.md) [`00470d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d20.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.09% / 新版 75.09%

CFGの説明率　旧版 52.54% / 新版 52.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 29件, `call_target` 11件, `store_destination` 1件, `store_value` 2件, `unresolved_branch_alignment` 41件, `unresolved_call_alignment` 61件, `unresolved_store_alignment` 69件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ee59c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "008f0fd8",
      "incomplete_value": true,
      "site": "008f0fd8",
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
                "register:40a8:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008ee800",
      "incomplete_value": true,
      "site": "008ee800",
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
                "register:40a8:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 43,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008eebb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ee594",
      "DATA",
      [
        "storage",
        "003c8ce8",
        "fde_003c8ce8",
        "dword"
      ]
    ],
    [
      "unmatched:008ee598",
      "DATA",
      [
        "storage",
        "003c8cf0",
        null,
        "dword"
      ]
    ],
    [
      "unmatched:008ee59c",
      "WRITE",
      [
        "storage",
        "Stack[-0x2a8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008f0d6c",
      "DATA",
      [
        "storage",
        "003f3388",
        null,
        "byte[35]"
      ]
    ],
    [
      "008f0d70",
      "DATA",
      [
        "storage",
        "003f3390",
        "fde_003f3390",
        "dword"
      ]
    ],
    [
      "008f0d74",
      "WRITE",
      [
        "storage",
        "Stack[-0x2a8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ee59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md#insn-008ee59c) · [`008eebb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md#insn-008eebb0) · [`008eebb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md#insn-008eebb4)

~~~diff
- 008ee59c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 008ee59c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008ee59c bytes e80f00f9
- 008eebb0 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 008eebb0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 008eebb0 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 008eebb0 ["INT_LEFT", "tmp:2:8", ["tmp:2:8", "const:0:8"]]
- 008eebb0 bytes 0a692938
- 008eebb4 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:40:8"]]
- 008eebb4 ["COPY", "tmp:1:4", ["const:0:4"]]
- 008eebb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:4"]]
- 008eebb4 bytes 1f4300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30d84bb01aa29497c570aaf48206a03b"></a>

### [`008f0c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0c70.md) → [`008f3448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3448.md) FUN_008f3448

採用 · 移動量 `+0x27d8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008f79fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md) · 呼出先 5件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`006c1340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c1340.md) [`006c2344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c2/006c2344.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 1件 [`008fa1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa1d0.md) · 呼出先 5件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`006c3360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c3/006c3360.md) [`006c4364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c4/006c4364.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 14.29% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "008f3468",
      "incomplete_value": true,
      "site": "008f3468",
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
      "definition_site": "008f0c90",
      "incomplete_value": true,
      "site": "008f0c90",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008f347c",
      "incomplete_value": true,
      "site": "008f3484",
      "value": [
        "live",
        "register:4040:8"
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
      "definition_site": "008f3470",
      "incomplete_value": false,
      "site": "008f3484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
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


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008f3464",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:008f0c98",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "unmatched:008f0ca0",
      "PARAM",
      [
        "storage",
        "00c86c00",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "008f3464",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008f3470",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008f3478",
      "PARAM",
      [
        "storage",
        "00c8a5a0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f0c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0c70.md#insn-008f0c90) · [`008f0cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0c70.md#insn-008f0cac) · [`008f0d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0c70.md#insn-008f0d3c)
- 新版 [`008f3468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3448.md#insn-008f3468) · [`008f3484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3448.md#insn-008f3484) · [`008f3514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3448.md#insn-008f3514)

~~~diff
- 008f0c90 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 008f0c90 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 008f3468 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 008f3468 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 008f0c90 bytes 480100b4
+ 008f3468 bytes 480100b4
- 008f0cac ["INT_ADD", "register:40f0:8", ["const:8f0cac:8", "const:4:8"]]
- 008f0cac ["CALL", null, ["callee:00c5d260:8"]]
+ 008f3484 ["INT_ADD", "register:40f0:8", ["const:8f3484:8", "const:4:8"]]
+ 008f3484 ["CALL", null, ["callee:00c5d260:8"]]
- 008f0cac bytes 25a30d94
+ 008f3484 bytes 77a70d94
- 008f0d3c ["INT_ADD", "register:40f0:8", ["const:8f0d3c:8", "const:4:8"]]
- 008f0d3c ["CALL", null, ["callee:006c4364:8"]]
+ 008f3514 ["INT_ADD", "register:40f0:8", ["const:8f3514:8", "const:4:8"]]
+ 008f3514 ["CALL", null, ["callee:006c4364:8"]]
- 008f0d3c bytes 8245f797
+ 008f3514 bytes 9443f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f91f086fffb4797cc6797d5f19f1ae4"></a>

### [`008f0d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md) → [`008f3534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3534.md) FUN_008f3534

採用 · 移動量 `+0x27d8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008f7aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7aa8.md) · 呼出先 41件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0046f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f174.md)
- 新版 呼出元 1件 [`008fa27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa27c.md) · 呼出先 41件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0047132c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047132c.md) [`004713a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/004713a4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.97% / 新版 84.97%

CFGの説明率　旧版 51.84% / 新版 52.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件, `call_target` 9件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 13件, `unresolved_call_alignment` 11件, `unresolved_store_alignment` 19件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f0d60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f0d60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f0d64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008f0d60",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008f0d64",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008f0d68",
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
      "008f3538",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008f353c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008f3540",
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

- 旧版 [`008f0d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md#insn-008f0d60) · [`008f0d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md#insn-008f0d64) · [`008f0d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0d5c.md#insn-008f0d68)

~~~diff
- 008f0d60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008f0d60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008f0d60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 008f0d60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008f0d60 bytes fd7b0da9
- 008f0d64 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 008f0d64 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 008f0d64 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 008f0d64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008f0d64 bytes fc6f0ea9
- 008f0d68 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008f0d68 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008f0d68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 008f0d68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008f0d68 bytes fa670fa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d33b19d18a8df14782ec33015d08e6"></a>

### [`008f36e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md) → [`008f5eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f5/008f5eb8.md) FUN_008f5eb8

採用 · 移動量 `+0x27d8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008ec884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ec884.md) · 呼出先 12件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`00666720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666720.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008f9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md)
- 新版 呼出元 1件 [`008ef060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef060.md) · 呼出先 12件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`0066876c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/0066876c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.33% / 新版 64.33%

CFGの説明率　旧版 29.23% / 新版 30.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f36e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f36e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f36e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008f36e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008f36e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008f36ec",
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
      "008f5ebc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008f5ec0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008f5ec4",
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

- 旧版 [`008f36e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md#insn-008f36e4) · [`008f36e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md#insn-008f36e8) · [`008f36ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md#insn-008f36ec)

~~~diff
- 008f36e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008f36e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008f36e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 008f36e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008f36e4 bytes fd7b07a9
- 008f36e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:80:8"]]
- 008f36e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 008f36e8 bytes f54300f9
- 008f36ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008f36ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008f36ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 008f36ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008f36ec bytes f44f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7fb33494ba92f8055f59376c260d31e"></a>

### [`008f39fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f39fc.md) → [`008f61d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f6/008f61d4.md) FUN_008f61d4

採用 · 移動量 `+0x27d8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008f6718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6718.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`00664c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664c30.md) [`0066607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/0066607c.md) [`006660b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/006660b8.md)
- 新版 呼出元 1件 [`008f8ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f8/008f8ef0.md) · 呼出先 14件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00666c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666c0c.md) [`00666c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666c7c.md) [`006680c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/006680c8.md) [`00668104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668104.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 61.05% / 新版 61.05%

CFGの説明率　旧版 18.47% / 新版 18.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `call_target` 4件, `unresolved_branch_alignment` 27件, `unresolved_call_alignment` 12件, `unresolved_store_alignment` 25件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f3edc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f3ee4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008f3eec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008f6214",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0066607c"
      ]
    ],
    [
      "008f6220",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00664c30"
      ]
    ],
    [
      "unmatched:008f3a60",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006660b8"
      ]
    ]
  ],
  "added": [
    [
      "008f6214",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "006680c8"
      ]
    ],
    [
      "008f6220",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00666c7c"
      ]
    ],
    [
      "008f6238",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00668104"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f3edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f39fc.md#insn-008f3edc) · [`008f3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f39fc.md#insn-008f3ee4) · [`008f3eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f39fc.md#insn-008f3eec)

~~~diff
- 008f3edc ["COPY", "tmp:0:4", ["const:0:4"]]
- 008f3edc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 008f3edc ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:20:8"]]
- 008f3edc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 008f3edc bytes 1f800039
- 008f3ee4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:1c:8"]]
- 008f3ee4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 008f3ee4 bytes 081c00b9
- 008f3eec ["COPY", "tmp:0:8", ["const:0:8"]]
- 008f3eec ["COPY", "tmp:1:8", ["const:0:8"]]
- 008f3eec ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 008f3eec ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 008f3eec bytes 1f7c00a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d881875935bc2546f4726f720f9d5095"></a>

### [`008f79fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md) → [`008fa1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa1d0.md) FUN_008fa1d0

採用 · 移動量 `+0x27d4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008f7acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7acc.md) · 呼出先 7件 [`0066d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d4dc.md) [`006c45d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c45d0.md) [`006d1c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d1/006d1c5c.md) [`008ee520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ee/008ee520.md) [`008f0c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f0/008f0c70.md)
- 新版 呼出元 1件 [`008fa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa2a0.md) · 呼出先 7件 [`0066f528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066f528.md) [`006c65f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c6/006c65f0.md) [`006d3d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d3/006d3d40.md) [`008f0cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f0/008f0cf8.md) [`008f3448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f3/008f3448.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 81.40% / 新版 81.40%

CFGの説明率　旧版 9.09% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "008fa1e8",
      "incomplete_value": true,
      "site": "008fa1e8",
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
      "definition_site": "008f7a14",
      "incomplete_value": true,
      "site": "008f7a14",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008fa1f0",
      "incomplete_value": false,
      "site": "008fa204",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008fa1f8",
      "incomplete_value": false,
      "site": "008fa204",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008f7a24",
      "incomplete_value": true,
      "site": "008f7a30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:c00:8"
          ]
        ]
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
      "008fa1e4",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:008f7a1c",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "unmatched:008f7a24",
      "PARAM",
      [
        "storage",
        "00c86c00",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "008fa1e4",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008fa1f0",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008fa1f8",
      "PARAM",
      [
        "storage",
        "00c8a5a0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md#insn-008f7a14) · [`008f7a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md#insn-008f7a30) · [`008f7a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f79fc.md#insn-008f7a4c)
- 新版 [`008fa1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa1d0.md#insn-008fa1e8) · [`008fa204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa1d0.md#insn-008fa204)

~~~diff
- 008f7a14 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 008f7a14 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 008fa1e8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 008fa1e8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 008f7a14 bytes 480100b4
+ 008fa1e8 bytes 480100b4
- 008f7a30 ["INT_ADD", "register:40f0:8", ["const:8f7a30:8", "const:4:8"]]
- 008f7a30 ["CALL", null, ["callee:00c5d260:8"]]
+ 008fa204 ["INT_ADD", "register:40f0:8", ["const:8fa204:8", "const:4:8"]]
+ 008fa204 ["CALL", null, ["callee:00c5d260:8"]]
- 008f7a30 bytes c4870d94
+ 008fa204 bytes 178c0d94
- 008f7a4c ["INT_ADD", "register:40f0:8", ["const:8f7a4c:8", "const:4:8"]]
- 008f7a4c ["CALL", null, ["ram:8f6718:8"]]
- 008f7a4c bytes 33fbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ca18bd732372c608f872a478fa0b659"></a>

### [`008f9d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d54.md) → [`008fc51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc51c.md) FUN_008fc51c

採用 · 移動量 `+0x27c8` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008ecee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ec/008ecee0.md) [`008ed1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ed/008ed1dc.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`008ef6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef6bc.md) [`008ef9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ef/008ef9b8.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008fc528",
      "incomplete_value": false,
      "site": "008fc52c",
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
      "definition_site": "008f9d60",
      "incomplete_value": false,
      "site": "008f9d64",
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
      "008fc528",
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
      "008fc528",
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

- 旧版 [`008f9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d54.md#insn-008f9d64) · [`008f9d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d54.md#insn-008f9d5c) · [`008f9d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d54.md#insn-008f9d60)
- 新版 [`008fc52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc51c.md#insn-008fc52c) · [`008fc524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc51c.md#insn-008fc524) · [`008fc528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc51c.md#insn-008fc528)

~~~diff
- 008f9d64 ["INT_ADD", "register:40f0:8", ["const:8f9d64:8", "const:4:8"]]
- 008f9d64 ["CALL", null, ["callee:0043dd18:8"]]
+ 008fc52c ["INT_ADD", "register:40f0:8", ["const:8fc52c:8", "const:4:8"]]
+ 008fc52c ["CALL", null, ["callee:0043dd18:8"]]
- 008f9d64 bytes 6107ed97
+ 008fc52c bytes fb05ed97
- 008f9d5c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008fc524 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008f9d5c bytes e0cdffd0
+ 008fc524 bytes e0cdff90
- 008f9d60 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008f9d60 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008f9d60 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008f9d60 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008fc528 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008fc528 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008fc528 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008fc528 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008f9d60 bytes 001c3f91
+ 008fc528 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-508c761c11d59aca2250d759d07d84d9"></a>

### [`008f9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d6c.md) → [`008fc534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc534.md) FUN_008fc534

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008fc558",
      "incomplete_value": false,
      "site": "008fc558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008f9d90",
      "incomplete_value": false,
      "site": "008f9d90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:c28:8"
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
      "008fc558",
      "DATA",
      [
        "storage",
        "00c86c28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008fc558",
      "DATA",
      [
        "storage",
        "00c8a5c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f9d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d6c.md#insn-008f9d80) · [`008f9d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d6c.md#insn-008f9d88) · [`008f9d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9d6c.md#insn-008f9d8c)
- 新版 [`008fc548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc534.md#insn-008fc548) · [`008fc550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc534.md#insn-008fc550) · [`008fc554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc534.md#insn-008fc554)

~~~diff
- 008f9d80 ["INT_ADD", "register:40f0:8", ["const:8f9d80:8", "const:4:8"]]
- 008f9d80 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008fc548 ["INT_ADD", "register:40f0:8", ["const:8fc548:8", "const:4:8"]]
+ 008fc548 ["CALL", null, ["callee:00c5cae0:8"]]
- 008f9d80 bytes 107d0d94
+ 008fc548 bytes 66810d94
- 008f9d88 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008fc550 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008f9d88 bytes 681c00b0
+ 008fc550 bytes 681c00d0
- 008f9d8c ["COPY", "tmp:0:8", ["const:c28:8"]]
- 008f9d8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008f9d8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008f9d8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008fc554 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 008fc554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008fc554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008fc554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008f9d8c bytes 08a13091
+ 008fc554 bytes 08211791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd5770700135031be4e3b5a633342e48"></a>

### [`008f9da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9da0.md) → [`008fc568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc568.md) FUN_008fc568

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008fc574",
      "incomplete_value": false,
      "site": "008fc574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008f9dac",
      "incomplete_value": false,
      "site": "008f9dac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:c28:8"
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
      "008fc574",
      "DATA",
      [
        "storage",
        "00c86c28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008fc574",
      "DATA",
      [
        "storage",
        "00c8a5c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f9da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9da0.md#insn-008f9da4) · [`008f9da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9da0.md#insn-008f9da8)
- 新版 [`008fc56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc568.md#insn-008fc56c) · [`008fc570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc568.md#insn-008fc570)

~~~diff
- 008f9da4 ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008fc56c ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 008f9da4 bytes 691c00b0
+ 008fc56c bytes 691c00d0
- 008f9da8 ["COPY", "tmp:0:8", ["const:c28:8"]]
- 008f9da8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008f9da8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008f9da8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008fc570 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 008fc570 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008fc570 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008fc570 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008f9da8 bytes 29a13091
+ 008fc570 bytes 29211791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e07155b4cacc8dad953e85ad4c158efb"></a>

### [`008f9dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9dbc.md) → [`008fc584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc584.md) FUN_008fc584

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008fc5a8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008f9de0",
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
      "008fc5a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008fc5a8",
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

- 旧版 [`008f9de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9dbc.md#insn-008f9de0) · [`008f9dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9dbc.md#insn-008f9dec)
- 新版 [`008fc5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc584.md#insn-008fc5a8) · [`008fc5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc584.md#insn-008fc5b4)

~~~diff
- 008f9de0 ["INT_ADD", "register:40f0:8", ["const:8f9de0:8", "const:4:8"]]
- 008f9de0 ["CALL", null, ["ram:47b064:8"]]
+ 008fc5a8 ["INT_ADD", "register:40f0:8", ["const:8fc5a8:8", "const:4:8"]]
+ 008fc5a8 ["CALL", null, ["ram:47d294:8"]]
- 008f9de0 bytes a104ee97
+ 008fc5a8 bytes 3b03ee97
- 008f9dec ["INT_ADD", "register:40f0:8", ["const:8f9dec:8", "const:4:8"]]
- 008f9dec ["CALL", null, ["callee:0047f374:8"]]
+ 008fc5b4 ["INT_ADD", "register:40f0:8", ["const:8fc5b4:8", "const:4:8"]]
+ 008fc5b4 ["CALL", null, ["callee:0047f374:8"]]
- 008f9dec bytes d60cee97
+ 008fc5b4 bytes 700bee97
~~~


<a id="compare-7ef1fcb46aadaa3aeac98352012c0708"></a>

### [`008f9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md) → [`008fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md) FUN_008fc5f4

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`008f36e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f3/008f36e0.md) [`008f9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`008f5eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f5/008f5eb8.md) [`008fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.50% / 新版 98.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008fc750",
      "incomplete_value": false,
      "site": "008fc758",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008f9f88",
      "incomplete_value": false,
      "site": "008f9f90",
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
            "const:fce:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008fc774",
      "incomplete_value": false,
      "site": "008fc780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c1000:8"
          ],
          [
            "leaf",
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008f9fac",
      "incomplete_value": false,
      "site": "008f9fb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c0000:8"
          ],
          [
            "leaf",
            "const:f73:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008fc8a8",
      "incomplete_value": false,
      "site": "008fc8b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fa0e0",
      "incomplete_value": false,
      "site": "008fa0e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:dd7:8"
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
      "008fc750",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "008fc774",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "008fc8a8",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008fc750",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "008fc774",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "008fc8a8",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008f9f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md#insn-008f9f90) · [`008f9fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md#insn-008f9fb8) · [`008fa0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md#insn-008fa0e8)
- 新版 [`008fc758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md#insn-008fc758) · [`008fc780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md#insn-008fc780) · [`008fc8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md#insn-008fc8b0)

~~~diff
- 008f9f90 ["INT_ADD", "register:40f0:8", ["const:8f9f90:8", "const:4:8"]]
- 008f9f90 ["CALL", null, ["callee:00444434:8"]]
+ 008fc758 ["INT_ADD", "register:40f0:8", ["const:8fc758:8", "const:4:8"]]
+ 008fc758 ["CALL", null, ["callee:00444434:8"]]
- 008f9f90 bytes 9d20ed97
+ 008fc758 bytes 371fed97
- 008f9fb8 ["INT_ADD", "register:40f0:8", ["const:8f9fb8:8", "const:4:8"]]
- 008f9fb8 ["CALL", null, ["callee:00444d94:8"]]
+ 008fc780 ["INT_ADD", "register:40f0:8", ["const:8fc780:8", "const:4:8"]]
+ 008fc780 ["CALL", null, ["callee:00444d94:8"]]
- 008f9fb8 bytes eb22ed97
+ 008fc780 bytes 8521ed97
- 008fa0e8 ["INT_ADD", "register:40f0:8", ["const:8fa0e8:8", "const:4:8"]]
- 008fa0e8 ["CALL", null, ["callee:00444434:8"]]
+ 008fc8b0 ["INT_ADD", "register:40f0:8", ["const:8fc8b0:8", "const:4:8"]]
+ 008fc8b0 ["CALL", null, ["callee:00444434:8"]]
- 008fa0e8 bytes 4720ed97
+ 008fc8b0 bytes e11eed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-344c30837eea965163a6b233ee027b6d"></a>

### [`008fa644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008fa644.md) → [`008fce0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fce0c.md) FUN_008fce0c

採用 · 移動量 `+0x27c8` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008f9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f9/008f9e2c.md) [`008fa644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008fa644.md) · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`008fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fc5f4.md) [`008fce0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fce0c.md) · 呼出先 23件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 92.35% / 新版 92.35%

CFGの説明率　旧版 74.69% / 新版 73.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fac04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fac08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008fd3cc"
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
      "008fcf64",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "008fcf84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:008fa948"
      ]
    ],
    [
      "unmatched:008fa7c0",
      "READ",
      [
        "storage",
        "Stack[-0xb8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008fcf64",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "008fcf84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fd110"
      ]
    ],
    [
      "008fcf88",
      "READ",
      [
        "storage",
        "Stack[-0xb8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fa7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008fa644.md#insn-008fa7a4) · [`008fa860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008fa644.md#insn-008fa860) · [`008fa87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008fa644.md#insn-008fa87c)
- 新版 [`008fcf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fce0c.md#insn-008fcf6c) · [`008fd028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fce0c.md#insn-008fd028) · [`008fd044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fc/008fce0c.md#insn-008fd044)

~~~diff
- 008fa7a4 ["INT_ADD", "register:40f0:8", ["const:8fa7a4:8", "const:4:8"]]
- 008fa7a4 ["CALL", null, ["callee:00444434:8"]]
+ 008fcf6c ["INT_ADD", "register:40f0:8", ["const:8fcf6c:8", "const:4:8"]]
+ 008fcf6c ["CALL", null, ["callee:00444434:8"]]
- 008fa7a4 bytes 981eed97
+ 008fcf6c bytes 321ded97
- 008fa860 ["INT_ADD", "register:40f0:8", ["const:8fa860:8", "const:4:8"]]
- 008fa860 ["CALL", null, ["callee:00444434:8"]]
+ 008fd028 ["INT_ADD", "register:40f0:8", ["const:8fd028:8", "const:4:8"]]
+ 008fd028 ["CALL", null, ["callee:00444434:8"]]
- 008fa860 bytes 691eed97
+ 008fd028 bytes 031ded97
- 008fa87c ["INT_ADD", "register:40f0:8", ["const:8fa87c:8", "const:4:8"]]
- 008fa87c ["CALL", null, ["callee:00444d94:8"]]
+ 008fd044 ["INT_ADD", "register:40f0:8", ["const:8fd044:8", "const:4:8"]]
+ 008fd044 ["CALL", null, ["callee:00444d94:8"]]
- 008fa87c bytes ba20ed97
+ 008fd044 bytes 541fed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b49d49db3e5e4226c58493a7234f21c0"></a>

### [`008fb104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb104.md) → [`008fd8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd8cc.md) FUN_008fd8cc

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008fd8e0",
      "incomplete_value": false,
      "site": "008fd8e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fb118",
      "incomplete_value": false,
      "site": "008fb11c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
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
      "008fd8e4",
      "DATA",
      [
        "storage",
        "00c86ca8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008fd8e4",
      "DATA",
      [
        "storage",
        "00c8a648",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fb110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb104.md#insn-008fb110) · [`008fb114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb104.md#insn-008fb114) · [`008fb118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb104.md#insn-008fb118)
- 新版 [`008fd8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd8cc.md#insn-008fd8d8) · [`008fd8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd8cc.md#insn-008fd8dc) · [`008fd8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd8cc.md#insn-008fd8e0)

~~~diff
- 008fb110 ["INT_ADD", "register:40f0:8", ["const:8fb110:8", "const:4:8"]]
- 008fb110 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008fd8d8 ["INT_ADD", "register:40f0:8", ["const:8fd8d8:8", "const:4:8"]]
+ 008fd8d8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008fb110 bytes 2c780d94
+ 008fd8d8 bytes 827c0d94
- 008fb114 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008fd8dc ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008fb114 bytes 481c00f0
+ 008fd8dc bytes 681c00b0
- 008fb118 ["COPY", "tmp:0:8", ["const:ca8:8"]]
- 008fb118 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008fb118 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008fb118 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008fd8e0 ["COPY", "tmp:0:8", ["const:648:8"]]
+ 008fd8e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008fd8e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008fd8e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008fb118 bytes 08a13291
+ 008fd8e0 bytes 08211991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df910ac76681ad600650561acb50d91d"></a>

### [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) → [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) FUN_008fd938

採用 · 移動量 `+0x27c8` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008f6654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6654.md) [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) [`008fb5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md) · 呼出先 4件 [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) [`008fb474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md) [`008fb5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md) [`008fb8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb8ac.md)
- 新版 呼出元 3件 [`008f8e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008f8/008f8e2c.md) [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) [`008fddac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fddac.md) · 呼出先 4件 [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) [`008fdc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fdc3c.md) [`008fddac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fddac.md) [`008fe074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe074.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.67% / 新版 90.67%

CFGの説明率　旧版 52.17% / 新版 52.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb340"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb34c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb378"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fb378",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fdba0"
      ]
    ],
    [
      "unmatched:008fb388",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fdba0"
      ]
    ],
    [
      "unmatched:008fb3d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fd958"
      ]
    ]
  ],
  "added": [
    [
      "008fdb40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fdba0"
      ]
    ],
    [
      "008fdb50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fdba0"
      ]
    ],
    [
      "008fdb9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008fd958"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fb2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md#insn-008fb2f0) · [`008fb330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md#insn-008fb330) · [`008fb340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md#insn-008fb340)
- 新版 [`008fdab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md#insn-008fdab8) · [`008fdaf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md#insn-008fdaf8)

~~~diff
- 008fb2f0 ["INT_ADD", "register:40f0:8", ["const:8fb2f0:8", "const:4:8"]]
- 008fb2f0 ["CALL", null, ["callee:008fddac:8"]]
+ 008fdab8 ["INT_ADD", "register:40f0:8", ["const:8fdab8:8", "const:4:8"]]
+ 008fdab8 ["CALL", null, ["callee:008fddac:8"]]
- 008fb2f0 bytes bd000094
+ 008fdab8 bytes bd000094
- 008fb330 ["INT_ADD", "register:40f0:8", ["const:8fb330:8", "const:4:8"]]
- 008fb330 ["CALL", null, ["callee:008fdc3c:8"]]
+ 008fdaf8 ["INT_ADD", "register:40f0:8", ["const:8fdaf8:8", "const:4:8"]]
+ 008fdaf8 ["CALL", null, ["callee:008fdc3c:8"]]
- 008fb330 bytes 51000094
+ 008fdaf8 bytes 51000094
- 008fb340 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 008fb340 ["COPY", "tmp:1:8", ["const:0:8"]]
- 008fb340 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 008fb340 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 008fb340 bytes e913999a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6b4bd2a989a281340e60384d9e60d1e"></a>

### [`008fb474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md) → [`008fdc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fdc3c.md) FUN_008fdc3c

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) [`008fb5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md) [`008fb8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb8ac.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008faf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fa/008faf7c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) [`008fddac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fddac.md) [`008fe074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe074.md) · 呼出先 3件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008fd744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 51.09% / 新版 51.09%

CFGの説明率　旧版 10.00% / 新版 9.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb494"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb498"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb498"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fb494",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fb498",
      "WRITE",
      [
        "storage",
        "Stack[-0x5c]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fb49c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "008fdc5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "008fdc60",
      "WRITE",
      [
        "storage",
        "Stack[-0x5c]",
        null,
        null
      ]
    ],
    [
      "008fdc64",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fb494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md#insn-008fb494) · [`008fb498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md#insn-008fb498) · [`008fb49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md#insn-008fb49c)

~~~diff
- 008fb494 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008fb494 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008fb494 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008fb494 bytes a8831ff8
- 008fb498 ["COPY", "tmp:0:4", ["register:4008:4"]]
- 008fb498 ["COPY", "tmp:1:4", ["register:4000:4"]]
- 008fb498 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:4:8"]]
- 008fb498 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:4"]]
- 008fb498 bytes e1830029
- 008fb49c ["INT_ADD", "register:40f0:8", ["const:8fb49c:8", "const:4:8"]]
- 008fb49c ["CALL", null, ["callee:00854db4:8"]]
- 008fb49c bytes 6e5cfd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9270281a5d7de1859809a83eeec2ab8"></a>

### [`008fb5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md) → [`008fddac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fddac.md) FUN_008fddac

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) · 呼出先 2件 [`008fb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb170.md) [`008fb474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb474.md)
- 新版 呼出元 1件 [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) · 呼出先 2件 [`008fd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fd938.md) [`008fdc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fd/008fdc3c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.51% / 新版 95.51%

CFGの説明率　旧版 62.50% / 新版 65.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb5f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb5f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fb5f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fb5f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fb5f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fb5fc",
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
      "008fddbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008fddc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008fddc4",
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

- 旧版 [`008fb5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md#insn-008fb5f4) · [`008fb5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md#insn-008fb5f8) · [`008fb5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fb5e4.md#insn-008fb5fc)

~~~diff
- 008fb5f4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 008fb5f4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 008fb5f4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 008fb5f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008fb5f4 bytes f85f03a9
- 008fb5f8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 008fb5f8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 008fb5f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 008fb5f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008fb5f8 bytes f65704a9
- 008fb5fc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008fb5fc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008fb5fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 008fb5fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008fb5fc bytes f44f05a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-575cccbdaf93cb520c3d902c48f52eac"></a>

### [`008fbef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fbef8.md) → [`008fe6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe6c0.md) FUN_008fe6c0

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 12件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.19% / 新版 74.19%

CFGの説明率　旧版 44.44% / 新版 48.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fbefc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fbefc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fbf00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fbefc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fbf00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fbf04",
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
      "008fe6c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008fe6c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008fe6cc",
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

- 旧版 [`008fbefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fbef8.md#insn-008fbefc) · [`008fbf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fbef8.md#insn-008fbf00) · [`008fbf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fb/008fbef8.md#insn-008fbf04)

~~~diff
- 008fbefc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008fbefc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008fbefc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 008fbefc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008fbefc bytes fd7b07a9
- 008fbf00 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:80:8"]]
- 008fbf00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 008fbf00 bytes f54300f9
- 008fbf04 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008fbf04 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008fbf04 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 008fbf04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008fbf04 bytes f44f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68b477af0594b15fbac88765b6fefbe3"></a>

### [`008fc128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc128.md) → [`008fe8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe8f0.md) FUN_008fe8f0

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008fe904",
      "incomplete_value": false,
      "site": "008fe908",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc13c",
      "incomplete_value": false,
      "site": "008fc140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:d98:8"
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
      "008fe908",
      "DATA",
      [
        "storage",
        "00c86d98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008fe908",
      "DATA",
      [
        "storage",
        "00c8a738",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fc134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc128.md#insn-008fc134) · [`008fc138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc128.md#insn-008fc138) · [`008fc13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc128.md#insn-008fc13c)
- 新版 [`008fe8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe8f0.md#insn-008fe8fc) · [`008fe900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe8f0.md#insn-008fe900) · [`008fe904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe8f0.md#insn-008fe904)

~~~diff
- 008fc134 ["INT_ADD", "register:40f0:8", ["const:8fc134:8", "const:4:8"]]
- 008fc134 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008fe8fc ["INT_ADD", "register:40f0:8", ["const:8fe8fc:8", "const:4:8"]]
+ 008fe8fc ["CALL", null, ["callee:00c5cae0:8"]]
- 008fc134 bytes 23740d94
+ 008fe8fc bytes 79780d94
- 008fc138 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008fe900 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008fc138 bytes 481c00d0
+ 008fe900 bytes 681c0090
- 008fc13c ["COPY", "tmp:0:8", ["const:d98:8"]]
- 008fc13c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008fc13c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008fc13c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008fe904 ["COPY", "tmp:0:8", ["const:738:8"]]
+ 008fe904 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe904 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe904 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008fc13c bytes 08613691
+ 008fe904 bytes 08e11c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7b81a025915f42e94a068ebbc7ce4db"></a>

### [`008fc14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc14c.md) → [`008fe914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe914.md) FUN_008fe914

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008fe918",
      "incomplete_value": false,
      "site": "008fe91c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc150",
      "incomplete_value": false,
      "site": "008fc154",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:d98:8"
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
      "008fe91c",
      "DATA",
      [
        "storage",
        "00c86d98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008fe91c",
      "DATA",
      [
        "storage",
        "00c8a738",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fc14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc14c.md#insn-008fc14c) · [`008fc150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc14c.md#insn-008fc150)
- 新版 [`008fe914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe914.md#insn-008fe914) · [`008fe918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe914.md#insn-008fe918)

~~~diff
- 008fc14c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008fe914 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008fc14c bytes 481c00d0
+ 008fe914 bytes 681c0090
- 008fc150 ["COPY", "tmp:0:8", ["const:d98:8"]]
- 008fc150 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008fc150 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008fc150 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008fe918 ["COPY", "tmp:0:8", ["const:738:8"]]
+ 008fe918 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe918 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe918 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008fc150 bytes 08613691
+ 008fe918 bytes 08e11c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f3d4bcda9265cd92e1d74f55dfa0d81"></a>

### [`008fc164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc164.md) → [`008fe92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe92c.md) FUN_008fe92c

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "008fe97c",
      "incomplete_value": true,
      "site": "008fe97c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc1b4",
      "incomplete_value": true,
      "site": "008fc1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008fe950",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008fc188",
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
      "008fe950",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008fe950",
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

- 旧版 [`008fc188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc164.md#insn-008fc188) · [`008fc194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc164.md#insn-008fc194) · [`008fc198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc164.md#insn-008fc198)
- 新版 [`008fe950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe92c.md#insn-008fe950) · [`008fe95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe92c.md#insn-008fe95c) · [`008fe960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe92c.md#insn-008fe960)

~~~diff
- 008fc188 ["INT_ADD", "register:40f0:8", ["const:8fc188:8", "const:4:8"]]
- 008fc188 ["CALL", null, ["ram:47b064:8"]]
+ 008fe950 ["INT_ADD", "register:40f0:8", ["const:8fe950:8", "const:4:8"]]
+ 008fe950 ["CALL", null, ["ram:47d294:8"]]
- 008fc188 bytes b7fbed97
+ 008fe950 bytes 51faed97
- 008fc194 ["INT_ADD", "register:40f0:8", ["const:8fc194:8", "const:4:8"]]
- 008fc194 ["CALL", null, ["callee:0047f374:8"]]
+ 008fe95c ["INT_ADD", "register:40f0:8", ["const:8fe95c:8", "const:4:8"]]
+ 008fe95c ["CALL", null, ["callee:0047f374:8"]]
- 008fc194 bytes ec03ee97
+ 008fe95c bytes 8602ee97
- 008fc198 ["INT_ADD", "register:40f0:8", ["const:8fc198:8", "const:4:8"]]
- 008fc198 ["CALL", null, ["callee:00854db4:8"]]
+ 008fe960 ["INT_ADD", "register:40f0:8", ["const:8fe960:8", "const:4:8"]]
+ 008fe960 ["CALL", null, ["callee:00854db4:8"]]
- 008fc198 bytes 2f59fd97
+ 008fe960 bytes 1559fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ec9d104e024b3fc936279d8d8d739a2"></a>

### [`008fc1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc1f0.md) → [`008fe9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe9b8.md) FUN_008fe9b8

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008f7acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7acc.md) · 呼出先 12件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`007585e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007585e4.md) [`00863fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00863/00863fbc.md) [`008658a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/008658a4.md)
- 新版 呼出元 1件 [`008fa2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fa/008fa2a0.md) · 呼出先 12件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`0075a6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075a/0075a6d0.md) [`008667ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00866/008667ac.md) [`00868094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868094.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.69% / 新版 82.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 36件, `store_destination` 7件, `store_value` 27件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008fe9f0",
      "incomplete_value": false,
      "site": "008fe9fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc228",
      "incomplete_value": false,
      "site": "008fc234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008fea38",
      "incomplete_value": true,
      "site": "008fea38",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:15e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc270",
      "incomplete_value": true,
      "site": "008fc270",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:37e:8"
              ]
            ]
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
      "definition_site": "008fea50",
      "incomplete_value": true,
      "site": "008fea50",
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
                "const:bc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fc288",
      "incomplete_value": true,
      "site": "008fc288",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:f06:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008fe9fc",
      "DATA",
      [
        "storage",
        "00c86e28",
        null,
        "pointer"
      ]
    ],
    [
      "008fea08",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "008fea28",
      "READ",
      [
        "storage",
        "002b637e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008fe9fc",
      "DATA",
      [
        "storage",
        "00c8a7c8",
        null,
        "pointer"
      ]
    ],
    [
      "008fea08",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008fea28",
      "READ",
      [
        "storage",
        "002b715e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fc220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc1f0.md#insn-008fc220) · [`008fc224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc1f0.md#insn-008fc224) · [`008fc228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fc1f0.md#insn-008fc228)
- 新版 [`008fe9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe9b8.md#insn-008fe9e8) · [`008fe9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe9b8.md#insn-008fe9ec) · [`008fe9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008fe/008fe9b8.md#insn-008fe9f0)

~~~diff
- 008fc220 ["INT_ADD", "register:40f0:8", ["const:8fc220:8", "const:4:8"]]
- 008fc220 ["CALL", null, ["callee:0075a6d0:8"]]
+ 008fe9e8 ["INT_ADD", "register:40f0:8", ["const:8fe9e8:8", "const:4:8"]]
+ 008fe9e8 ["CALL", null, ["callee:0075a6d0:8"]]
- 008fc220 bytes f170f997
+ 008fe9e8 bytes 3a6ff997
- 008fc224 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008fe9ec ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 008fc224 bytes 481c00d0
+ 008fe9ec bytes 681c0090
- 008fc228 ["COPY", "tmp:0:8", ["const:e28:8"]]
- 008fc228 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008fc228 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008fc228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008fe9f0 ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 008fe9f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe9f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008fe9f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008fc228 bytes 08a13891
+ 008fe9f0 bytes 08211f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d5877acd81cd18b094f2d5340fb0fd5"></a>

### [`008fced4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fced4.md) → [`008ff69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff69c.md) FUN_008ff69c

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008ff6b4",
      "incomplete_value": false,
      "site": "008ff6b8",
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
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fceec",
      "incomplete_value": false,
      "site": "008fcef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c79000:8"
          ],
          [
            "leaf",
            "const:660:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008ff6f0",
      "incomplete_value": false,
      "site": "008ff6f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c79000:8"
          ],
          [
            "leaf",
            "const:460:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fcf28",
      "incomplete_value": false,
      "site": "008fcf2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:b40:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008ff6b8",
      "DATA",
      [
        "storage",
        "00c79660",
        null,
        "pointer"
      ]
    ],
    [
      "008ff6f4",
      "DATA",
      [
        "storage",
        "00c75b40",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008ff6b8",
      "DATA",
      [
        "storage",
        "00c7cf80",
        null,
        "pointer"
      ]
    ],
    [
      "008ff6f4",
      "DATA",
      [
        "storage",
        "00c79460",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fcee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fced4.md#insn-008fcee8) · [`008fceec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fced4.md#insn-008fceec) · [`008fcf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fced4.md#insn-008fcf00)
- 新版 [`008ff6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff69c.md#insn-008ff6b0) · [`008ff6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff69c.md#insn-008ff6b4) · [`008ff6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff69c.md#insn-008ff6c8)

~~~diff
- 008fcee8 ["COPY", "register:4040:8", ["const:c79000:8"]]
+ 008ff6b0 ["COPY", "register:4040:8", ["const:c7c000:8"]]
- 008fcee8 bytes e81b00b0
+ 008ff6b0 bytes e81b00b0
- 008fceec ["COPY", "tmp:0:8", ["const:660:8"]]
- 008fceec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008fceec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008fceec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ff6b4 ["COPY", "tmp:0:8", ["const:f80:8"]]
+ 008ff6b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ff6b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ff6b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008fceec bytes 08811991
+ 008ff6b4 bytes 08013e91
- 008fcf00 ["INT_ADD", "register:40f0:8", ["const:8fcf00:8", "const:4:8"]]
- 008fcf00 ["CALL", null, ["callee:00c58950:8"]]
+ 008ff6c8 ["INT_ADD", "register:40f0:8", ["const:8ff6c8:8", "const:4:8"]]
+ 008ff6c8 ["CALL", null, ["callee:00c58950:8"]]
- 008fcf00 bytes 48600d94
+ 008ff6c8 bytes a2640d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b660d6f256ac961ec6b74923e1e58591"></a>

### [`008fcf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fcf74.md) → [`008ff73c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff73c.md) _INIT_175

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ff778",
      "incomplete_value": true,
      "site": "008ff794",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fcfb0",
      "incomplete_value": true,
      "site": "008fcfcc",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ff79c",
      "incomplete_value": true,
      "site": "008ff7b8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fcfd4",
      "incomplete_value": true,
      "site": "008fcff0",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ff7bc",
      "incomplete_value": true,
      "site": "008ff7d8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fcff4",
      "incomplete_value": true,
      "site": "008fd010",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008ff778",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "008ff79c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "008ff7bc",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008ff778",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008ff79c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "008ff7bc",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fd0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fcf74.md#insn-008fd0d4) · [`008fd1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fcf74.md#insn-008fd1a8) · [`008fcf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fc/008fcf74.md#insn-008fcf9c)
- 新版 [`008ff89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff73c.md#insn-008ff89c) · [`008ff970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff73c.md#insn-008ff970) · [`008ff764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ff73c.md#insn-008ff764)

~~~diff
- 008fd0d4 ["INT_ADD", "register:40f0:8", ["const:8fd0d4:8", "const:4:8"]]
- 008fd0d4 ["CALL", null, ["callee:0043dd98:8"]]
+ 008ff89c ["INT_ADD", "register:40f0:8", ["const:8ff89c:8", "const:4:8"]]
+ 008ff89c ["CALL", null, ["callee:0043dd98:8"]]
- 008fd0d4 bytes a5faec97
+ 008ff89c bytes 3ff9ec97
- 008fd1a8 ["INT_ADD", "register:40f0:8", ["const:8fd1a8:8", "const:4:8"]]
- 008fd1a8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 008ff970 ["INT_ADD", "register:40f0:8", ["const:8ff970:8", "const:4:8"]]
+ 008ff970 ["CALL", null, ["callee:00c5ca80:8"]]
- 008fd1a8 bytes ee6f0d94
+ 008ff970 bytes 44740d94
- 008fcf9c ["COPY", "register:4098:8", ["const:1124000:8"]]
+ 008ff764 ["COPY", "register:4098:8", ["const:1153000:8"]]
- 008fcf9c bytes 53410090
+ 008ff764 bytes b3420090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0de6da2cdf88f511b52b9dabdf4dff07"></a>

### [`008fd304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd304.md) → [`008ffacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffacc.md) _INIT_176

採用 · 移動量 `+0x27c8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ffb08",
      "incomplete_value": true,
      "site": "008ffb24",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd340",
      "incomplete_value": true,
      "site": "008fd35c",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ffb2c",
      "incomplete_value": true,
      "site": "008ffb48",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd364",
      "incomplete_value": true,
      "site": "008fd380",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008ffb4c",
      "incomplete_value": true,
      "site": "008ffb68",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd384",
      "incomplete_value": true,
      "site": "008fd3a0",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008ffb08",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "008ffb2c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "008ffb4c",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008ffb08",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008ffb2c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "008ffb4c",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd304.md#insn-008fd464) · [`008fd538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd304.md#insn-008fd538) · [`008fd32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd304.md#insn-008fd32c)
- 新版 [`008ffc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffacc.md#insn-008ffc2c) · [`008ffd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffacc.md#insn-008ffd00) · [`008ffaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ff/008ffacc.md#insn-008ffaf4)

~~~diff
- 008fd464 ["INT_ADD", "register:40f0:8", ["const:8fd464:8", "const:4:8"]]
- 008fd464 ["CALL", null, ["callee:0043dd98:8"]]
+ 008ffc2c ["INT_ADD", "register:40f0:8", ["const:8ffc2c:8", "const:4:8"]]
+ 008ffc2c ["CALL", null, ["callee:0043dd98:8"]]
- 008fd464 bytes c1f9ec97
+ 008ffc2c bytes 5bf8ec97
- 008fd538 ["INT_ADD", "register:40f0:8", ["const:8fd538:8", "const:4:8"]]
- 008fd538 ["CALL", null, ["callee:00c5ca80:8"]]
+ 008ffd00 ["INT_ADD", "register:40f0:8", ["const:8ffd00:8", "const:4:8"]]
+ 008ffd00 ["CALL", null, ["callee:00c5ca80:8"]]
- 008fd538 bytes 0a6f0d94
+ 008ffd00 bytes 60730d94
- 008fd32c ["COPY", "register:4098:8", ["const:1124000:8"]]
+ 008ffaf4 ["COPY", "register:4098:8", ["const:1153000:8"]]
- 008fd32c bytes 334100f0
+ 008ffaf4 bytes b3420090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d24fb62e7645114cdf18e8ed52519382"></a>

### [`008fd958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md) → [`00900120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md) FUN_00900120

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008ffd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ffd4c.md) · 呼出先 16件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`00902514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902514.md) · 呼出先 16件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 81.85% / 新版 81.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 8件, `call_argument_candidate` 5件, `store_condition` 3件, `store_destination` 6件, `store_value` 6件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009001b0",
      "incomplete_value": true,
      "site": "009001c0",
      "value": [
        "LOAD",
        "16",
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
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:54e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd9e8",
      "incomplete_value": true,
      "site": "008fd9f8",
      "value": [
        "LOAD",
        "16",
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
                "const:8a3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009001b4",
      "incomplete_value": true,
      "site": "009001c4",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd9ec",
      "incomplete_value": true,
      "site": "008fd9fc",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009001b8",
      "incomplete_value": true,
      "site": "009001c8",
      "value": [
        "LOAD",
        "16",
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
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fd9f0",
      "incomplete_value": true,
      "site": "008fda00",
      "value": [
        "LOAD",
        "16",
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
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:330:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009001b0",
      "READ",
      [
        "storage",
        "002c18a3",
        null,
        "string"
      ]
    ],
    [
      "009001b4",
      "READ",
      [
        "storage",
        "002c18b3",
        null,
        "string"
      ]
    ],
    [
      "009001b8",
      "READ",
      [
        "storage",
        "002c2330",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009001b0",
      "READ",
      [
        "storage",
        "002c254e",
        null,
        "string"
      ]
    ],
    [
      "009001b4",
      "READ",
      [
        "storage",
        "002c255e",
        null,
        "string"
      ]
    ],
    [
      "009001b8",
      "READ",
      [
        "storage",
        "002c2fe0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fdbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md#insn-008fdbac) · [`008fdbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md#insn-008fdbb8) · [`008fdbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md#insn-008fdbc4)
- 新版 [`00900374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md#insn-00900374) · [`00900380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md#insn-00900380) · [`0090038c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md#insn-0090038c)

~~~diff
- 008fdbac ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:1d28:8"]]
- 008fdbac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00900374 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:1d30:8"]]
+ 00900374 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008fdbac bytes c8960ef9
+ 00900374 bytes c89a0ef9
- 008fdbb8 ["INT_ADD", "register:40f0:8", ["const:8fdbb8:8", "const:4:8"]]
- 008fdbb8 ["CALL", null, ["callee:0043e144:8"]]
+ 00900380 ["INT_ADD", "register:40f0:8", ["const:900380:8", "const:4:8"]]
+ 00900380 ["CALL", null, ["callee:0043e144:8"]]
- 008fdbb8 bytes d7f8ec97
+ 00900380 bytes 71f7ec97
- 008fdbc4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:1d38:8"]]
- 008fdbc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0090038c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:1d40:8"]]
+ 0090038c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008fdbc4 bytes c89e0ef9
+ 0090038c bytes c8a20ef9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8acf56d3ed19ac75e9f9d29da80a937"></a>

### [`008fdf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fdf08.md) → [`009006d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/009006d0.md) FUN_009006d0

採用 · 移動量 `+0x27c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008fd958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md) · 呼出先 12件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`00900120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md) · 呼出先 12件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 96.04% / 新版 96.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0090073c",
      "incomplete_value": false,
      "site": "00900740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008fdf74",
      "incomplete_value": false,
      "site": "008fdf78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe0e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe0e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00900740",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:008fe0d4",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:008fe0d8",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00900740",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "0090089c",
      "READ",
      [
        "storage",
        "00c9fc00",
        null,
        "pointer"
      ]
    ],
    [
      "009008a0",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fe0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fdf08.md#insn-008fe0e4) · [`008fe0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fdf08.md#insn-008fe0e8) · [`008fe0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fdf08.md#insn-008fe0f4)

~~~diff
- 008fe0e4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 008fe0e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008fe0e4 bytes e80f00f9
- 008fe0e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:60:8"]]
- 008fe0e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 008fe0e8 bytes e93300f9
- 008fe0f4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008fe0f4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 008fe0f4 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 008fe0f4 ["INT_LEFT", "tmp:2:8", ["tmp:2:8", "const:0:8"]]
- 008fe0f4 bytes 696a28f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fab5d2007007a3e1726d8c87cfffd04c"></a>

### [`008fe3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe3bc.md) → [`00900b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900b84.md) FUN_00900b84

採用 · 移動量 `+0x27c8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b4d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`0086dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086dcc0.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008fe3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe3bc.md#insn-008fe3d4)
- 新版 [`00900b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900b84.md#insn-00900b9c)

~~~diff
- 008fe3d4 ["INT_ADD", "register:40f0:8", ["const:8fe3d4:8", "const:4:8"]]
- 008fe3d4 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00900b9c ["INT_ADD", "register:40f0:8", ["const:900b9c:8", "const:4:8"]]
+ 00900b9c ["CALL", null, ["callee:005c3dc8:8"]]
- 008fe3d4 bytes f20df397
+ 00900b9c bytes 8b0cf397
~~~


<a id="compare-d932b47d1a66237dedfef2c1cf8cf942"></a>

### [`008fe548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe548.md) → [`00900d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900d10.md) FUN_00900d10

採用 · 移動量 `+0x27c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008fd958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fd/008fd958.md) [`008fe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md) · 呼出先 9件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005da984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005da/005da984.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md) [`0071f114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f114.md)
- 新版 呼出元 2件 [`00900120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900120.md) [`00901030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00901/00901030.md) · 呼出先 9件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`005dcbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005dc/005dcbb0.md) [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md) [`007212bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/007212bc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.93% / 新版 89.93%

CFGの説明率　旧版 29.27% / 新版 29.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe594"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00900d5c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe5dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fe594",
      "WRITE",
      [
        "storage",
        "Stack[-0xb8]",
        null,
        null
      ]
    ],
    [
      "unmatched:008fe5dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00900ed0"
      ]
    ],
    [
      "00900db8",
      "READ",
      [
        "storage",
        "0029f628",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00900d5c",
      "WRITE",
      [
        "storage",
        "Stack[-0xb8]",
        null,
        null
      ]
    ],
    [
      "00900da4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00900ed0"
      ]
    ],
    [
      "00900db8",
      "READ",
      [
        "storage",
        "002a02a8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fe594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe548.md#insn-008fe594) · [`008fe5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe548.md#insn-008fe5a4) · [`008fe5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe548.md#insn-008fe5dc)
- 新版 [`00900d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00900/00900d10.md#insn-00900d6c)

~~~diff
- 008fe594 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 008fe594 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffa8:8"]]
- 008fe594 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008fe594 bytes b8831af8
- 008fe5a4 ["INT_ADD", "register:40f0:8", ["const:8fe5a4:8", "const:4:8"]]
- 008fe5a4 ["CALL", null, ["callee:00693c50:8"]]
+ 00900d6c ["INT_ADD", "register:40f0:8", ["const:900d6c:8", "const:4:8"]]
+ 00900d6c ["CALL", null, ["callee:00693c50:8"]]
- 008fe5a4 bytes 9d4df697
+ 00900d6c bytes b94bf697
- 008fe5dc ["CBRANCH", null, ["local:b22:8", "register:101:1"]]
- 008fe5dc bytes 60090054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-213d54915fdfff534dda5f641a53c45f"></a>

### [`008fe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md) → [`00901030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00901/00901030.md) FUN_00901030

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00900098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900098.md) · 呼出先 43件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046eae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eae8.md) [`0046eaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eaf8.md)
- 新版 呼出元 1件 [`00902864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902864.md) · 呼出先 43件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`00470d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d18.md) [`00470d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d28.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 63.68% / 新版 63.68%

CFGの説明率　旧版 42.62% / 新版 42.45%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 23件, `call_target` 2件, `store_condition` 3件, `store_value` 3件, `unresolved_branch_alignment` 29件, `unresolved_call_alignment` 79件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe894"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe9d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008fe9fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008fe894",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00901078",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:008feab0"
      ]
    ],
    [
      "unmatched:008fe8b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00901e18"
      ]
    ]
  ],
  "added": [
    [
      "0090105c",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00901078",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00901278"
      ]
    ],
    [
      "00901080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00901e18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008fe894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md#insn-008fe894) · [`008fe8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md#insn-008fe8b8) · [`008fe940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md#insn-008fe940)

~~~diff
- 008fe894 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008fe894 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 008fe894 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008fe894 bytes a8831ef8
- 008fe8b8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 008fe8b8 ["CBRANCH", null, ["local:b160:8", "tmp:0:1"]]
- 008fe8b8 bytes c16c0054
- 008fe940 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008fe940 ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 008fe940 ["CBRANCH", null, ["local:b84:8", "tmp:1:1"]]
- 008fe940 bytes 69260054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eacd6ef9c9cb6d5edf930d0a90dae347"></a>

### [`008ff8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff8ec.md) → [`009020b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/009020b4.md) FUN_009020b4

採用 · 移動量 `+0x27c8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008fe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md) · 呼出先 2件 [`008add48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008add48.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00901030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00901/00901030.md) · 呼出先 2件 [`008b0528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b0/008b0528.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ff8f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ff8f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ff8f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ff8f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ff8f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ff904",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009020b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "009020bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "009020cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ff8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff8ec.md#insn-008ff8f0) · [`008ff8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff8ec.md#insn-008ff8f4) · [`008ff904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ff8ec.md#insn-008ff904)

~~~diff
- 008ff8f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008ff8f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008ff8f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 008ff8f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008ff8f0 bytes fd7b03a9
- 008ff8f4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 008ff8f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 008ff8f4 bytes f32300f9
- 008ff904 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008ff904 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008ff904 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008ff904 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86c5705943c37fe6aa8b8bf1abe8c5f3"></a>

### [`0090062c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090062c.md) → [`00902df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902df8.md) FUN_00902df8

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00902e14"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00900638",
      "incomplete_value": true,
      "site": "0090064c",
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
                "const:48:8"
              ]
            ]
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
      "unmatched:00900648",
      "DATA",
      [
        "storage",
        "00c86ee0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00902e14",
      "DATA",
      [
        "storage",
        "00c8a880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090062c.md#insn-00900648) · [`0090064c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/0090062c.md#insn-0090064c)
- 新版 [`00902e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902df8.md#insn-00902e18) · [`00902e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902df8.md#insn-00902e14)

~~~diff
- 00900648 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00900648 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00900648 ["INT_ADD", "register:4000:8", ["register:4000:8", "const:40:8"]]
- 00900648 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00900648 bytes 080404f8
- 0090064c ["INT_ADD", "register:40f0:8", ["const:90064c:8", "const:4:8"]]
- 0090064c ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902e18 ["INT_ADD", "register:40f0:8", ["const:902e18:8", "const:4:8"]]
+ 00902e18 ["CALL", null, ["callee:005c3dc8:8"]]
- 0090064c bytes 5405f397
+ 00902e18 bytes ec03f397
+ 00902e14 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00902e14 ["COPY", "tmp:1:8", ["register:4000:8"]]
+ 00902e14 ["INT_ADD", "register:4000:8", ["register:4000:8", "const:40:8"]]
+ 00902e14 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 00902e14 bytes 080404f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfdc7dedd99e7e6e45a4e6ad138c9e02"></a>

### [`00900680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900680.md) → [`00902e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902e4c.md) FUN_00902e4c

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00902e68",
      "incomplete_value": false,
      "site": "00902e68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0090069c",
      "incomplete_value": false,
      "site": "0090069c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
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
      "00902e68",
      "DATA",
      [
        "storage",
        "00c86ee0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00902e68",
      "DATA",
      [
        "storage",
        "00c8a880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900680.md#insn-00900690) · [`00900694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900680.md#insn-00900694) · [`009006a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900680.md#insn-009006a0)
- 新版 [`00902e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902e4c.md#insn-00902e5c) · [`00902e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902e4c.md#insn-00902e60) · [`00902e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902e4c.md#insn-00902e6c)

~~~diff
- 00900690 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 00902e5c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00900690 bytes 281c00d0
+ 00902e5c bytes 481c0090
- 00900694 ["COPY", "tmp:0:8", ["const:ee0:8"]]
- 00900694 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00900694 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00900694 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00902e60 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00902e60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00902e60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00902e60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00900694 bytes 08813b91
+ 00902e60 bytes 08012291
- 009006a0 ["INT_ADD", "register:40f0:8", ["const:9006a0:8", "const:4:8"]]
- 009006a0 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902e6c ["INT_ADD", "register:40f0:8", ["const:902e6c:8", "const:4:8"]]
+ 00902e6c ["CALL", null, ["callee:005c3dc8:8"]]
- 009006a0 bytes 3f05f397
+ 00902e6c bytes d703f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f28fff453352e95978797e8e2b5283c6"></a>

### [`00900724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900724.md) → [`00902ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902ef0.md) FUN_00902ef0

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`009009e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009009e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`009031b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009031b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00902efc",
      "incomplete_value": false,
      "site": "00902efc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00900730",
      "incomplete_value": false,
      "site": "00900730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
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
      "00902efc",
      "DATA",
      [
        "storage",
        "00c86ee0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00902efc",
      "DATA",
      [
        "storage",
        "00c8a880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900724.md#insn-00900728) · [`0090072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900724.md#insn-0090072c)
- 新版 [`00902ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902ef0.md#insn-00902ef4) · [`00902ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902ef0.md#insn-00902ef8)

~~~diff
- 00900728 ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 00902ef4 ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 00900728 bytes 291c00d0
+ 00902ef4 bytes 491c0090
- 0090072c ["COPY", "tmp:0:8", ["const:ee0:8"]]
- 0090072c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0090072c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0090072c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00902ef8 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00902ef8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00902ef8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00902ef8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0090072c bytes 29813b91
+ 00902ef8 bytes 29012291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca7bc1e3998e80e1047fe66b88485eb8"></a>

### [`00900740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900740.md) → [`00902f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f0c.md) FUN_00902f0c

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00900758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900740.md#insn-00900758) · [`00900764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900740.md#insn-00900764) · [`0090076c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900740.md#insn-0090076c)
- 新版 [`00902f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f0c.md#insn-00902f24) · [`00902f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f0c.md#insn-00902f30) · [`00902f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902f0c.md#insn-00902f38)

~~~diff
- 00900758 ["INT_ADD", "register:40f0:8", ["const:900758:8", "const:4:8"]]
- 00900758 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902f24 ["INT_ADD", "register:40f0:8", ["const:902f24:8", "const:4:8"]]
+ 00902f24 ["CALL", null, ["callee:005c3dc8:8"]]
- 00900758 bytes 1105f397
+ 00902f24 bytes a903f397
- 00900764 ["INT_ADD", "register:40f0:8", ["const:900764:8", "const:4:8"]]
- 00900764 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00902f30 ["INT_ADD", "register:40f0:8", ["const:902f30:8", "const:4:8"]]
+ 00902f30 ["CALL", null, ["callee:005c3dc8:8"]]
- 00900764 bytes 0e05f397
+ 00902f30 bytes a603f397
- 0090076c ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 0090076c ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 0090076c ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 0090076c ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00902f38 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
+ 00902f38 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00902f38 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00902f38 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 0090076c bytes 88000037
+ 00902f38 bytes 88000037
~~~


<a id="compare-2a9fe950573e47bf4d3b13020c321260"></a>

### [`009009e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009009e4.md) → [`009031b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009031b0.md) FUN_009031b0

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`009006d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009006d0.md) [`00900724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900724.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)
- 新版 呼出元 2件 [`00902e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902e9c.md) [`00902ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902ef0.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900a6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900a70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00903238"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00900a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009009e4.md#insn-00900a6c) · [`00900a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009009e4.md#insn-00900a70) · [`00900a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/009009e4.md#insn-00900a80)
- 新版 [`0090324c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009031b0.md#insn-0090324c)

~~~diff
- 00900a6c ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 00900a6c ["INT_ADD", "register:40b8:8", ["register:40b8:8", "const:38:8"]]
- 00900a6c ["STORE", null, ["const:1b1:8", "register:40b8:8", "tmp:0:8"]]
- 00900a6c bytes f98e03f8
- 00900a70 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:10:8"]]
- 00900a70 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00900a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00900a70 bytes ff0a00f9
- 00900a80 ["INT_ADD", "register:40f0:8", ["const:900a80:8", "const:4:8"]]
- 00900a80 ["CALL", null, ["callee:00693c50:8"]]
+ 0090324c ["INT_ADD", "register:40f0:8", ["const:90324c:8", "const:4:8"]]
+ 0090324c ["CALL", null, ["callee:00693c50:8"]]
- 00900a80 bytes 6644f697
+ 0090324c bytes 8142f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e6d69fd3e7165edeab3ca5ec99f2fe3"></a>

### [`00900adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900adc.md) → [`009032a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032a8.md) FUN_009032a8

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009032cc",
      "incomplete_value": false,
      "site": "009032cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00900b00",
      "incomplete_value": false,
      "site": "00900b00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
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
      "009032cc",
      "DATA",
      [
        "storage",
        "00c86f60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009032cc",
      "DATA",
      [
        "storage",
        "00c8a900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900adc.md#insn-00900af0) · [`00900af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900adc.md#insn-00900af8) · [`00900afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900adc.md#insn-00900afc)
- 新版 [`009032bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032a8.md#insn-009032bc) · [`009032c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032a8.md#insn-009032c4) · [`009032c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032a8.md#insn-009032c8)

~~~diff
- 00900af0 ["INT_ADD", "register:40f0:8", ["const:900af0:8", "const:4:8"]]
- 00900af0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009032bc ["INT_ADD", "register:40f0:8", ["const:9032bc:8", "const:4:8"]]
+ 009032bc ["CALL", null, ["callee:00c5cae0:8"]]
- 00900af0 bytes b4610d94
+ 009032bc bytes 09660d94
- 00900af8 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 009032c4 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00900af8 bytes 281c00d0
+ 009032c4 bytes 281c00f0
- 00900afc ["COPY", "tmp:0:8", ["const:f60:8"]]
- 00900afc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00900afc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00900afc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009032c8 ["COPY", "tmp:0:8", ["const:900:8"]]
+ 009032c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009032c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009032c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00900afc bytes 08813d91
+ 009032c8 bytes 08012491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79cfa0212166f6d882d8aab528ff996d"></a>

### [`00900b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900b10.md) → [`009032dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032dc.md) FUN_009032dc

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009032e8",
      "incomplete_value": false,
      "site": "009032e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00900b1c",
      "incomplete_value": false,
      "site": "00900b1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:f60:8"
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
      "009032e8",
      "DATA",
      [
        "storage",
        "00c86f60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009032e8",
      "DATA",
      [
        "storage",
        "00c8a900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900b10.md#insn-00900b14) · [`00900b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900b10.md#insn-00900b18)
- 新版 [`009032e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032dc.md#insn-009032e0) · [`009032e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/009032dc.md#insn-009032e4)

~~~diff
- 00900b14 ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 009032e0 ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 00900b14 bytes 291c00d0
+ 009032e0 bytes 291c00f0
- 00900b18 ["COPY", "tmp:0:8", ["const:f60:8"]]
- 00900b18 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00900b18 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00900b18 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009032e4 ["COPY", "tmp:0:8", ["const:900:8"]]
+ 009032e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009032e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009032e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00900b18 bytes 29813d91
+ 009032e4 bytes 29012491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


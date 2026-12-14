# v16.0.4 → v16.1.0 · 最優先の変更候補 (55)

[一覧の目次](README.md)

<a id="compare-b3b3a0c903a129648c09c8843ea6a7dd"></a>

### [`009f5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md) → [`009f865c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f865c.md) FUN_009f865c

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009f529c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md) · 呼出先 2件 [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`009f8398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8398.md) · 呼出先 2件 [`009f8ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8ad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.00% / 新版 94.00%

CFGの説明率　旧版 50.00% / 新版 58.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5620"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "009f871c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009f8674",
      "incomplete_value": false,
      "site": "009f8680",
      "value": [
        "leaf",
        "const:40:8"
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
      "unmatched:009f5620",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f870c"
      ]
    ]
  ],
  "added": [
    [
      "009f871c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f870c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f5584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md#insn-009f5584) · [`009f5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md#insn-009f5620)
- 新版 [`009f8680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f865c.md#insn-009f8680) · [`009f871c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f865c.md#insn-009f871c)

~~~diff
- 009f5584 ["INT_ADD", "register:40f0:8", ["const:9f5584:8", "const:4:8"]]
- 009f5584 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009f8680 ["INT_ADD", "register:40f0:8", ["const:9f8680:8", "const:4:8"]]
+ 009f8680 ["CALL", null, ["callee:00c5cae0:8"]]
- 009f5584 bytes 0f8f0994
+ 009f8680 bytes 18910994
- 009f5620 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 009f5620 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 009f5620 bytes 81ffff54
+ 009f871c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 009f871c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 009f871c bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-651f59a18e03bef13d9c565b0d4ccb7b"></a>

### [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) → [`009f8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md) FUN_009f8744

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f5764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md) [`009f590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`009f54ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f54ac.md) [`009f62b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f62b0.md) [`009f8ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8ad0.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`009f8860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8860.md) [`009f8a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8a08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 97.18% / 新版 97.18%

CFGの説明率　旧版 69.23% / 新版 69.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f566c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "009f8768"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "009f56c4",
      "incomplete_value": true,
      "site": "009f56cc",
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
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f566c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009f8768",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f566c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f566c) · [`009f56cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f56cc) · [`009f575c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f575c)
- 新版 [`009f87c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md#insn-009f87c8)

~~~diff
- 009f566c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 009f566c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 009f566c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 009f566c bytes a8831ff8
- 009f56cc ["INT_ADD", "register:40f0:8", ["const:9f56cc:8", "const:4:8"]]
- 009f56cc ["CALL", null, ["callee:009f8a08:8"]]
+ 009f87c8 ["INT_ADD", "register:40f0:8", ["const:9f87c8:8", "const:4:8"]]
+ 009f87c8 ["CALL", null, ["callee:009f8a08:8"]]
- 009f56cc bytes 90000094
+ 009f87c8 bytes 90000094
- 009f575c ["COPY", "register:0:8", ["register:40f0:8"]]
- 009f575c ["RETURN", null, ["register:0:8"]]
- 009f575c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-759b2d42d19cd49032be0508d5f47025"></a>

### [`009f5764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md) → [`009f8860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8860.md) FUN_009f8860

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) · 呼出先 0件 
- 新版 呼出元 1件 [`009f8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 94.34% / 新版 94.34%

CFGの説明率　旧版 68.85% / 新版 65.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f57b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5840"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f584c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f57b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8974"
      ]
    ],
    [
      "unmatched:009f5840",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f894c"
      ]
    ],
    [
      "unmatched:009f584c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8928"
      ]
    ]
  ],
  "added": [
    [
      "009f88b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8974"
      ]
    ],
    [
      "009f893c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f894c"
      ]
    ],
    [
      "009f8948",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8928"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f57b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md#insn-009f57b8) · [`009f5840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md#insn-009f5840) · [`009f584c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md#insn-009f584c)

~~~diff
- 009f57b8 ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 009f57b8 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 009f57b8 bytes 0b0600b4
- 009f5840 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009f5840 ["CBRANCH", null, ["local:b24:8", "tmp:0:1"]]
- 009f5840 bytes 8a000054
- 009f584c ["INT_NOTEQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 009f584c ["CBRANCH", null, ["local:b21:8", "tmp:0:1"]]
- 009f584c bytes 0bffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d27b4450db3ff9aac165817fb73a04f"></a>

### [`009f590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md) → [`009f8a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8a08.md) FUN_009f8a08

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) · 呼出先 6件 [`009f414c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f414c.md) [`009f4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4a80.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009f8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md) · 呼出先 6件 [`009f7248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7248.md) [`009f7b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7b7c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f597c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "009f8a78"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "009f5924",
      "incomplete_value": false,
      "site": "009f5930",
      "value": [
        "leaf",
        "const:40:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`009f5930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f5930) · [`009f597c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f597c) · [`009f5980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f5980)
- 新版 [`009f8a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8a08.md#insn-009f8a2c) · [`009f8a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8a08.md#insn-009f8a7c)

~~~diff
- 009f5930 ["INT_ADD", "register:40f0:8", ["const:9f5930:8", "const:4:8"]]
- 009f5930 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009f8a2c ["INT_ADD", "register:40f0:8", ["const:9f8a2c:8", "const:4:8"]]
+ 009f8a2c ["CALL", null, ["callee:00c5cae0:8"]]
- 009f5930 bytes 248e0994
+ 009f8a2c bytes 2d900994
- 009f597c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:38:8"]]
- 009f597c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 009f597c bytes 951e00f9
- 009f5980 ["INT_ADD", "register:40f0:8", ["const:9f5980:8", "const:4:8"]]
- 009f5980 ["CALL", null, ["callee:00c5cc50:8"]]
+ 009f8a7c ["INT_ADD", "register:40f0:8", ["const:9f8a7c:8", "const:4:8"]]
+ 009f8a7c ["CALL", null, ["callee:00c5cc50:8"]]
- 009f5980 bytes 6c8e0994
+ 009f8a7c bytes 75900994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01fcd67534771de7f34a29bca098008b"></a>

### [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) → [`009f8ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8ad0.md) FUN_009f8ad0

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) [`009f5b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`009f5198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5198.md) [`009f62b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f62b0.md) [`009f865c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f865c.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`009f8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8744.md) [`009f8c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8c0c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.07% / 新版 85.07%

CFGの説明率　旧版 20.00% / 新版 10.53%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 8件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f59e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f59e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5a0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f59e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f5a0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f5a10",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "009f8c0c"
      ]
    ]
  ],
  "added": [
    [
      "009f8ae0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "009f8b08",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "009f8b0c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "009f8c0c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f59e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f59e4) · [`009f5a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f5a0c) · [`009f5a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f5a10)

~~~diff
- 009f59e4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 009f59e4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 009f59e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 009f59e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f59e4 bytes f65706a9
- 009f5a0c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 009f5a0c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 009f5a0c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 009f5a0c bytes a8831ff8
- 009f5a10 ["INT_ADD", "register:40f0:8", ["const:9f5a10:8", "const:4:8"]]
- 009f5a10 ["CALL", null, ["callee:009f8c0c:8"]]
- 009f5a10 bytes 40000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99a987b2ec629a96db7e09347c7a8763"></a>

### [`009f5b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md) → [`009f8c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8c0c.md) FUN_009f8c0c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) · 呼出先 0件 
- 新版 呼出元 1件 [`009f8ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8ad0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment

命令の説明率　旧版 82.08% / 新版 82.08%

CFGの説明率　旧版 25.40% / 新版 20.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 4件, `store_condition` 2件

アドレスに依存する影響 `unresolved_branch_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5b38"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5b58"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5b64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f5b38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8c78"
      ]
    ],
    [
      "unmatched:009f5b58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8d10"
      ]
    ],
    [
      "unmatched:009f5b64",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8d20"
      ]
    ]
  ],
  "added": [
    [
      "009f8c34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8c78"
      ]
    ],
    [
      "009f8c54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8d10"
      ]
    ],
    [
      "009f8c60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009f8d20"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f5b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md#insn-009f5b38) · [`009f5b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md#insn-009f5b58) · [`009f5b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md#insn-009f5b64)

~~~diff
- 009f5b38 ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
- 009f5b38 bytes 20020054
- 009f5b58 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009f5b58 ["CBRANCH", null, ["local:b28:8", "tmp:0:1"]]
- 009f5b58 bytes ea050054
- 009f5b64 ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 009f5b64 ["CBRANCH", null, ["local:b29:8", "tmp:0:1"]]
- 009f5b64 bytes 0b0600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6ec1bbe264b45e98bd93d712e627e48"></a>

### [`009f5cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md) → [`009f8db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8db4.md) FUN_009f8db4

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009f2568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f4fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009f5664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5664.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`009f80bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f80bc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 80.81% / 新版 80.81%

CFGの説明率　旧版 50.00% / 新版 36.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5cb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5cb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5cbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f5cb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f5cbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f5cc0",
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
      "009f8db4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "009f8db8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "009f8dbc",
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

- 旧版 [`009f5cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5cb8) · [`009f5cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5cbc) · [`009f5cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5cc0)

~~~diff
- 009f5cb8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 009f5cb8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 009f5cb8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 009f5cb8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 009f5cb8 bytes fd7bbba9
- 009f5cbc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 009f5cbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c8:8"]]
- 009f5cbc bytes f90b00f9
- 009f5cc0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 009f5cc0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 009f5cc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 009f5cc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f5cc0 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-650b060bad2f67376f331ca79270c010"></a>

### [`009f5e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e44.md) → [`009f8f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f40.md) FUN_009f8f40

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009f2924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2924.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`009f5a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5a20.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "009f8f4c",
      "incomplete_value": false,
      "site": "009f8f50",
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
      "definition_site": "009f5e50",
      "incomplete_value": false,
      "site": "009f5e54",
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
      "009f8f4c",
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
      "009f8f4c",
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

- 旧版 [`009f5e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e44.md#insn-009f5e54) · [`009f5e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e44.md#insn-009f5e4c) · [`009f5e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e44.md#insn-009f5e50)
- 新版 [`009f8f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f40.md#insn-009f8f50) · [`009f8f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f40.md#insn-009f8f48) · [`009f8f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f40.md#insn-009f8f4c)

~~~diff
- 009f5e54 ["INT_ADD", "register:40f0:8", ["const:9f5e54:8", "const:4:8"]]
- 009f5e54 ["CALL", null, ["callee:0043dd18:8"]]
+ 009f8f50 ["INT_ADD", "register:40f0:8", ["const:9f8f50:8", "const:4:8"]]
+ 009f8f50 ["CALL", null, ["callee:0043dd18:8"]]
- 009f5e54 bytes 2517e997
+ 009f8f50 bytes 7213e997
- 009f5e4c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 009f8f48 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 009f5e4c bytes 00c6ffd0
+ 009f8f48 bytes 00c6ff90
- 009f5e50 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 009f5e50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009f5e50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009f5e50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 009f8f4c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 009f8f4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 009f8f4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 009f8f4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009f5e50 bytes 001c3f91
+ 009f8f4c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b31aa4b0558857ce4b9cf8493df6960"></a>

### [`009f5e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md) → [`009f8f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f54.md) FUN_009f8f54

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009f2a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`009f5b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5b64.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "009f8f60",
      "incomplete_value": false,
      "site": "009f8f64",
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
      "definition_site": "009f5e64",
      "incomplete_value": false,
      "site": "009f5e68",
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
      "009f8f60",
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
      "009f8f60",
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

- 旧版 [`009f5e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md#insn-009f5e68) · [`009f5e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md#insn-009f5e60) · [`009f5e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md#insn-009f5e64)
- 新版 [`009f8f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f54.md#insn-009f8f64) · [`009f8f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f54.md#insn-009f8f5c) · [`009f8f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f54.md#insn-009f8f60)

~~~diff
- 009f5e68 ["INT_ADD", "register:40f0:8", ["const:9f5e68:8", "const:4:8"]]
- 009f5e68 ["CALL", null, ["callee:0043dd18:8"]]
+ 009f8f64 ["INT_ADD", "register:40f0:8", ["const:9f8f64:8", "const:4:8"]]
+ 009f8f64 ["CALL", null, ["callee:0043dd18:8"]]
- 009f5e68 bytes 2017e997
+ 009f8f64 bytes 6d13e997
- 009f5e60 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 009f8f5c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 009f5e60 bytes 00c6ffd0
+ 009f8f5c bytes 00c6ff90
- 009f5e64 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 009f5e64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009f5e64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009f5e64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 009f8f60 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 009f8f60 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 009f8f60 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 009f8f60 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009f5e64 bytes 001c3f91
+ 009f8f60 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-814bfc8fdf1aabf3495c1b8e37500273"></a>

### [`009f5e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e6c.md) → [`009f8f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f68.md) FUN_009f8f68

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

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
      "definition_site": "009f8f6c",
      "incomplete_value": false,
      "site": "009f8f70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:480:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f5e70",
      "incomplete_value": false,
      "site": "009f5e74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:760:8"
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
      "009f8f70",
      "DATA",
      [
        "storage",
        "00c8b760",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009f8f70",
      "DATA",
      [
        "storage",
        "00c8f480",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f5e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e6c.md#insn-009f5e6c) · [`009f5e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e6c.md#insn-009f5e70)
- 新版 [`009f8f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f68.md#insn-009f8f68) · [`009f8f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f68.md#insn-009f8f6c)

~~~diff
- 009f5e6c ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 009f8f68 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 009f5e6c bytes a81400d0
+ 009f8f68 bytes a81400f0
- 009f5e70 ["COPY", "tmp:0:8", ["const:760:8"]]
- 009f5e70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009f5e70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009f5e70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009f8f6c ["COPY", "tmp:0:8", ["const:480:8"]]
+ 009f8f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009f5e70 bytes 08811d91
+ 009f8f6c bytes 08011291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-368c8dc29e27f922db980e460e5e99a0"></a>

### [`009f5e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e7c.md) → [`009f8f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f78.md) FUN_009f8f78

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009f8f88",
      "incomplete_value": false,
      "site": "009f8f90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:480:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f5e8c",
      "incomplete_value": false,
      "site": "009f5e94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:760:8"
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
      "009f8f90",
      "DATA",
      [
        "storage",
        "00c8b760",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009f8f90",
      "DATA",
      [
        "storage",
        "00c8f480",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f5e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e7c.md#insn-009f5e88) · [`009f5e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e7c.md#insn-009f5e8c) · [`009f5e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e7c.md#insn-009f5e98)
- 新版 [`009f8f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f78.md#insn-009f8f84) · [`009f8f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f78.md#insn-009f8f88) · [`009f8f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8f78.md#insn-009f8f94)

~~~diff
- 009f5e88 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 009f8f84 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 009f5e88 bytes a81400d0
+ 009f8f84 bytes a81400f0
- 009f5e8c ["COPY", "tmp:0:8", ["const:760:8"]]
- 009f5e8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009f5e8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009f5e8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009f8f88 ["COPY", "tmp:0:8", ["const:480:8"]]
+ 009f8f88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8f88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8f88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009f5e8c bytes 08811d91
+ 009f8f88 bytes 08011291
- 009f5e98 ["INT_ADD", "register:40f0:8", ["const:9f5e98:8", "const:4:8"]]
- 009f5e98 ["CALL", null, ["callee:00c5caf0:8"]]
+ 009f8f94 ["INT_ADD", "register:40f0:8", ["const:9f8f94:8", "const:4:8"]]
+ 009f8f94 ["CALL", null, ["callee:00c5caf0:8"]]
- 009f5e98 bytes ce8c0994
+ 009f8f94 bytes d78e0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65a2003cc4a41f4c4591e14fff079a0f"></a>

### [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) → [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) FUN_009f8fb4

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009f5eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eac.md) · 呼出先 8件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md)
- 新版 呼出元 1件 [`009f8fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fa8.md) · 呼出先 8件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`009f6cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6cf8.md) [`009f6d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d48.md) [`009f6d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6d98.md) [`009f6ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6ddc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009f8fd0",
      "incomplete_value": false,
      "site": "009f8fd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:ea8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f5ed4",
      "incomplete_value": false,
      "site": "009f5ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:188:8"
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
      "009f8fd0",
      "DATA",
      [
        "storage",
        "00c8b188",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009f8fd0",
      "DATA",
      [
        "storage",
        "00c8eea8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f5ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md#insn-009f5ec8) · [`009f5ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md#insn-009f5ecc) · [`009f5ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md#insn-009f5ed8)
- 新版 [`009f8fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md#insn-009f8fc4) · [`009f8fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md#insn-009f8fc8) · [`009f8fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md#insn-009f8fd4)

~~~diff
- 009f5ec8 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 009f8fc4 ["COPY", "register:4040:8", ["const:c8e000:8"]]
- 009f5ec8 bytes a81400d0
+ 009f8fc4 bytes a81400d0
- 009f5ecc ["COPY", "tmp:0:8", ["const:188:8"]]
- 009f5ecc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009f5ecc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009f5ecc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009f8fc8 ["COPY", "tmp:0:8", ["const:ea8:8"]]
+ 009f8fc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8fc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009f8fc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009f5ecc bytes 08210691
+ 009f8fc8 bytes 08a13a91
- 009f5ed8 ["INT_ADD", "register:40f0:8", ["const:9f5ed8:8", "const:4:8"]]
- 009f5ed8 ["CALL", null, ["callee:009f7cf8:8"]]
+ 009f8fd4 ["INT_ADD", "register:40f0:8", ["const:9f8fd4:8", "const:4:8"]]
+ 009f8fd4 ["CALL", null, ["callee:009f7cf8:8"]]
- 009f5ed8 bytes 49fbff97
+ 009f8fd4 bytes 49fbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-074fe71afa681569db6db68041a1f1b0"></a>

### [`009f5f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5f74.md) → [`009f9070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f9070.md) _INIT_205

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 59.32% / 新版 59.32%

CFGの説明率　旧版 28.95% / 新版 35.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_store_alignment` 35件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5fa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5fcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f5ff0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f5fa4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f5fb0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:009f5fcc",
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
      "009f90a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "009f90ac",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "009f90c8",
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

- 旧版 [`009f5fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5f74.md#insn-009f5fa4) · [`009f5fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5f74.md#insn-009f5fcc) · [`009f5ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5f74.md#insn-009f5ff0)

~~~diff
- 009f5fa4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 009f5fa4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 009f5fa4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 009f5fa4 bytes a9831ff8
- 009f5fcc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 009f5fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 009f5fcc bytes e013813c
- 009f5ff0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 009f5ff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 009f5ff0 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26b1e273daa62285b7527ca0aec3b1f1"></a>

### [`009f630c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f630c.md) → [`009f9408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f9408.md) FUN_009f9408

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fc7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fc/009fc7b4.md) · 呼出先 14件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md) [`00666ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666ba8.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md)
- 新版 呼出元 1件 [`009ff8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff8cc.md) · 呼出先 14件 [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00666cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666cec.md) [`00668bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/00668bf4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.05% / 新版 70.05%

CFGの説明率　旧版 12.09% / 新版 21.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 14件, `unresolved_store_alignment` 19件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6310"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6310"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6314"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f6310",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f6314",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f6318",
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
      "009f940c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "009f9410",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "009f9414",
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

- 旧版 [`009f6310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f630c.md#insn-009f6310) · [`009f6314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f630c.md#insn-009f6314) · [`009f6318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f630c.md#insn-009f6318)

~~~diff
- 009f6310 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 009f6310 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 009f6310 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 009f6310 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f6310 bytes fd7b07a9
- 009f6314 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 009f6314 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 009f6314 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 009f6314 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f6314 bytes fa6708a9
- 009f6318 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 009f6318 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 009f6318 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 009f6318 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f6318 bytes f85f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae2362fcc516d6c85a5351748e9025a2"></a>

### [`009f6710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6710.md) → [`009f980c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f980c.md) FUN_009f980c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 79.07% / 新版 79.07%

CFGの説明率　旧版 46.67% / 新版 46.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6710"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6710"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6714"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f6710",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f6714",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "009f9830",
      "DATA",
      [
        "storage",
        "00c8b7e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009f980c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "009f9810",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "009f9830",
      "DATA",
      [
        "storage",
        "00c8f500",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f6710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6710.md#insn-009f6710) · [`009f6714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6710.md#insn-009f6714) · [`009f6778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6710.md#insn-009f6778)

~~~diff
- 009f6710 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 009f6710 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 009f6710 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 009f6710 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 009f6710 bytes fd7bbea9
- 009f6714 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 009f6714 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 009f6714 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 009f6714 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f6714 bytes f44f01a9
- 009f6778 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 009f6778 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 009f6778 bytes 680200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-012f3a431ed2e071a25373959b720306"></a>

### [`009f68bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f68bc.md) → [`009f99b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f99b8.md) FUN_009f99b8

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046a5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046a5c0.md) [`0046b288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b288.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 0件  · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c7f0.md) [`0046d4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d4b8.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 46.34% / 新版 44.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6c64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6c68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f6c68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009f99f8",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "009f9a04",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "009f9a0c",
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
      "009f99f8",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "009f9a04",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "009f9a0c",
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

- 旧版 [`009f691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f68bc.md#insn-009f691c) · [`009f6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f68bc.md#insn-009f6964) · [`009f69d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f68bc.md#insn-009f69d0)
- 新版 [`009f9a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f99b8.md#insn-009f9a18) · [`009f9a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f99b8.md#insn-009f9a60) · [`009f9acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f99b8.md#insn-009f9acc)

~~~diff
- 009f691c ["INT_ADD", "register:40f0:8", ["const:9f691c:8", "const:4:8"]]
- 009f691c ["CALL", null, ["callee:00c5d260:8"]]
+ 009f9a18 ["INT_ADD", "register:40f0:8", ["const:9f9a18:8", "const:4:8"]]
+ 009f9a18 ["CALL", null, ["callee:00c5d260:8"]]
- 009f691c bytes 098c0994
+ 009f9a18 bytes 128e0994
- 009f6964 ["INT_ADD", "register:40f0:8", ["const:9f6964:8", "const:4:8"]]
- 009f6964 ["CALL", null, ["callee:00a87140:8"]]
+ 009f9a60 ["INT_ADD", "register:40f0:8", ["const:9f9a60:8", "const:4:8"]]
+ 009f9a60 ["CALL", null, ["callee:00a87140:8"]]
- 009f6964 bytes 21350294
+ 009f9a60 bytes b8350294
- 009f69d0 ["INT_ADD", "register:40f0:8", ["const:9f69d0:8", "const:4:8"]]
- 009f69d0 ["CALL", null, ["callee:00a87bc8:8"]]
+ 009f9acc ["INT_ADD", "register:40f0:8", ["const:9f9acc:8", "const:4:8"]]
+ 009f9acc ["CALL", null, ["callee:00a87bc8:8"]]
- 009f69d0 bytes a8370294
+ 009f9acc bytes 3f380294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ade22a4e6e240c98c7d056a12a3e5e02"></a>

### [`009f6e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md) → [`009f9f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f9f18.md) FUN_009f9f18

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fc7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fc/009fc7b4.md) · 呼出先 20件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00666164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666164.md)
- 新版 呼出元 1件 [`009ff8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff8cc.md) · 呼出先 20件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md) [`006681b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/006681b0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 92.09% / 新版 92.09%

CFGの説明率　旧版 79.51% / 新版 80.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 1件, `store_value` 2件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009f9f70",
      "incomplete_value": false,
      "site": "009f9f7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:538:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f6e74",
      "incomplete_value": false,
      "site": "009f6e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:818:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009f9fb4",
      "incomplete_value": true,
      "site": "009f9fbc",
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
                "const:2c4000:8"
              ],
              [
                "leaf",
                "const:f40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f6eb8",
      "incomplete_value": true,
      "site": "009f6ec0",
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
                "const:2c4000:8"
              ],
              [
                "leaf",
                "const:298:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f70a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009f9f7c",
      "DATA",
      [
        "storage",
        "00c8b818",
        null,
        "undefined *"
      ]
    ],
    [
      "009f9fb4",
      "READ",
      [
        "storage",
        "002c4298",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:009f70a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009fa1d0"
      ]
    ]
  ],
  "added": [
    [
      "009f9f7c",
      "DATA",
      [
        "storage",
        "00c8f538",
        null,
        "undefined *"
      ]
    ],
    [
      "009f9fb4",
      "READ",
      [
        "storage",
        "002c4f40",
        null,
        "undefined8"
      ]
    ],
    [
      "009fa1a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009fa1d0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f6f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md#insn-009f6f4c) · [`009f70a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md#insn-009f70a4) · [`009f70a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md#insn-009f70a8)
- 新版 [`009fa048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f9f18.md#insn-009fa048)

~~~diff
- 009f6f4c ["INT_ADD", "register:40f0:8", ["const:9f6f4c:8", "const:4:8"]]
- 009f6f4c ["CALL", null, ["callee:0057e448:8"]]
+ 009fa048 ["INT_ADD", "register:40f0:8", ["const:9fa048:8", "const:4:8"]]
+ 009fa048 ["CALL", null, ["callee:0057e448:8"]]
- 009f6f4c bytes b314ee97
+ 009fa048 bytes 0011ee97
- 009f70a4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:60:8"]]
- 009f70a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 009f70a4 bytes 0019803d
- 009f70a8 ["INT_EQUAL", "tmp:0:1", ["register:40c0:8", "const:0:8"]]
- 009f70a8 ["CBRANCH", null, ["local:b32:8", "tmp:0:1"]]
- 009f70a8 bytes 780100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18634300e33f3466806fd69c27ae552e"></a>

### [`009f757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md) → [`009fa678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fa678.md) FUN_009fa678

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`006cb728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cb728.md) [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) [`009f6e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f6/009f6e1c.md) [`009f7f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7f7c.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00470d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md) [`00615fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615fa0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md)
- 新版 呼出元 7件 [`006cd80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cd/006cd80c.md) [`006cdf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cd/006cdf6c.md) [`006cf070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006cf/006cf070.md) [`009f9f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f9/009f9f18.md) [`009fb078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb078.md) · 呼出先 11件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00472f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md) [`00617fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00617/00617fec.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.66% / 新版 87.66%

CFGの説明率　旧版 86.55% / 新版 88.03%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 7件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f7580"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f7580"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f7584"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009f7580",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f7584",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:009f7588",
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
      "009fa67c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "009fa680",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "009fa684",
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

- 旧版 [`009f7580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md#insn-009f7580) · [`009f7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md#insn-009f7584) · [`009f7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md#insn-009f7588)

~~~diff
- 009f7580 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 009f7580 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 009f7580 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 009f7580 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f7580 bytes fd7b07a9
- 009f7584 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 009f7584 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 009f7584 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 009f7584 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f7584 bytes fc6f08a9
- 009f7588 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 009f7588 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 009f7588 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 009f7588 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009f7588 bytes fa6709a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5cb309ed6719d54d45c3ba5872157eb"></a>

### [`009f7c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7c4c.md) → [`009fad48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fad48.md) FUN_009fad48

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.70% / 新版 90.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009fad68",
      "incomplete_value": false,
      "site": "009fad6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:538:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f7c6c",
      "incomplete_value": false,
      "site": "009f7c70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:818:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009fada8",
      "incomplete_value": false,
      "site": "009fadb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f7cac",
      "incomplete_value": false,
      "site": "009f7cb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009fad6c",
      "DATA",
      [
        "storage",
        "00c8b818",
        null,
        "undefined *"
      ]
    ],
    [
      "009fadb0",
      "DATA",
      [
        "storage",
        "00c8b7b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009fad6c",
      "DATA",
      [
        "storage",
        "00c8f538",
        null,
        "undefined *"
      ]
    ],
    [
      "009fadb0",
      "DATA",
      [
        "storage",
        "00c8f4d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f7c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7c4c.md#insn-009f7c68) · [`009f7c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7c4c.md#insn-009f7c6c) · [`009f7c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7c4c.md#insn-009f7c80)
- 新版 [`009fad64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fad48.md#insn-009fad64) · [`009fad68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fad48.md#insn-009fad68) · [`009fad7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fad48.md#insn-009fad7c)

~~~diff
- 009f7c68 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 009fad64 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 009f7c68 bytes a8140090
+ 009fad64 bytes a81400b0
- 009f7c6c ["COPY", "tmp:0:8", ["const:818:8"]]
- 009f7c6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009f7c6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009f7c6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009fad68 ["COPY", "tmp:0:8", ["const:538:8"]]
+ 009fad68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009fad68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009fad68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009f7c6c bytes 08612091
+ 009fad68 bytes 08e11491
- 009f7c80 ["INT_ADD", "register:40f0:8", ["const:9f7c80:8", "const:4:8"]]
- 009f7c80 ["CALL", null, ["callee:00c58950:8"]]
+ 009fad7c ["INT_ADD", "register:40f0:8", ["const:9fad7c:8", "const:4:8"]]
+ 009fad7c ["CALL", null, ["callee:00c58950:8"]]
- 009f7c80 bytes e8740994
+ 009fad7c bytes f5760994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dda53216f528b4720d5b6d268d885fb0"></a>

### [`009f7cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7cf8.md) → [`009fadf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fadf4.md) FUN_009fadf4

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046ddcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046ddcc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0046fffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fffc.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.50% / 新版 79.50%

CFGの説明率　旧版 35.71% / 新版 39.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 3件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f7e64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f7eec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "009faf60"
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
      "unmatched:009f7dac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009faeb8"
      ]
    ],
    [
      "unmatched:009f7db0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "unmatched:009f7db4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0085c43c"
      ]
    ]
  ],
  "added": [
    [
      "009faea8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "009faeb8"
      ]
    ],
    [
      "009faeac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "009faeb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0085ebd8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009f7dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7cf8.md#insn-009f7dac) · [`009f7db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7cf8.md#insn-009f7db0) · [`009f7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7cf8.md#insn-009f7db4)

~~~diff
- 009f7dac ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 009f7dac ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 009f7dac ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 009f7dac ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 009f7dac bytes 88000037
- 009f7db0 ["INT_ADD", "register:40f0:8", ["const:9f7db0:8", "const:4:8"]]
- 009f7db0 ["CALL", null, ["callee:00854db4:8"]]
- 009f7db0 bytes 296af997
- 009f7db4 ["INT_ADD", "register:40f0:8", ["const:9f7db4:8", "const:4:8"]]
- 009f7db4 ["CALL", null, ["ram:85c43c:8"]]
- 009f7db4 bytes a291f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4211117a5af2efd00d733a57675c039"></a>

### [`009f7f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7f7c.md) → [`009fb078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb078.md) FUN_009fb078

採用 · 移動量 `+0x30fc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`004693d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004693d8.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md)
- 新版 呼出元 0件  · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046b608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b608.md) [`0046bbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046bbfc.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 96.11% / 新版 96.11%

CFGの説明率　旧版 95.35% / 新版 94.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 3件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009fb74c",
      "incomplete_value": true,
      "site": "009fb764",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f8650",
      "incomplete_value": true,
      "site": "009f8668",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 37,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009fb748",
      "incomplete_value": true,
      "site": "009fb768",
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
                "const:304000:8"
              ],
              [
                "leaf",
                "const:248:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009f864c",
      "incomplete_value": true,
      "site": "009f866c",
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
                "const:302000:8"
              ],
              [
                "leaf",
                "const:cf0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009fb748",
      "incomplete_value": true,
      "site": "009fb768",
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
      "definition_site": "009f864c",
      "incomplete_value": true,
      "site": "009f866c",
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
    "ordinal": 39,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009fb0b8",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "009fb0c4",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "009fb0cc",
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
      "009fb0b8",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "009fb0c4",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "009fb0cc",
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

- 旧版 [`009f7fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7f7c.md#insn-009f7fdc) · [`009f8028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7f7c.md#insn-009f8028) · [`009f8094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f7f7c.md#insn-009f8094)
- 新版 [`009fb0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb078.md#insn-009fb0d8) · [`009fb124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb078.md#insn-009fb124) · [`009fb190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb078.md#insn-009fb190)

~~~diff
- 009f7fdc ["INT_ADD", "register:40f0:8", ["const:9f7fdc:8", "const:4:8"]]
- 009f7fdc ["CALL", null, ["callee:00c5d260:8"]]
+ 009fb0d8 ["INT_ADD", "register:40f0:8", ["const:9fb0d8:8", "const:4:8"]]
+ 009fb0d8 ["CALL", null, ["callee:00c5d260:8"]]
- 009f7fdc bytes 59860994
+ 009fb0d8 bytes 62880994
- 009f8028 ["INT_ADD", "register:40f0:8", ["const:9f8028:8", "const:4:8"]]
- 009f8028 ["CALL", null, ["callee:00a87140:8"]]
+ 009fb124 ["INT_ADD", "register:40f0:8", ["const:9fb124:8", "const:4:8"]]
+ 009fb124 ["CALL", null, ["callee:00a87140:8"]]
- 009f8028 bytes 702f0294
+ 009fb124 bytes 07300294
- 009f8094 ["INT_ADD", "register:40f0:8", ["const:9f8094:8", "const:4:8"]]
- 009f8094 ["CALL", null, ["callee:00a87bc8:8"]]
+ 009fb190 ["INT_ADD", "register:40f0:8", ["const:9fb190:8", "const:4:8"]]
+ 009fb190 ["CALL", null, ["callee:00a87bc8:8"]]
- 009f8094 bytes f7310294
+ 009fb190 bytes 8e320294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94cb8b97a487d2894a32a362cd03de88"></a>

### [`009f87e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f8/009f87e0.md) → [`009fb8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fb/009fb8dc.md) FUN_009fb8dc

採用 · 移動量 `+0x30fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`009f9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f9/009f9148.md) [`009fb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb248.md) [`009fbf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fbf34.md) · 呼出先 14件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00666164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00666/00666164.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 3件 [`009fc244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fc/009fc244.md) [`009fe350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe350.md) [`009ff048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff048.md) · 呼出先 14件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`006681b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/006681b0.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.02% / 新版 79.02%

CFGの説明率　旧版 65.85% / 新版 64.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 14件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f8abc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f8ac0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009f8ac8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009fb910",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:009f8820",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "unmatched:009f8828",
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
      "009fb910",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "009fb91c",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "009fb924",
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

- 旧版 [`009f8880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f8/009f87e0.md#insn-009f8880) · [`009f8a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f8/009f87e0.md#insn-009f8a80) · [`009f8abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f8/009f87e0.md#insn-009f8abc)

~~~diff
- 009f8880 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 009f8880 bytes a0040054
- 009f8a80 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 009f8a80 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 009f8a80 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 009f8a80 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 009f8a80 bytes 88f80736
- 009f8abc ["COPY", "tmp:0:8", ["const:0:8"]]
- 009f8abc ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 009f8abc ["INT_ADD", "register:4040:8", ["register:4040:8", "const:8:8"]]
- 009f8abc ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 009f8abc bytes 1f8d00f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c34897bcee5d1f15c8edb2d45a0b68c"></a>

### [`009fa630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md) → [`009fd738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fd/009fd738.md) FUN_009fd738

採用 · 移動量 `+0x3108` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fbf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fbf34.md) · 呼出先 20件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0060e1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e1c0.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e099c.md)
- 新版 呼出元 1件 [`009ff048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff048.md) · 呼出先 20件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00610210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00610/00610210.md) [`00666cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00666/00666cec.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009e3a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3a98.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.40% / 新版 89.40%

CFGの説明率　旧版 75.79% / 新版 82.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fa644"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fa644"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fa648"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009fa644",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:009fa648",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:009fa658",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009fd74c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "009fd750",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "009fd760",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009fa644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md#insn-009fa644) · [`009fa648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md#insn-009fa648) · [`009fa658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md#insn-009fa658)

~~~diff
- 009fa644 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 009fa644 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 009fa644 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 009fa644 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009fa644 bytes f6570da9
- 009fa648 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 009fa648 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 009fa648 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 009fa648 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009fa648 bytes f44f0ea9
- 009fa658 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 009fa658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 009fa658 bytes e80b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4860fb40a06666e0014764901d166be"></a>

### [`009fab84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md) → [`009fdc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fd/009fdc8c.md) FUN_009fdc8c

採用 · 移動量 `+0x3108` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fbf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fbf34.md) · 呼出先 19件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0060e1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e1c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e099c.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md)
- 新版 呼出元 1件 [`009ff048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff048.md) · 呼出先 19件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00610210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00610/00610210.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009e3a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3a98.md) [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.23% / 新版 84.23%

CFGの説明率　旧版 28.45% / 新版 39.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 3件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fab98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fab98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fab9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009fab98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:009fab9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:009fabac",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009fdca0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "009fdca4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "009fdcb4",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009fab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md#insn-009fab98) · [`009fab9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md#insn-009fab9c) · [`009fabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md#insn-009fabac)

~~~diff
- 009fab98 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 009fab98 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 009fab98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 009fab98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009fab98 bytes f6570da9
- 009fab9c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 009fab9c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 009fab9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 009fab9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 009fab9c bytes f44f0ea9
- 009fabac ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 009fabac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 009fabac bytes e80b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-387cb020545bccb3e957f4b1faa679f7"></a>

### [`009fe0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe0f0.md) → [`00a01214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01214.md) FUN_00a01214

採用 · 移動量 `+0x3124` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 77.78% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a01238",
      "incomplete_value": false,
      "site": "00a01240",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009fe114",
      "incomplete_value": false,
      "site": "009fe11c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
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
      "00a01240",
      "DATA",
      [
        "storage",
        "00c8b7b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a01240",
      "DATA",
      [
        "storage",
        "00c8f4d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009fe104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe0f0.md#insn-009fe104) · [`009fe110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe0f0.md#insn-009fe110) · [`009fe114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe0f0.md#insn-009fe114)
- 新版 [`00a01228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01214.md#insn-00a01228) · [`00a01234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01214.md#insn-00a01234) · [`00a01238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01214.md#insn-00a01238)

~~~diff
- 009fe104 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 009fe104 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00a01228 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 00a01228 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 009fe104 bytes 730100b4
+ 00a01228 bytes 730100b4
- 009fe110 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 00a01234 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 009fe110 bytes 681400b0
+ 00a01234 bytes 681400d0
- 009fe114 ["COPY", "tmp:0:8", ["const:7b0:8"]]
- 009fe114 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009fe114 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009fe114 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a01238 ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 00a01238 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a01238 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a01238 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009fe114 bytes 08c11e91
+ 00a01238 bytes 08411391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6acf95a09fe9318989ef74f9e16500f"></a>

### [`009fe160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md) → [`00a01284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md) FUN_00a01284

採用 · 移動量 `+0x3124` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`009f757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009fe27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe27c.md) [`009fe424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`009fa678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fa/009fa678.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00a013a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a013a0.md) [`00a01548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01548.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 83.33% / 新版 86.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fe188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe188) · [`009fe1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe1a4) · [`009fe1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe1bc)
- 新版 [`00a012ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md#insn-00a012ac) · [`00a012c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md#insn-00a012c8) · [`00a012e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md#insn-00a012e0)

~~~diff
- 009fe188 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
+ 00a012ac ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
- 009fe188 bytes 40060054
+ 00a012ac bytes 40060054
- 009fe1a4 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
+ 00a012c8 ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
- 009fe1a4 bytes 60050054
+ 00a012c8 bytes 60050054
- 009fe1bc ["INT_ADD", "register:40f0:8", ["const:9fe1bc:8", "const:4:8"]]
- 009fe1bc ["CALL", null, ["callee:00a013a0:8"]]
+ 00a012e0 ["INT_ADD", "register:40f0:8", ["const:a012e0:8", "const:4:8"]]
+ 00a012e0 ["CALL", null, ["callee:00a013a0:8"]]
- 009fe1bc bytes 30000094
+ 00a012e0 bytes 30000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-186bcb2a20c99532dabe5545c77be775"></a>

### [`009fe27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe27c.md) → [`00a013a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a013a0.md) FUN_00a013a0

採用 · 移動量 `+0x3124` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fe160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00a01284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment

命令の説明率　旧版 99.06% / 新版 99.06%

CFGの説明率　旧版 71.88% / 新版 77.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 2件, `store_condition` 2件

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009fe2c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a013e8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00a0148c",
      "incomplete_value": true,
      "site": "00a01494",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": null,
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
      "unmatched:009fe2c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a014a4"
      ]
    ]
  ],
  "added": [
    [
      "00a013e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a014a4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009fe2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe27c.md#insn-009fe2c4) · [`009fe2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe27c.md#insn-009fe2a4)
- 新版 [`00a013e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a013a0.md#insn-00a013e8) · [`00a013c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a013a0.md#insn-00a013c8)

~~~diff
- 009fe2c4 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009fe2c4 ["CBRANCH", null, ["local:b30:8", "tmp:0:1"]]
- 009fe2c4 bytes ea050054
+ 00a013e8 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
+ 00a013e8 ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
+ 00a013e8 bytes ea050054
- 009fe2a4 ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
+ 00a013c8 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 009fe2a4 bytes 20020054
+ 00a013c8 bytes 20020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b90888a2281665b138234c11b243ee23"></a>

### [`009fe424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md) → [`00a01548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01548.md) FUN_00a01548

採用 · 移動量 `+0x3124` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009fe160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00a01284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01284.md) · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 97.50% / 新版 97.50%

CFGの説明率　旧版 14.29% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a01560",
      "incomplete_value": false,
      "site": "00a0156c",
      "value": [
        "leaf",
        "const:40:8"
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
      "definition_site": "00a015ac",
      "incomplete_value": true,
      "site": "00a015bc",
      "value": [
        "live",
        "register:40b0:8"
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a015b0",
      "incomplete_value": true,
      "site": "00a015bc",
      "value": [
        "live",
        "register:40b8:8"
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 3
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`009fe448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe448) · [`009fe498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe498) · [`009fe4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe4b8)
- 新版 [`00a0156c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01548.md#insn-00a0156c) · [`00a015bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a01/00a01548.md#insn-00a015bc)

~~~diff
- 009fe448 ["INT_ADD", "register:40f0:8", ["const:9fe448:8", "const:4:8"]]
- 009fe448 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a0156c ["INT_ADD", "register:40f0:8", ["const:a0156c:8", "const:4:8"]]
+ 00a0156c ["CALL", null, ["callee:00c5cae0:8"]]
- 009fe448 bytes 5e6b0994
+ 00a0156c bytes 5d6d0994
- 009fe498 ["INT_ADD", "register:40f0:8", ["const:9fe498:8", "const:4:8"]]
- 009fe498 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a015bc ["INT_ADD", "register:40f0:8", ["const:a015bc:8", "const:4:8"]]
+ 00a015bc ["CALL", null, ["callee:00c5cc50:8"]]
- 009fe498 bytes a66b0994
+ 00a015bc bytes a56d0994
- 009fe4b8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 009fe4b8 ["RETURN", null, ["register:0:8"]]
- 009fe4b8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9af2deec145a93e58cd7fde560b67586"></a>

### [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) → [`00a026bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a026bc.md) FUN_00a026bc

採用 · 移動量 `+0x3148` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) · 呼出先 4件 [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) [`009ff998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`00a0217c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a0217c.md) [`00a026bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a026bc.md) · 呼出先 4件 [`00a026bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a026bc.md) [`00a02ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02ae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 72.83% / 新版 72.83%

CFGの説明率　旧版 38.89% / 新版 39.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 2件, `unresolved_branch_alignment` 16件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009ff7e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009ff7ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009ff830"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009ff664",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:009ff640"
      ]
    ],
    [
      "00a027c0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:009ff6ec"
      ]
    ],
    [
      "unmatched:009ff680",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a02a08"
      ]
    ]
  ],
  "added": [
    [
      "00a027ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a02788"
      ]
    ],
    [
      "00a027c0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00a02834"
      ]
    ],
    [
      "00a027c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a02a08"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ff65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff65c) · [`009ff660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff660) · [`009ff664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff664)

~~~diff
- 009ff65c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009ff65c ["COPY", "tmp:1:8", ["register:4050:8"]]
- 009ff65c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 009ff65c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 009ff65c bytes 49b1899a
- 009ff660 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009ff660 ["COPY", "tmp:1:8", ["register:40c0:8"]]
- 009ff660 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 009ff660 ["COPY", "tmp:1:8", ["register:4058:8"]]
- 009ff660 bytes 18b38b9a
- 009ff664 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 009ff664 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 009ff664 bytes e9feffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69cf89536b3232dd8fd8bcd1965a6c3a"></a>

### [`009ffe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md) → [`00a02fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02fcc.md) FUN_00a02fcc

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) · 呼出先 1件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md)
- 新版 呼出元 1件 [`00a02d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02d04.md) · 呼出先 1件 [`00a02d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02d04.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.51% / 新版 90.51%

CFGの説明率　旧版 40.68% / 新版 45.28%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 8件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fff4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fffb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009fffb8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a031b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0310c"
      ]
    ],
    [
      "unmatched:009fff50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0322c"
      ]
    ],
    [
      "unmatched:009fffbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a030d8"
      ]
    ]
  ],
  "added": [
    [
      "00a0301c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0310c"
      ]
    ],
    [
      "00a03098",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0322c"
      ]
    ],
    [
      "00a03104",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a030d8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009fff4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md#insn-009fff4c) · [`009fff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md#insn-009fff50) · [`009fffb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md#insn-009fffb4)

~~~diff
- 009fff4c ["COPY", "tmp:0:8", ["register:4058:8"]]
- 009fff4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4068:8"]]
- 009fff4c bytes 6d0100f9
- 009fff50 ["CBRANCH", null, ["local:b40:8", "register:101:1"]]
- 009fff50 bytes a00c0054
- 009fffb4 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 009fffb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4070:8"]]
- 009fffb4 bytes 6e0100f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91fd346e1621afe6550958fc3ad1c7a8"></a>

### [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) → [`00a03244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03244.md) FUN_00a03244

採用 · 移動量 `+0x3148` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) · 呼出先 4件 [`009ff998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`00a02d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02d04.md) [`00a03244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03244.md) · 呼出先 4件 [`00a02ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a02/00a02ae0.md) [`00a03244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03244.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 78.11% / 新版 78.11%

CFGの説明率　旧版 35.29% / 新版 34.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 15件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a00100"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a00100"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a00104"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a00100",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a00104",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a00108",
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
      "00a03248",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00a0324c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00a03250",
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

- 旧版 [`00a00100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a00100) · [`00a00104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a00104) · [`00a00108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a00108)

~~~diff
- 00a00100 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a00100 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a00100 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00a00100 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a00100 bytes fd7b04a9
- 00a00104 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00a00104 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00a00104 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00a00104 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a00104 bytes fc6f05a9
- 00a00108 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00a00108 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00a00108 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00a00108 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a00108 bytes fa6706a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86578974a1e1546ff394da1aca1fb772"></a>

### [`00a00520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00520.md) → [`00a03668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03668.md) FUN_00a03668

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a03674",
      "incomplete_value": false,
      "site": "00a03680",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a0052c",
      "incomplete_value": false,
      "site": "00a00538",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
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
      "00a03680",
      "DATA",
      [
        "storage",
        "00c8bad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a03680",
      "DATA",
      [
        "storage",
        "00c8f7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a00528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00520.md#insn-00a00528) · [`00a0052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00520.md#insn-00a0052c)
- 新版 [`00a03670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03668.md#insn-00a03670) · [`00a03674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a03668.md#insn-00a03674)

~~~diff
- 00a00528 ["COPY", "register:4050:8", ["const:c8b000:8"]]
+ 00a03670 ["COPY", "register:4050:8", ["const:c8f000:8"]]
- 00a00528 bytes 4a1400f0
+ 00a03670 bytes 6a140090
- 00a0052c ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 00a0052c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00a0052c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00a0052c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00a03674 ["COPY", "tmp:0:8", ["const:7f0:8"]]
+ 00a03674 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00a03674 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00a03674 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00a0052c bytes 4a412b91
+ 00a03674 bytes 4ac11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ae2b3f5bb39932f7fc8363f6c3df967"></a>

### [`00a00564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00564.md) → [`00a036ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a036ac.md) FUN_00a036ac

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00a036c4",
      "incomplete_value": false,
      "site": "00a036d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a0057c",
      "incomplete_value": false,
      "site": "00a00588",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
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
      "00a036d0",
      "DATA",
      [
        "storage",
        "00c8bad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a036d0",
      "DATA",
      [
        "storage",
        "00c8f7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a00578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00564.md#insn-00a00578) · [`00a0057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00564.md#insn-00a0057c) · [`00a005ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00564.md#insn-00a005ac)
- 新版 [`00a036c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a036ac.md#insn-00a036c0) · [`00a036c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a036ac.md#insn-00a036c4) · [`00a036f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a036ac.md#insn-00a036f4)

~~~diff
- 00a00578 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 00a036c0 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a00578 bytes 481400f0
+ 00a036c0 bytes 68140090
- 00a0057c ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 00a0057c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a0057c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a0057c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a036c4 ["COPY", "tmp:0:8", ["const:7f0:8"]]
+ 00a036c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a036c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a036c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a0057c bytes 08412b91
+ 00a036c4 bytes 08c11f91
- 00a005ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00a005ac ["INT_ADD", "register:40f0:8", ["const:a005ac:8", "const:4:8"]]
- 00a005ac ["CALLIND", null, ["register:0:8"]]
+ 00a036f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a036f4 ["INT_ADD", "register:40f0:8", ["const:a036f4:8", "const:4:8"]]
+ 00a036f4 ["CALLIND", null, ["register:0:8"]]
- 00a005ac bytes 00013fd6
+ 00a036f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-faa7b454a7f1c6a2fe9a021e8fa7443c"></a>

### [`00a00660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00660.md) → [`00a037a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a037a8.md) FUN_00a037a8

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a037b8",
      "incomplete_value": false,
      "site": "00a037c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a00670",
      "incomplete_value": false,
      "site": "00a00678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00a006d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00a0381c"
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
      "00a037c0",
      "DATA",
      [
        "storage",
        "00c8bad0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a006d4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00a037c0",
      "DATA",
      [
        "storage",
        "00c8f7f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00a0381c",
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

- 旧版 [`00a006d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00660.md#insn-00a006d4) · [`00a0066c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00660.md#insn-00a0066c)
- 新版 [`00a0381c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a037a8.md#insn-00a0381c) · [`00a037b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a037a8.md#insn-00a037b4)

~~~diff
- 00a006d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a006d4 ["INT_ADD", "register:40f0:8", ["const:a006d4:8", "const:4:8"]]
- 00a006d4 ["CALLIND", null, ["register:0:8"]]
- 00a006d4 bytes 00013fd6
+ 00a0381c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a0381c ["INT_ADD", "register:40f0:8", ["const:a0381c:8", "const:4:8"]]
+ 00a0381c ["CALLIND", null, ["register:0:8"]]
+ 00a0381c bytes 00013fd6
- 00a0066c ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 00a037b4 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a0066c bytes 481400f0
+ 00a037b4 bytes 68140090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33b7814fe204a91a2ad03de978d50211"></a>

### [`00a00774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md) → [`00a038bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a038bc.md) FUN_00a038bc

採用 · 移動量 `+0x3148` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 27件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0046de64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de64.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 0件  · 呼出先 27件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00470094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470094.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.42% / 新版 79.42%

CFGの説明率　旧版 54.40% / 新版 53.54%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 22件, `call_target` 2件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 11件, `unresolved_store_alignment` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a008fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a00900"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a00904"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a0390c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a03934",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:00a00814",
      "READ",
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
      "00a0390c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a03934",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a0395c",
      "READ",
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

- 旧版 [`00a008fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md#insn-00a008fc) · [`00a00900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md#insn-00a00900) · [`00a00904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md#insn-00a00904)

~~~diff
- 00a008fc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:80:8"]]
- 00a008fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00a008fc bytes e04300f9
- 00a00900 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00a00900 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a00900 bytes 0000803d
- 00a00904 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a00904 ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:f:8"]]
- 00a00904 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a00904 bytes 08f000f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6da6af9e2bc8a837a2f7f51f980d6c3"></a>

### [`00a011bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a011bc.md) → [`00a04304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04304.md) FUN_00a04304

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 69.70% / 新版 69.70%

CFGの説明率　旧版 22.22% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a011e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a04330"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a011ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a011e8",
      "DATA",
      [
        "storage",
        "00c8bb40",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a011ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a04350"
      ]
    ],
    [
      "unmatched:00a011f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a04358"
      ]
    ]
  ],
  "added": [
    [
      "00a04330",
      "DATA",
      [
        "storage",
        "00c8f860",
        null,
        "undefined *"
      ]
    ],
    [
      "00a04334",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a04350"
      ]
    ],
    [
      "00a04340",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a04358"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a011e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a011bc.md#insn-00a011e8) · [`00a011ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a011bc.md#insn-00a011ec) · [`00a011f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a011bc.md#insn-00a011f8)

~~~diff
- 00a011e8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a011e8 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 00a011e8 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 00a011e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a011e8 bytes 280401f8
- 00a011ec ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00a011ec ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00a011ec bytes e00000b4
- 00a011f8 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00a011f8 bytes c0000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2a3cb17cf6690a59819091bb49e383d"></a>

### [`00a0130c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0130c.md) → [`00a04454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04454.md) FUN_00a04454

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00a00774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a038bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a038bc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a01348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0130c.md#insn-00a01348)
- 新版 [`00a04490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04454.md#insn-00a04490)

~~~diff
- 00a01348 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a01348 ["INT_ADD", "register:40f0:8", ["const:a01348:8", "const:4:8"]]
- 00a01348 ["CALLIND", null, ["register:0:8"]]
+ 00a04490 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a04490 ["INT_ADD", "register:40f0:8", ["const:a04490:8", "const:4:8"]]
+ 00a04490 ["CALLIND", null, ["register:0:8"]]
- 00a01348 bytes 00013fd6
+ 00a04490 bytes 00013fd6
~~~


<a id="compare-9df50cd5ddc9e1146100a2f54d0dd197"></a>

### [`00a0135c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0135c.md) → [`00a044a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a044a4.md) FUN_00a044a4

採用 · 移動量 `+0x3148` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 91.55% / 新版 91.55%

CFGの説明率　旧版 47.37% / 新版 47.37%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a01448"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a04590"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a044e4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a0139c",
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
      "00a044e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:00a01448",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a045bc"
      ]
    ]
  ],
  "added": [
    [
      "00a044e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a04590",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a045bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a0139c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0135c.md#insn-00a0139c) · [`00a01418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0135c.md#insn-00a01418) · [`00a01428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0135c.md#insn-00a01428)
- 新版 [`00a044e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a044a4.md#insn-00a044e4) · [`00a04560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a044a4.md#insn-00a04560) · [`00a04570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a044a4.md#insn-00a04570)

~~~diff
- 00a0139c ["INT_ADD", "register:40f0:8", ["const:a0139c:8", "const:4:8"]]
- 00a0139c ["CALL", null, ["ram:47b064:8"]]
+ 00a044e4 ["INT_ADD", "register:40f0:8", ["const:a044e4:8", "const:4:8"]]
+ 00a044e4 ["CALL", null, ["ram:47d294:8"]]
- 00a0139c bytes 32e7e997
+ 00a044e4 bytes 6ce3e997
- 00a01418 ["INT_ADD", "register:40f0:8", ["const:a01418:8", "const:4:8"]]
- 00a01418 ["CALL", null, ["callee:00a878a0:8"]]
+ 00a04560 ["INT_ADD", "register:40f0:8", ["const:a04560:8", "const:4:8"]]
+ 00a04560 ["CALL", null, ["callee:00a878a0:8"]]
- 00a01418 bytes 4c0c0294
+ 00a04560 bytes d00c0294
- 00a01428 ["INT_ADD", "register:40f0:8", ["const:a01428:8", "const:4:8"]]
- 00a01428 ["CALL", null, ["callee:00a878a0:8"]]
+ 00a04570 ["INT_ADD", "register:40f0:8", ["const:a04570:8", "const:4:8"]]
+ 00a04570 ["CALL", null, ["callee:00a878a0:8"]]
- 00a01428 bytes 480c0294
+ 00a04570 bytes cc0c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9428880c03887f8856ce08f0ce1c596"></a>

### [`00a014a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014a4.md) → [`00a045ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a045ec.md) FUN_00a045ec

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00a04614",
      "incomplete_value": false,
      "site": "00a04614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a014cc",
      "incomplete_value": false,
      "site": "00a014cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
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
      "00a04614",
      "DATA",
      [
        "storage",
        "00c8bbc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a04614",
      "DATA",
      [
        "storage",
        "00c8f8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a014b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014a4.md#insn-00a014b8) · [`00a014c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014a4.md#insn-00a014c4) · [`00a014c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014a4.md#insn-00a014c8)
- 新版 [`00a04600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a045ec.md#insn-00a04600) · [`00a0460c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a045ec.md#insn-00a0460c) · [`00a04610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a045ec.md#insn-00a04610)

~~~diff
- 00a014b8 ["INT_ADD", "register:40f0:8", ["const:a014b8:8", "const:4:8"]]
- 00a014b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a04600 ["INT_ADD", "register:40f0:8", ["const:a04600:8", "const:4:8"]]
+ 00a04600 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a014b8 bytes 425f0994
+ 00a04600 bytes 38610994
- 00a014c4 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 00a0460c ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a014c4 bytes 481400d0
+ 00a0460c bytes 481400f0
- 00a014c8 ["COPY", "tmp:0:8", ["const:bc0:8"]]
- 00a014c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a014c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a014c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a04610 ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 00a04610 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a04610 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a04610 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a014c8 bytes 08012f91
+ 00a04610 bytes 08812391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1409e8b8b45f32425bdd6fe448250de3"></a>

### [`00a014e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014e0.md) → [`00a04628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04628.md) FUN_00a04628

採用 · 移動量 `+0x3148` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "00a0462c",
      "incomplete_value": false,
      "site": "00a04630",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a014e4",
      "incomplete_value": false,
      "site": "00a014e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8b000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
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
      "00a04630",
      "DATA",
      [
        "storage",
        "00c8bbc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a04630",
      "DATA",
      [
        "storage",
        "00c8f8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a014e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014e0.md#insn-00a014e0) · [`00a014e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a014e0.md#insn-00a014e4)
- 新版 [`00a04628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04628.md#insn-00a04628) · [`00a0462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a04/00a04628.md#insn-00a0462c)

~~~diff
- 00a014e0 ["COPY", "register:4040:8", ["const:c8b000:8"]]
+ 00a04628 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a014e0 bytes 481400d0
+ 00a04628 bytes 481400f0
- 00a014e4 ["COPY", "tmp:0:8", ["const:bc0:8"]]
- 00a014e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a014e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a014e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a0462c ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 00a0462c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a0462c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a0462c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a014e4 bytes 08012f91
+ 00a0462c bytes 08812391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50db7f0ffd1b90ca1144f58f150ea088"></a>

### [`00a02568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a02/00a02568.md) → [`00a05734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a05/00a05734.md) FUN_00a05734

採用 · 移動量 `+0x31cc` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008b82b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b82b4.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008baa94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa94.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 80.00% / 新版 72.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a0576c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a025a0",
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
      "site": "00a05784",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a025b8",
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
      "00a0576c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a05784",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00a0576c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a05784",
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

- 旧版 [`00a025a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a02/00a02568.md#insn-00a025a0) · [`00a025b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a02/00a02568.md#insn-00a025b8) · [`00a02584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a02/00a02568.md#insn-00a02584)
- 新版 [`00a0576c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a05/00a05734.md#insn-00a0576c) · [`00a05784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a05/00a05734.md#insn-00a05784) · [`00a05750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a05/00a05734.md#insn-00a05750)

~~~diff
- 00a025a0 ["INT_ADD", "register:40f0:8", ["const:a025a0:8", "const:4:8"]]
- 00a025a0 ["CALL", null, ["ram:47b064:8"]]
+ 00a0576c ["INT_ADD", "register:40f0:8", ["const:a0576c:8", "const:4:8"]]
+ 00a0576c ["CALL", null, ["ram:47d294:8"]]
- 00a025a0 bytes b1e2e997
+ 00a0576c bytes cadee997
- 00a025b8 ["INT_ADD", "register:40f0:8", ["const:a025b8:8", "const:4:8"]]
- 00a025b8 ["CALL", null, ["ram:47b064:8"]]
+ 00a05784 ["INT_ADD", "register:40f0:8", ["const:a05784:8", "const:4:8"]]
+ 00a05784 ["CALL", null, ["ram:47d294:8"]]
- 00a025b8 bytes abe2e997
+ 00a05784 bytes c4dee997
- 00a02584 ["INT_ADD", "register:40f0:8", ["const:a02584:8", "const:4:8"]]
- 00a02584 ["CALL", null, ["callee:008baa94:8"]]
+ 00a05750 ["INT_ADD", "register:40f0:8", ["const:a05750:8", "const:4:8"]]
+ 00a05750 ["CALL", null, ["callee:008baa94:8"]]
- 00a02584 bytes 4cd7fa97
+ 00a05750 bytes d1d4fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe8e9e3efd16c0bf4b5420161ad4a5e6"></a>

### [`00a03a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03a6c.md) → [`00a06bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a06/00a06bf8.md) FUN_00a06bf8

採用 · 移動量 `+0x318c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008b82b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b82b4.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008baa94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa94.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 63.64% / 新版 63.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a06c10",
      "incomplete_value": true,
      "site": "00a06c14",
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a06c30",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a03aa4",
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
      "site": "00a06c48",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a03abc",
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
      "00a06c30",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a06c48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00a06c30",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a06c48",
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

- 旧版 [`00a03a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03a6c.md#insn-00a03a88) · [`00a03aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03a6c.md#insn-00a03aa4) · [`00a03abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03a6c.md#insn-00a03abc)
- 新版 [`00a06c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a06/00a06bf8.md#insn-00a06c14) · [`00a06c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a06/00a06bf8.md#insn-00a06c30) · [`00a06c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a06/00a06bf8.md#insn-00a06c48)

~~~diff
- 00a03a88 ["INT_ADD", "register:40f0:8", ["const:a03a88:8", "const:4:8"]]
- 00a03a88 ["CALL", null, ["callee:008baa94:8"]]
+ 00a06c14 ["INT_ADD", "register:40f0:8", ["const:a06c14:8", "const:4:8"]]
+ 00a06c14 ["CALL", null, ["callee:008baa94:8"]]
- 00a03a88 bytes 0bd2fa97
+ 00a06c14 bytes a0cffa97
- 00a03aa4 ["INT_ADD", "register:40f0:8", ["const:a03aa4:8", "const:4:8"]]
- 00a03aa4 ["CALL", null, ["ram:47b064:8"]]
+ 00a06c30 ["INT_ADD", "register:40f0:8", ["const:a06c30:8", "const:4:8"]]
+ 00a06c30 ["CALL", null, ["ram:47d294:8"]]
- 00a03aa4 bytes 70dde997
+ 00a06c30 bytes 99d9e997
- 00a03abc ["INT_ADD", "register:40f0:8", ["const:a03abc:8", "const:4:8"]]
- 00a03abc ["CALL", null, ["ram:47b064:8"]]
+ 00a06c48 ["INT_ADD", "register:40f0:8", ["const:a06c48:8", "const:4:8"]]
+ 00a06c48 ["CALL", null, ["ram:47d294:8"]]
- 00a03abc bytes 6adde997
+ 00a06c48 bytes 93d9e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8ea25367229e03ac185a12efe9fb9a8"></a>

### [`00a03f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md) → [`00a070dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a070dc.md) FUN_00a070dc

採用 · 移動量 `+0x318c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 28件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 0件  · 呼出先 28件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 57.86% / 新版 57.86%

CFGの説明率　旧版 25.54% / 新版 19.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `call_target` 2件, `unresolved_branch_alignment` 19件, `unresolved_call_alignment` 33件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 42件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a042fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a04300"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a04304"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a07168",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a07190",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:00a0402c",
      "READ",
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
      "00a07168",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a07190",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a071b8",
      "READ",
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

- 旧版 [`00a042fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md#insn-00a042fc) · [`00a04300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md#insn-00a04300) · [`00a04304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md#insn-00a04304)

~~~diff
- 00a042fc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:60:8"]]
- 00a042fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00a042fc bytes e03300f9
- 00a04300 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00a04300 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a04300 bytes 0000803d
- 00a04304 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a04304 ["INT_ADD", "tmp:1:8", ["register:4000:8", "const:f:8"]]
- 00a04304 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a04304 bytes 08f000f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b4167f33971efcf73ac960290741da1"></a>

### [`00a04afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04afc.md) → [`00a07c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07c88.md) FUN_00a07c88

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a07c94",
      "incomplete_value": false,
      "site": "00a07ca0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a04b08",
      "incomplete_value": false,
      "site": "00a04b14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:140:8"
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
      "00a07ca0",
      "DATA",
      [
        "storage",
        "00c8c140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a07ca0",
      "DATA",
      [
        "storage",
        "00c8fe60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a04b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04afc.md#insn-00a04b04) · [`00a04b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04afc.md#insn-00a04b08)
- 新版 [`00a07c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07c88.md#insn-00a07c90) · [`00a07c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07c88.md#insn-00a07c94)

~~~diff
- 00a04b04 ["COPY", "register:4050:8", ["const:c8c000:8"]]
+ 00a07c90 ["COPY", "register:4050:8", ["const:c8f000:8"]]
- 00a04b04 bytes 4a140090
+ 00a07c90 bytes 4a140090
- 00a04b08 ["COPY", "tmp:0:8", ["const:140:8"]]
- 00a04b08 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00a04b08 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00a04b08 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00a07c94 ["COPY", "tmp:0:8", ["const:e60:8"]]
+ 00a07c94 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00a07c94 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00a07c94 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00a04b08 bytes 4a010591
+ 00a07c94 bytes 4a813991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcf0e73aadb48394faa052a39cc8ce7d"></a>

### [`00a04b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b40.md) → [`00a07ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07ccc.md) FUN_00a07ccc

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a07ce4",
      "incomplete_value": false,
      "site": "00a07cf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a04b58",
      "incomplete_value": false,
      "site": "00a04b64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:140:8"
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
      "00a07cf0",
      "DATA",
      [
        "storage",
        "00c8c140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a07cf0",
      "DATA",
      [
        "storage",
        "00c8fe60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a04b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b40.md#insn-00a04b54) · [`00a04b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b40.md#insn-00a04b58) · [`00a04b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b40.md#insn-00a04b6c)
- 新版 [`00a07ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07ccc.md#insn-00a07ce0) · [`00a07ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07ccc.md#insn-00a07ce4) · [`00a07cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07ccc.md#insn-00a07cf8)

~~~diff
- 00a04b54 ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a07ce0 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a04b54 bytes 48140090
+ 00a07ce0 bytes 48140090
- 00a04b58 ["COPY", "tmp:0:8", ["const:140:8"]]
- 00a04b58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a04b58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a04b58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a07ce4 ["COPY", "tmp:0:8", ["const:e60:8"]]
+ 00a07ce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a07ce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a07ce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a04b58 bytes 08010591
+ 00a07ce4 bytes 08813991
- 00a04b6c ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00a04b6c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00a07cf8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00a07cf8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00a04b6c bytes 000100b4
+ 00a07cf8 bytes 000100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e5bedcbccc4612965750882f6dee0fa"></a>

### [`00a04b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b9c.md) → [`00a07d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07d28.md) FUN_00a07d28

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 48.39% / 新版 48.39%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a04b9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a04b9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a04ba0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a04b9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a04ba0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a04bc8",
      "DATA",
      [
        "storage",
        "00c8c140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a07d28",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00a07d2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00a07d54",
      "DATA",
      [
        "storage",
        "00c8fe60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a04b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b9c.md#insn-00a04b9c) · [`00a04ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b9c.md#insn-00a04ba0) · [`00a04bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04b9c.md#insn-00a04bb0)
- 新版 [`00a07d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07d28.md#insn-00a07d3c)

~~~diff
- 00a04b9c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a04b9c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a04b9c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00a04b9c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00a04b9c bytes fd7bbea9
- 00a04ba0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a04ba0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a04ba0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00a04ba0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a04ba0 bytes f44f01a9
- 00a04bb0 ["INT_ADD", "register:40f0:8", ["const:a04bb0:8", "const:4:8"]]
- 00a04bb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a07d3c ["INT_ADD", "register:40f0:8", ["const:a07d3c:8", "const:4:8"]]
+ 00a07d3c ["CALL", null, ["callee:00c5cae0:8"]]
- 00a04bb0 bytes 84510994
+ 00a07d3c bytes 69530994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e067a4b185fb959c58ed3e2ca4b4ee22"></a>

### [`00a04edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04edc.md) → [`00a08068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08068.md) FUN_00a08068

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00a08094",
      "incomplete_value": false,
      "site": "00a08094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a04f08",
      "incomplete_value": false,
      "site": "00a04f08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "00a08094",
      "DATA",
      [
        "storage",
        "00c8c1c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a08094",
      "DATA",
      [
        "storage",
        "00c8fee0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a04ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04edc.md#insn-00a04ef0) · [`00a04efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04edc.md#insn-00a04efc) · [`00a04f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04edc.md#insn-00a04f00)
- 新版 [`00a0807c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08068.md#insn-00a0807c) · [`00a08088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08068.md#insn-00a08088) · [`00a0808c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08068.md#insn-00a0808c)

~~~diff
- 00a04ef0 ["INT_ADD", "register:40f0:8", ["const:a04ef0:8", "const:4:8"]]
- 00a04ef0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a0807c ["INT_ADD", "register:40f0:8", ["const:a0807c:8", "const:4:8"]]
+ 00a0807c ["CALL", null, ["callee:00c5cae0:8"]]
- 00a04ef0 bytes b4500994
+ 00a0807c bytes 99520994
- 00a04efc ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a08088 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a04efc bytes 48140090
+ 00a08088 bytes 281400f0
- 00a04f00 ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 00a04f00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a04f00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a04f00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a0808c ["COPY", "tmp:0:8", ["const:ee0:8"]]
+ 00a0808c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a0808c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a0808c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a04f00 bytes 08010791
+ 00a0808c bytes 08813b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d7707da516b8428b04c71a9694f97a9"></a>

### [`00a05180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a05180.md) → [`00a0830c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a0830c.md) FUN_00a0830c

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a051a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a051a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a08330"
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
      "unmatched:00a051a4",
      "DATA",
      [
        "storage",
        "00c8c250",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a051a8",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a051ac",
      "DATA",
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
      "00a08330",
      "DATA",
      [
        "storage",
        "00c8ff70",
        null,
        "undefined *"
      ]
    ],
    [
      "00a08334",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00a08338",
      "DATA",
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

- 旧版 [`00a05194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a05180.md#insn-00a05194) · [`00a051a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a05180.md#insn-00a051a4) · [`00a051b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a05180.md#insn-00a051b0)
- 新版 [`00a08320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a0830c.md#insn-00a08320)

~~~diff
- 00a05194 ["INT_ADD", "register:40f0:8", ["const:a05194:8", "const:4:8"]]
- 00a05194 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a08320 ["INT_ADD", "register:40f0:8", ["const:a08320:8", "const:4:8"]]
+ 00a08320 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a05194 bytes 0b500994
+ 00a08320 bytes f0510994
- 00a051a4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a051a4 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00a051a4 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00a051a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a051a4 bytes 082400a9
- 00a051b0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00a051b0 ["RETURN", null, ["register:0:8"]]
- 00a051b0 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da6d354bbdd43451a8db55bffa923607"></a>

### [`00a051d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a051d0.md) → [`00a0835c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a0835c.md) FUN_00a0835c

採用 · 移動量 `+0x318c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 25件 [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdf4.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md)
- 新版 呼出元 0件  · 呼出先 25件 [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0046f024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f024.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 71.63% / 新版 71.63%

CFGの説明率　旧版 18.97% / 新版 16.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `call_target` 1件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a0522c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a053d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a05408"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a05228",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00a0522c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a083dc"
      ]
    ],
    [
      "unmatched:00a05234",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00a083b4",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00a083b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a083dc"
      ]
    ],
    [
      "00a083c0",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a0522c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a051d0.md#insn-00a0522c) · [`00a05244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a051d0.md#insn-00a05244) · [`00a05278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a051d0.md#insn-00a05278)
- 新版 [`00a083d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a0835c.md#insn-00a083d0) · [`00a08404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a0835c.md#insn-00a08404)

~~~diff
- 00a0522c ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00a0522c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00a0522c bytes 200100b4
- 00a05244 ["INT_ADD", "register:40f0:8", ["const:a05244:8", "const:4:8"]]
- 00a05244 ["CALL", null, ["callee:00c5d260:8"]]
+ 00a083d0 ["INT_ADD", "register:40f0:8", ["const:a083d0:8", "const:4:8"]]
+ 00a083d0 ["CALL", null, ["callee:00c5d260:8"]]
- 00a05244 bytes bf510994
+ 00a083d0 bytes a4530994
- 00a05278 ["INT_ADD", "register:40f0:8", ["const:a05278:8", "const:4:8"]]
- 00a05278 ["CALL", null, ["callee:0046a100:8"]]
+ 00a08404 ["INT_ADD", "register:40f0:8", ["const:a08404:8", "const:4:8"]]
+ 00a08404 ["CALL", null, ["callee:0046a100:8"]]
- 00a05278 bytes 168be997
+ 00a08404 bytes 3f87e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec8a98a3c41d5fb961356fb85abd2768"></a>

### [`00a058c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a058c0.md) → [`00a08a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08a4c.md) FUN_00a08a4c

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a08a70",
      "incomplete_value": false,
      "site": "00a08a70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8f000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a058e4",
      "incomplete_value": false,
      "site": "00a058e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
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
      "00a08a70",
      "DATA",
      [
        "storage",
        "00c8c2d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a08a70",
      "DATA",
      [
        "storage",
        "00c8fff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a058d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a058c0.md#insn-00a058d4) · [`00a058dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a058c0.md#insn-00a058dc) · [`00a058e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a058c0.md#insn-00a058e0)
- 新版 [`00a08a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08a4c.md#insn-00a08a60) · [`00a08a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08a4c.md#insn-00a08a68) · [`00a08a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a08a4c.md#insn-00a08a6c)

~~~diff
- 00a058d4 ["INT_ADD", "register:40f0:8", ["const:a058d4:8", "const:4:8"]]
- 00a058d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a08a60 ["INT_ADD", "register:40f0:8", ["const:a08a60:8", "const:4:8"]]
+ 00a08a60 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a058d4 bytes 3b4e0994
+ 00a08a60 bytes 20500994
- 00a058dc ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a08a68 ["COPY", "register:4040:8", ["const:c8f000:8"]]
- 00a058dc bytes 281400f0
+ 00a08a68 bytes 281400f0
- 00a058e0 ["COPY", "tmp:0:8", ["const:2d0:8"]]
- 00a058e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a058e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a058e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a08a6c ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 00a08a6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a08a6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a08a6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a058e0 bytes 08410b91
+ 00a08a6c bytes 08c13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7044f693c9add70d5deef030fa13a80"></a>

### [`00a0612c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0612c.md) → [`00a092b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a092b8.md) FUN_00a092b8

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a092dc",
      "incomplete_value": false,
      "site": "00a092e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c90000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a06150",
      "incomplete_value": false,
      "site": "00a06154",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:350:8"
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
      "00a092e0",
      "DATA",
      [
        "storage",
        "00c8c350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a092e0",
      "DATA",
      [
        "storage",
        "00c90070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a06140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0612c.md#insn-00a06140) · [`00a0614c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0612c.md#insn-00a0614c) · [`00a06150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0612c.md#insn-00a06150)
- 新版 [`00a092cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a092b8.md#insn-00a092cc) · [`00a092d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a092b8.md#insn-00a092d8) · [`00a092dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a092b8.md#insn-00a092dc)

~~~diff
- 00a06140 ["INT_ADD", "register:40f0:8", ["const:a06140:8", "const:4:8"]]
- 00a06140 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a092cc ["INT_ADD", "register:40f0:8", ["const:a092cc:8", "const:4:8"]]
+ 00a092cc ["CALL", null, ["callee:00c5cae0:8"]]
- 00a06140 bytes 204c0994
+ 00a092cc bytes 054e0994
- 00a0614c ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a092d8 ["COPY", "register:4040:8", ["const:c90000:8"]]
- 00a0614c bytes 281400d0
+ 00a092d8 bytes 281400f0
- 00a06150 ["COPY", "tmp:0:8", ["const:350:8"]]
- 00a06150 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a06150 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a06150 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a092dc ["COPY", "tmp:0:8", ["const:70:8"]]
+ 00a092dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a092dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a092dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a06150 bytes 08410d91
+ 00a092dc bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce128b886698a6d6478f579382d2e1eb"></a>

### [`00a061fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a061fc.md) → [`00a09388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09388.md) FUN_00a09388

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009fc7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fc/009fc7b4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`009ff8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff8cc.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00a09394",
      "incomplete_value": false,
      "site": "00a09398",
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
      "definition_site": "00a06208",
      "incomplete_value": false,
      "site": "00a0620c",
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
      "00a09394",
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
      "00a09394",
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

- 旧版 [`00a0620c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a061fc.md#insn-00a0620c) · [`00a06204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a061fc.md#insn-00a06204) · [`00a06208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a061fc.md#insn-00a06208)
- 新版 [`00a09398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09388.md#insn-00a09398) · [`00a09390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09388.md#insn-00a09390) · [`00a09394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09388.md#insn-00a09394)

~~~diff
- 00a0620c ["INT_ADD", "register:40f0:8", ["const:a0620c:8", "const:4:8"]]
- 00a0620c ["CALL", null, ["callee:0043dd18:8"]]
+ 00a09398 ["INT_ADD", "register:40f0:8", ["const:a09398:8", "const:4:8"]]
+ 00a09398 ["CALL", null, ["callee:0043dd18:8"]]
- 00a0620c bytes 37d6e897
+ 00a09398 bytes 60d2e897
- 00a06204 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00a09390 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00a06204 bytes 80c5ffb0
+ 00a09390 bytes 60c5fff0
- 00a06208 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00a06208 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00a06208 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00a06208 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00a09394 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00a09394 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00a09394 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00a09394 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00a06208 bytes 001c3f91
+ 00a09394 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a3d2a7959d812eb251a14bc2d279ad7"></a>

### [`00a06214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06214.md) → [`00a093a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a093a0.md) FUN_00a093a0

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a093c4",
      "incomplete_value": false,
      "site": "00a093c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c90000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a06238",
      "incomplete_value": false,
      "site": "00a0623c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:3d0:8"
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
      "00a093c8",
      "DATA",
      [
        "storage",
        "00c8c3d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a093c8",
      "DATA",
      [
        "storage",
        "00c900f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a06228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06214.md#insn-00a06228) · [`00a06234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06214.md#insn-00a06234) · [`00a06238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06214.md#insn-00a06238)
- 新版 [`00a093b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a093a0.md#insn-00a093b4) · [`00a093c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a093a0.md#insn-00a093c0) · [`00a093c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a093a0.md#insn-00a093c4)

~~~diff
- 00a06228 ["INT_ADD", "register:40f0:8", ["const:a06228:8", "const:4:8"]]
- 00a06228 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a093b4 ["INT_ADD", "register:40f0:8", ["const:a093b4:8", "const:4:8"]]
+ 00a093b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a06228 bytes e64b0994
+ 00a093b4 bytes cb4d0994
- 00a06234 ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a093c0 ["COPY", "register:4040:8", ["const:c90000:8"]]
- 00a06234 bytes 281400d0
+ 00a093c0 bytes 281400f0
- 00a06238 ["COPY", "tmp:0:8", ["const:3d0:8"]]
- 00a06238 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a06238 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a06238 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a093c4 ["COPY", "tmp:0:8", ["const:f0:8"]]
+ 00a093c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a093c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a093c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a06238 bytes 08410f91
+ 00a093c4 bytes 08c10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9478c8d84050f65562186d9b8ca4d149"></a>

### [`00a0627c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0627c.md) → [`00a09408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09408.md) FUN_00a09408

採用 · 移動量 `+0x318c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008bab0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008bab0c.md) [`009e099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e099c.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bd2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd2ec.md) [`009e3a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3a98.md) [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 54.84% / 新版 54.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06450"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06454"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06458"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a063d0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00a878a0"
      ]
    ],
    [
      "unmatched:00a063d4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "unmatched:00a06444",
      "READ",
      [
        "storage",
        "002b5648",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a0955c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00a878a0"
      ]
    ],
    [
      "00a09560",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "00a095d0",
      "READ",
      [
        "storage",
        "002b6428",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a0633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0627c.md#insn-00a0633c) · [`00a06350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0627c.md#insn-00a06350) · [`00a063d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a0627c.md#insn-00a063d0)
- 新版 [`00a094c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09408.md#insn-00a094c8)

~~~diff
- 00a0633c ["INT_ADD", "register:40f0:8", ["const:a0633c:8", "const:4:8"]]
- 00a0633c ["CALL", null, ["callee:00c58950:8"]]
+ 00a094c8 ["INT_ADD", "register:40f0:8", ["const:a094c8:8", "const:4:8"]]
+ 00a094c8 ["CALL", null, ["callee:00c58950:8"]]
- 00a0633c bytes 393b0994
+ 00a094c8 bytes 223d0994
- 00a06350 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a06350 ["INT_ADD", "register:40f0:8", ["const:a06350:8", "const:4:8"]]
- 00a06350 ["CALLIND", null, ["register:0:8"]]
- 00a06350 bytes 00013fd6
- 00a063d0 ["INT_ADD", "register:40f0:8", ["const:a063d0:8", "const:4:8"]]
- 00a063d0 ["CALL", null, ["callee:00a878a0:8"]]
- 00a063d0 bytes 5ef80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b1fecf1fd6b91ebd32c026af7a6c307"></a>

### [`00a06bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06bd4.md) → [`00a09d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09d6c.md) FUN_00a09d6c

採用 · 移動量 `+0x3198` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a09d90",
      "incomplete_value": false,
      "site": "00a09d90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c90000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a06bf8",
      "incomplete_value": false,
      "site": "00a06bf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8c000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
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
      "00a09d90",
      "DATA",
      [
        "storage",
        "00c8c5d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a09d90",
      "DATA",
      [
        "storage",
        "00c902f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a06be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06bd4.md#insn-00a06be8) · [`00a06bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06bd4.md#insn-00a06bf0) · [`00a06bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06bd4.md#insn-00a06bf4)
- 新版 [`00a09d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09d6c.md#insn-00a09d80) · [`00a09d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09d6c.md#insn-00a09d88) · [`00a09d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09d6c.md#insn-00a09d8c)

~~~diff
- 00a06be8 ["INT_ADD", "register:40f0:8", ["const:a06be8:8", "const:4:8"]]
- 00a06be8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a09d80 ["INT_ADD", "register:40f0:8", ["const:a09d80:8", "const:4:8"]]
+ 00a09d80 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a06be8 bytes 76490994
+ 00a09d80 bytes 584b0994
- 00a06bf0 ["COPY", "register:4040:8", ["const:c8c000:8"]]
+ 00a09d88 ["COPY", "register:4040:8", ["const:c90000:8"]]
- 00a06bf0 bytes 281400d0
+ 00a09d88 bytes 281400f0
- 00a06bf4 ["COPY", "tmp:0:8", ["const:5d0:8"]]
- 00a06bf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a06bf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a06bf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a09d8c ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 00a09d8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a09d8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a09d8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a06bf4 bytes 08411791
+ 00a09d8c bytes 08c10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ed3caa69ffe3dbabd410fb69bdf419"></a>

### [`00a06c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06c24.md) → [`00a09dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09dbc.md) FUN_00a09dbc

採用 · 移動量 `+0x3198` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`009fbf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fbf34.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`009ff048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ff/009ff048.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 75.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a09ddc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a06c44",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a09de8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a06c50",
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
      "00a09ddc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a09de8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a09e04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009fbf34"
      ]
    ]
  ],
  "added": [
    [
      "00a09ddc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a09de8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a09e04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009ff048"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a06c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06c24.md#insn-00a06c44) · [`00a06c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06c24.md#insn-00a06c50) · [`00a06c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06c24.md#insn-00a06c34)
- 新版 [`00a09ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09dbc.md#insn-00a09ddc) · [`00a09de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09dbc.md#insn-00a09de8) · [`00a09dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09dbc.md#insn-00a09dcc)

~~~diff
- 00a06c44 ["INT_ADD", "register:40f0:8", ["const:a06c44:8", "const:4:8"]]
- 00a06c44 ["CALL", null, ["ram:47b064:8"]]
+ 00a09ddc ["INT_ADD", "register:40f0:8", ["const:a09ddc:8", "const:4:8"]]
+ 00a09ddc ["CALL", null, ["ram:47d294:8"]]
- 00a06c44 bytes 08d1e997
+ 00a09ddc bytes 2ecde997
- 00a06c50 ["INT_ADD", "register:40f0:8", ["const:a06c50:8", "const:4:8"]]
- 00a06c50 ["CALL", null, ["ram:47b064:8"]]
+ 00a09de8 ["INT_ADD", "register:40f0:8", ["const:a09de8:8", "const:4:8"]]
+ 00a09de8 ["CALL", null, ["ram:47d294:8"]]
- 00a06c50 bytes 05d1e997
+ 00a09de8 bytes 2bcde997
- 00a06c34 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
+ 00a09dcc ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00a06c34 bytes 80010054
+ 00a09dcc bytes 80010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64f2eeac339ee21772c52f50144ecaef"></a>

### [`00a06db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06db8.md) → [`00a09f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09f50.md) _INIT_206

採用 · 移動量 `+0x3198` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.71% / 新版 75.71%

CFGの説明率　旧版 42.42% / 新版 32.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06de8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06dfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a06e00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a06de8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a06df4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a06dfc",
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
      "00a09f80",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a09f8c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a09f94",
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

- 旧版 [`00a06de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06db8.md#insn-00a06de8) · [`00a06dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06db8.md#insn-00a06dfc) · [`00a06e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06db8.md#insn-00a06e00)

~~~diff
- 00a06de8 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a06de8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a06de8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a06de8 bytes a9831ff8
- 00a06dfc ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00a06dfc ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00a06dfc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00a06dfc bytes ea130278
- 00a06e00 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00a06e00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a06e00 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16fcf59f5840bb2657bd342a258142ff"></a>

### [`00a07148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07148.md) → [`00a0a2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a2e0.md) FUN_00a0a2e0

採用 · 移動量 `+0x3198` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 15件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 15件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 65.67% / 新版 65.67%

CFGの説明率　旧版 21.52% / 新版 20.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 16件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07174"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a0717c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07194"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a07174",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a0717c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a07180",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ],
  "added": [
    [
      "00a0a30c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f8]",
        null,
        null
      ]
    ],
    [
      "00a0a314",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00a0a318",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a07174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07148.md#insn-00a07174) · [`00a0717c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07148.md#insn-00a0717c) · [`00a07194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07148.md#insn-00a07194)

~~~diff
- 00a07174 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00a07174 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a07174 bytes e80700f9
- 00a0717c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a0717c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00a0717c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a0717c bytes a8031ff8
- 00a07194 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00a07194 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a07194 bytes e81f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91154c78cf68131d3d7a7ddd920307dd"></a>

### [`00a075dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md) → [`00a0a774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a774.md) FUN_00a0a774

採用 · 移動量 `+0x3198` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 8件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 8件 [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`00599fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599fec.md) [`00599ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ff8.md) [`0059a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a004.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a0771c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a0a8b4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00a0767c",
      "incomplete_value": true,
      "site": "00a07680",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:8:8"
          ],
          [
            "leaf",
            "const:48:8"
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
      "unmatched:00a0771c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0a8d0"
      ]
    ]
  ],
  "added": [
    [
      "00a0a8b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0a8d0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a07680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a07680) · [`00a076d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a076d8) · [`00a076e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a076e8)
- 新版 [`00a0a818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a774.md#insn-00a0a818) · [`00a0a870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a774.md#insn-00a0a870) · [`00a0a880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a774.md#insn-00a0a880)

~~~diff
- 00a07680 ["INT_ADD", "register:40f0:8", ["const:a07680:8", "const:4:8"]]
- 00a07680 ["CALL", null, ["callee:00599fec:8"]]
+ 00a0a818 ["INT_ADD", "register:40f0:8", ["const:a0a818:8", "const:4:8"]]
+ 00a0a818 ["CALL", null, ["callee:00599fec:8"]]
- 00a07680 bytes cf41ee97
+ 00a0a818 bytes f53dee97
- 00a076d8 ["INT_ADD", "register:40f0:8", ["const:a076d8:8", "const:4:8"]]
- 00a076d8 ["CALL", null, ["callee:0059a02c:8"]]
+ 00a0a870 ["INT_ADD", "register:40f0:8", ["const:a0a870:8", "const:4:8"]]
+ 00a0a870 ["CALL", null, ["callee:0059a02c:8"]]
- 00a076d8 bytes c941ee97
+ 00a0a870 bytes ef3dee97
- 00a076e8 ["INT_ADD", "register:40f0:8", ["const:a076e8:8", "const:4:8"]]
- 00a076e8 ["CALL", null, ["callee:00599fec:8"]]
+ 00a0a880 ["INT_ADD", "register:40f0:8", ["const:a0a880:8", "const:4:8"]]
+ 00a0a880 ["CALL", null, ["callee:00599fec:8"]]
- 00a076e8 bytes b541ee97
+ 00a0a880 bytes db3dee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be20efa373a6bacd7fee1ebabf6b0915"></a>

### [`00a0773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md) → [`00a0a8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a8d4.md) FUN_00a0a8d4

採用 · 移動量 `+0x3198` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00a075dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md) · 呼出先 9件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)
- 新版 呼出元 2件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`00a0a774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a774.md) · 呼出先 9件 [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`00599fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599fec.md) [`00599ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ff8.md) [`0059a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a004.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.68% / 新版 74.68%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07740"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07740"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07744"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a07740",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a07744",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a07748",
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
      "00a0a8d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00a0a8dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00a0a8e0",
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

- 旧版 [`00a07740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a07740) · [`00a07744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a07744) · [`00a07748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a07748)

~~~diff
- 00a07740 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a07740 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a07740 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 00a07740 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a07740 bytes fd7b0da9
- 00a07744 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:e0:8"]]
- 00a07744 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00a07744 bytes f57300f9
- 00a07748 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a07748 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a07748 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00a07748 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a07748 bytes f44f0fa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5797de8450648add6f37acde76eec12a"></a>

### [`00a07878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md) → [`00a0aa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aa10.md) FUN_00a0aa10

採用 · 移動量 `+0x3198` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007f0da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0da4.md) · 呼出先 4件 [`0071c874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c874.md) [`00733098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/00733098.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008d4914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4914.md)
- 新版 呼出元 1件 [`007f3414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3414.md) · 呼出先 4件 [`0071ea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071ea18.md) [`007351b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/007351b4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008d70f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d7/008d70f8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 80.39% / 新版 80.39%

CFGの説明率　旧版 36.84% / 新版 36.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a078fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07900"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a0790c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a07900",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0aab0"
      ]
    ],
    [
      "unmatched:00a0790c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0aa88"
      ]
    ],
    [
      "00a0aac0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071c874"
      ]
    ]
  ],
  "added": [
    [
      "00a0aa98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0aab0"
      ]
    ],
    [
      "00a0aaa4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0aa88"
      ]
    ],
    [
      "00a0aac0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071ea18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a078ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a078ac) · [`00a078cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a078cc) · [`00a078fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a078fc)
- 新版 [`00a0aa44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aa10.md#insn-00a0aa44) · [`00a0aa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aa10.md#insn-00a0aa64)

~~~diff
- 00a078ac ["INT_ADD", "register:40f0:8", ["const:a078ac:8", "const:4:8"]]
- 00a078ac ["CALL", null, ["callee:008d70f8:8"]]
+ 00a0aa44 ["INT_ADD", "register:40f0:8", ["const:a0aa44:8", "const:4:8"]]
+ 00a0aa44 ["CALL", null, ["callee:008d70f8:8"]]
- 00a078ac bytes 1a34fb97
+ 00a0aa44 bytes ad31fb97
- 00a078cc ["INT_ADD", "register:40f0:8", ["const:a078cc:8", "const:4:8"]]
- 00a078cc ["CALL", null, ["callee:008d70f8:8"]]
+ 00a0aa64 ["INT_ADD", "register:40f0:8", ["const:a0aa64:8", "const:4:8"]]
+ 00a0aa64 ["CALL", null, ["callee:008d70f8:8"]]
- 00a078cc bytes 1234fb97
+ 00a0aa64 bytes a531fb97
- 00a078fc ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00a078fc ["COPY", "tmp:1:1", ["tmp:0:1"]]
- 00a078fc ["COPY", "tmp:2:1", ["const:0:1"]]
- 00a078fc ["INT_AND", "tmp:3:1", ["tmp:2:1", "const:8:1"]]
- 00a078fc bytes 60a14d7a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70f5b677a9728c80277c8299e1019070"></a>

### [`00a07a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md) → [`00a0ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0ac2c.md) FUN_00a0ac2c

採用 · 移動量 `+0x3198` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007f041c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f041c.md) · 呼出先 11件 [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00803de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md) [`00803e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md) [`00803e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e74.md) [`00803f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803f68.md)
- 新版 呼出元 2件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007f2a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f2/007f2a8c.md) · 呼出先 11件 [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`00806468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806468.md) [`008064c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008064c8.md) [`008064f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008064f4.md) [`008065e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008065e8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 42.42% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07b2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a0acc4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a0ac54",
      "incomplete_value": true,
      "site": "00a0ac58",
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
            "const:2358:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a07abc",
      "incomplete_value": true,
      "site": "00a07ac0",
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
            "const:2350:8"
          ]
        ]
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
      "unmatched:00a07ae4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00803f68"
      ]
    ],
    [
      "unmatched:00a07aec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00803fdc"
      ]
    ],
    [
      "unmatched:00a07b04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ]
  ],
  "added": [
    [
      "00a0ac7c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008065e8"
      ]
    ],
    [
      "00a0ac84",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0080665c"
      ]
    ],
    [
      "00a0ac9c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6a520"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a07ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md#insn-00a07ac0) · [`00a07ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md#insn-00a07ae4) · [`00a07aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md#insn-00a07aec)
- 新版 [`00a0ac58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0ac2c.md#insn-00a0ac58)

~~~diff
- 00a07ac0 ["INT_ADD", "register:40f0:8", ["const:a07ac0:8", "const:4:8"]]
- 00a07ac0 ["CALL", null, ["callee:00b43060:8"]]
+ 00a0ac58 ["INT_ADD", "register:40f0:8", ["const:a0ac58:8", "const:4:8"]]
+ 00a0ac58 ["CALL", null, ["callee:00b43060:8"]]
- 00a07ac0 bytes 19df0494
+ 00a0ac58 bytes 02e10494
- 00a07ae4 ["INT_ADD", "register:40f0:8", ["const:a07ae4:8", "const:4:8"]]
- 00a07ae4 ["CALL", null, ["ram:803f68:8"]]
- 00a07ae4 bytes 21f1f797
- 00a07aec ["INT_ADD", "register:40f0:8", ["const:a07aec:8", "const:4:8"]]
- 00a07aec ["CALL", null, ["ram:803fdc:8"]]
- 00a07aec bytes 3cf1f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4d15524945bbfc54c5c62cfd3f1450c"></a>

### [`00a07bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md) → [`00a0ad50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0ad50.md) FUN_00a0ad50

採用 · 移動量 `+0x3198` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a88184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88184.md) · 呼出先 7件 [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)
- 新版 呼出元 1件 [`00a8b4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b4dc.md) · 呼出先 7件 [`00599c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md) [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`00599fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599fec.md) [`00599ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ff8.md) [`0059a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a004.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.72% / 新版 84.72%

CFGの説明率　旧版 33.33% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07bf4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a0ad8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07c68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a07bf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a07c6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0ae44"
      ]
    ]
  ],
  "added": [
    [
      "00a0ad8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00a0ae04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a0ae44"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a07bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07bf4) · [`00a07c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07c48) · [`00a07c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07c68)
- 新版 [`00a0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0ad50.md#insn-00a0ade0)

~~~diff
- 00a07bf4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a07bf4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00a07bf4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a07bf4 bytes a8831ef8
- 00a07c48 ["INT_ADD", "register:40f0:8", ["const:a07c48:8", "const:4:8"]]
- 00a07c48 ["CALL", null, ["callee:00599d18:8"]]
+ 00a0ade0 ["INT_ADD", "register:40f0:8", ["const:a0ade0:8", "const:4:8"]]
+ 00a0ade0 ["CALL", null, ["callee:00599d18:8"]]
- 00a07c48 bytes a83fee97
+ 00a0ade0 bytes ce3bee97
- 00a07c68 ["COPY", "register:100:1", ["const:0:1"]]
- 00a07c68 ["COPY", "register:101:1", ["const:0:1"]]
- 00a07c68 ["COPY", "register:102:1", ["const:1:1"]]
- 00a07c68 ["COPY", "register:103:1", ["const:1:1"]]
- 00a07c68 bytes 0020611e
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc40e4bcf4bdf61fca05a580daa91e80"></a>

### [`00a07d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md) → [`00a0aea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aea8.md) FUN_00a0aea8

採用 · 移動量 `+0x3198` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 2件 [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00a07d20",
      "incomplete_value": true,
      "site": "00a07d28",
      "value": [
        "live",
        "register:4008:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a0aec8",
      "incomplete_value": true,
      "site": "00a0aecc",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00a07d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md#insn-00a07d28) · [`00a07d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md#insn-00a07d34)
- 新版 [`00a0aec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aea8.md#insn-00a0aec0) · [`00a0aecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aea8.md#insn-00a0aecc)

~~~diff
- 00a07d28 ["INT_ADD", "register:40f0:8", ["const:a07d28:8", "const:4:8"]]
- 00a07d28 ["CALL", null, ["callee:00482778:8"]]
+ 00a0aec0 ["INT_ADD", "register:40f0:8", ["const:a0aec0:8", "const:4:8"]]
+ 00a0aec0 ["CALL", null, ["callee:00482778:8"]]
- 00a07d28 bytes 08e2e997
+ 00a0aec0 bytes 2edee997
- 00a07d34 ["INT_ADD", "register:40f0:8", ["const:a07d34:8", "const:4:8"]]
- 00a07d34 ["CALL", null, ["callee:004826b8:8"]]
+ 00a0aecc ["INT_ADD", "register:40f0:8", ["const:a0aecc:8", "const:4:8"]]
+ 00a0aecc ["CALL", null, ["callee:004826b8:8"]]
- 00a07d34 bytes d5e1e997
+ 00a0aecc bytes fbdde997
~~~


<a id="compare-e7043ef3347f6d55aa4497ca2dc69b37"></a>

### [`00a07d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d60.md) → [`00a0aef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aef8.md) FUN_00a0aef8

採用 · 移動量 `+0x3198` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00a07148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07148.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00a0a2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0a2e0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00a0af04",
      "incomplete_value": false,
      "site": "00a0af08",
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
      "definition_site": "00a07d6c",
      "incomplete_value": false,
      "site": "00a07d70",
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
      "00a0af04",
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
      "00a0af04",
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

- 旧版 [`00a07d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d60.md#insn-00a07d70) · [`00a07d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d60.md#insn-00a07d68) · [`00a07d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d60.md#insn-00a07d6c)
- 新版 [`00a0af08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aef8.md#insn-00a0af08) · [`00a0af00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aef8.md#insn-00a0af00) · [`00a0af04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0aef8.md#insn-00a0af04)

~~~diff
- 00a07d70 ["INT_ADD", "register:40f0:8", ["const:a07d70:8", "const:4:8"]]
- 00a07d70 ["CALL", null, ["callee:0043dd18:8"]]
+ 00a0af08 ["INT_ADD", "register:40f0:8", ["const:a0af08:8", "const:4:8"]]
+ 00a0af08 ["CALL", null, ["callee:0043dd18:8"]]
- 00a07d70 bytes 5ecfe897
+ 00a0af08 bytes 84cbe897
- 00a07d68 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00a0af00 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00a07d68 bytes 80c5ff90
+ 00a0af00 bytes 60c5ffd0
- 00a07d6c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00a07d6c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00a07d6c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00a07d6c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00a0af04 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00a0af04 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00a0af04 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00a0af04 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00a07d6c bytes 001c3f91
+ 00a0af04 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-596eab7d0886211e9c832c02729a9ddd"></a>

### [`00a07d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d74.md) → [`00a0af0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0a/00a0af0c.md) _INIT_207

採用 · 移動量 `+0x3198` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.92% / 新版 81.92%

CFGの説明率　旧版 61.76% / 新版 55.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07da4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07dcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a07df0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a07da4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a07db0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a07dcc",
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
      "00a0af3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a0af48",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a0af64",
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

- 旧版 [`00a07da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d74.md#insn-00a07da4) · [`00a07dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d74.md#insn-00a07dcc) · [`00a07df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d74.md#insn-00a07df0)

~~~diff
- 00a07da4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a07da4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a07da4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a07da4 bytes a9831ff8
- 00a07dcc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00a07dcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a07dcc bytes e013813c
- 00a07df0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00a07df0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a07df0 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-608b337563a54bd9d25a9032f2697b77"></a>

### [`00a15de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a15/00a15de8.md) → [`00a18f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a18/00a18f90.md) FUN_00a18f90

採用 · 移動量 `+0x31a8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b202ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b202ac.md) · 呼出先 14件 [`004817a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004817a0.md) [`004817d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004817d0.md) [`0048241c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/0048241c.md) [`00482920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482920.md) [`00482950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482950.md)
- 新版 呼出元 1件 [`00b23be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b23/00b23be0.md) · 呼出先 14件 [`004839d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004839d0.md) [`00483a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483a00.md) [`0048464c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/0048464c.md) [`00484b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484b50.md) [`00484b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484b80.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 34.25% / 新版 40.98%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a15e0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a15e34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a15f08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a15e0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a15e10",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "004839d0"
      ]
    ],
    [
      "unmatched:00a15e20",
      "READ",
      [
        "storage",
        "002a15c0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a18fb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a18fb8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "004839d0"
      ]
    ],
    [
      "00a18fc8",
      "READ",
      [
        "storage",
        "002a2240",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a15e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a15/00a15de8.md#insn-00a15e0c) · [`00a15e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a15/00a15de8.md#insn-00a15e10) · [`00a15e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a15/00a15de8.md#insn-00a15e34)

~~~diff
- 00a15e0c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a15e0c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a15e0c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a15e0c bytes a8831ff8
- 00a15e10 ["INT_ADD", "register:40f0:8", ["const:a15e10:8", "const:4:8"]]
- 00a15e10 ["CALL", null, ["callee:004839d0:8"]]
- 00a15e10 bytes 64aee997
- 00a15e34 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a15e34 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:11:8"]]
- 00a15e34 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a15e34 bytes e91301f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a7b442459fbe771f9462dc680653ada"></a>

### [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) → [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md) FUN_00a1ebb4

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 127件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) [`0045cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md) [`0045dd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md) [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) · 呼出先 3件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 127件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`0045d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md) [`0045eea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md) [`0045ff54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045ff54.md) [`0059bc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md) · 呼出先 3件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00a1ebe8",
      "incomplete_value": true,
      "site": "00a1ebe8",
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
                "const:240:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a1ba40",
      "incomplete_value": true,
      "site": "00a1ba40",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:5c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a1ebf4",
      "value": [
        "leaf",
        "ram:a1929c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a1ba4c",
      "value": [
        "leaf",
        "ram:a160f4:8"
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
      "00a1ebd4",
      "READ",
      [
        "storage",
        "002a15c0",
        null,
        "string"
      ]
    ],
    [
      "00a1ebf4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a160f4"
      ]
    ]
  ],
  "added": [
    [
      "00a1ebd4",
      "READ",
      [
        "storage",
        "002a2240",
        null,
        "string"
      ]
    ],
    [
      "00a1ebf4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a1929c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a1ba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md#insn-00a1ba4c) · [`00a1ba20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md#insn-00a1ba20) · [`00a1ba24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md#insn-00a1ba24)
- 新版 [`00a1ebf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md#insn-00a1ebf4) · [`00a1ebc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md#insn-00a1ebc8) · [`00a1ebcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md#insn-00a1ebcc)

~~~diff
- 00a1ba4c ["INT_ADD", "register:40f0:8", ["const:a1ba4c:8", "const:4:8"]]
- 00a1ba4c ["CALL", null, ["ram:a160f4:8"]]
+ 00a1ebf4 ["INT_ADD", "register:40f0:8", ["const:a1ebf4:8", "const:4:8"]]
+ 00a1ebf4 ["CALL", null, ["ram:a1929c:8"]]
- 00a1ba4c bytes aae9ff97
+ 00a1ebf4 bytes aae9ff97
- 00a1ba20 ["COPY", "register:4048:8", ["const:2a1000:8"]]
+ 00a1ebc8 ["COPY", "register:4048:8", ["const:2a2000:8"]]
- 00a1ba20 bytes 29c4ffd0
+ 00a1ebc8 bytes 29c4ff90
- 00a1ba24 ["COPY", "tmp:0:8", ["const:5c0:8"]]
- 00a1ba24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00a1ba24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00a1ba24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00a1ebcc ["COPY", "tmp:0:8", ["const:240:8"]]
+ 00a1ebcc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00a1ebcc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00a1ebcc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00a1ba24 bytes 29011791
+ 00a1ebcc bytes 29010991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e228aeff619bb3fc4a33e1c5b5d495f2"></a>

### [`00a27180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27180.md) → [`00a2a328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a328.md) FUN_00a2a328

採用 · 移動量 `+0x31a8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) [`00a4c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4c/00a4c458.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00a2a334",
      "incomplete_value": false,
      "site": "00a2a338",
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
      "definition_site": "00a2718c",
      "incomplete_value": false,
      "site": "00a27190",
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
      "00a2a334",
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
      "00a2a334",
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

- 旧版 [`00a27190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27180.md#insn-00a27190) · [`00a27188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27180.md#insn-00a27188) · [`00a2718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27180.md#insn-00a2718c)
- 新版 [`00a2a338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a328.md#insn-00a2a338) · [`00a2a330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a328.md#insn-00a2a330) · [`00a2a334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a328.md#insn-00a2a334)

~~~diff
- 00a27190 ["INT_ADD", "register:40f0:8", ["const:a27190:8", "const:4:8"]]
- 00a27190 ["CALL", null, ["callee:0043dd18:8"]]
+ 00a2a338 ["INT_ADD", "register:40f0:8", ["const:a2a338:8", "const:4:8"]]
+ 00a2a338 ["CALL", null, ["callee:0043dd18:8"]]
- 00a27190 bytes 5652e897
+ 00a2a338 bytes 784ee897
- 00a27188 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00a2a330 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00a27188 bytes 80c4ff90
+ 00a2a330 bytes 60c4ffd0
- 00a2718c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00a2718c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00a2718c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00a2718c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00a2a334 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00a2a334 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00a2a334 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00a2a334 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00a2718c bytes 001c3f91
+ 00a2a334 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dc77c1ca4b41c1b42c9a842cb0bb48c"></a>

### [`00a27194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27194.md) → [`00a2a33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a33c.md) _INIT_208

採用 · 移動量 `+0x31a8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 52.54% / 新版 52.54%

CFGの説明率　旧版 80.00% / 新版 63.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a271c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a271d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a271dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a271c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a271d0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a271d8",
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
      "00a2a36c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a2a378",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a2a380",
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

- 旧版 [`00a271c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27194.md#insn-00a271c4) · [`00a271d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27194.md#insn-00a271d8) · [`00a271dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27194.md#insn-00a271dc)

~~~diff
- 00a271c4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a271c4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a271c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a271c4 bytes a9831ff8
- 00a271d8 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00a271d8 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00a271d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00a271d8 bytes ea130278
- 00a271dc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00a271dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a271dc bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fcbf67cd59c24a32c3f5d57a9ef2736"></a>

### [`00a2bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md) → [`00a2ed6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2e/00a2ed6c.md) FUN_00a2ed6c

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 14件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 92.13% / 新版 92.13%

CFGの説明率　旧版 25.00% / 新版 23.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2be3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2c0b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2c0bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a2bc2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2eeac"
      ]
    ],
    [
      "unmatched:00a2bc8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2ee4c"
      ]
    ],
    [
      "unmatched:00a2bd30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f094"
      ]
    ]
  ],
  "added": [
    [
      "00a2edd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2eeac"
      ]
    ],
    [
      "00a2ee38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2ee4c"
      ]
    ],
    [
      "00a2eedc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f094"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a2bc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bc2c) · [`00a2bc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bc8c) · [`00a2bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bd30)

~~~diff
- 00a2bc2c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00a2bc2c ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00a2bc2c bytes ab060054
- 00a2bc8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a2bc8c ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00a2bc8c bytes a80000b5
- 00a2bd30 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00a2bd30 ["CBRANCH", null, ["local:b45:8", "tmp:0:1"]]
- 00a2bd30 bytes cb0d0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-642929ee6dba2a4aca3ea4b2e3c9e079"></a>

### [`00a2c11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md) → [`00a2f2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f2c8.md) FUN_00a2f2c8

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 14件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.38% / 新版 90.38%

CFGの説明率　旧版 26.02% / 新版 26.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 4件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2c2f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2c378"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2c380"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a2c1f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f3c8"
      ]
    ],
    [
      "unmatched:00a2c24c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f340"
      ]
    ],
    [
      "unmatched:00a2c3a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f558"
      ]
    ]
  ],
  "added": [
    [
      "00a2f3a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f3c8"
      ]
    ],
    [
      "00a2f3f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f340"
      ]
    ],
    [
      "00a2f54c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a2f558"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a2c174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c174) · [`00a2c1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c1c8) · [`00a2c1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c1f8)
- 新版 [`00a2f320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f2c8.md#insn-00a2f320) · [`00a2f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f2c8.md#insn-00a2f374)

~~~diff
- 00a2c174 ["INT_ADD", "register:40f0:8", ["const:a2c174:8", "const:4:8"]]
- 00a2c174 ["CALL", null, ["callee:00678ea4:8"]]
+ 00a2f320 ["INT_ADD", "register:40f0:8", ["const:a2f320:8", "const:4:8"]]
+ 00a2f320 ["CALL", null, ["callee:00678ea4:8"]]
- 00a2c174 bytes 3b2bf197
+ 00a2f320 bytes e126f197
- 00a2c1c8 ["INT_ADD", "register:40f0:8", ["const:a2c1c8:8", "const:4:8"]]
- 00a2c1c8 ["CALL", null, ["callee:00482718:8"]]
+ 00a2f374 ["INT_ADD", "register:40f0:8", ["const:a2f374:8", "const:4:8"]]
+ 00a2f374 ["CALL", null, ["callee:00482718:8"]]
- 00a2c1c8 bytes c850e997
+ 00a2f374 bytes e94ce997
- 00a2c1f8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a2c1f8 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
- 00a2c1f8 bytes 280100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-819a31bb1da143901fa0c89237253267"></a>

### [`00a2ef04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md) → [`00a320b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a320b0.md) FUN_00a320b0

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 6件 [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.00% / 新版 86.00%

CFGの説明率　旧版 42.11% / 新版 47.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2ef1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2ef1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2ef34"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a2ef1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a2ef34",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a2ef88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a32104"
      ]
    ]
  ],
  "added": [
    [
      "00a320c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00a320e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00a32134",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a32104"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a2ef1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef1c) · [`00a2ef34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef34) · [`00a2ef88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef88)

~~~diff
- 00a2ef1c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a2ef1c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a2ef1c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00a2ef1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a2ef1c bytes f44f08a9
- 00a2ef34 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a2ef34 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a2ef34 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a2ef34 bytes a8831ff8
- 00a2ef88 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00a2ef88 bytes 80feff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1a389ed8a16a60dd4a3319e76d8ae57"></a>

### [`00a2fea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fea4.md) → [`00a33050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a33050.md) FUN_00a33050

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a2fd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fd78.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00a32f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32f24.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 80.95% / 新版 82.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a2ff2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30024"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a330d8"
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
      "unmatched:00a2ff2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a330c8"
      ]
    ],
    [
      "unmatched:00a30024",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a331e0"
      ]
    ]
  ],
  "added": [
    [
      "00a330d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a330c8"
      ]
    ],
    [
      "00a331d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a331e0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a2ff2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fea4.md#insn-00a2ff2c) · [`00a30024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fea4.md#insn-00a30024)
- 新版 [`00a330d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a33050.md#insn-00a330d8)

~~~diff
- 00a2ff2c ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
- 00a2ff2c bytes 80ffff54
- 00a30024 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00a30024 ["CBRANCH", null, ["local:b43:8", "tmp:0:1"]]
- 00a30024 bytes 8a000054
+ 00a330d8 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
+ 00a330d8 bytes 80ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b87eba9f0c14b2860f4bd7124158b919"></a>

### [`00a3004c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md) → [`00a331f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a331f8.md) FUN_00a331f8

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00a30170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30170.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00a3331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a3331c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.56% / 新版 83.56%

CFGの説明率　旧版 55.56% / 新版 57.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a3005c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a3005c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30070"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a3005c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a30070",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a300ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a332a8"
      ]
    ]
  ],
  "added": [
    [
      "00a33208",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00a3321c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00a33298",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a332a8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a3005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a3005c) · [`00a30070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a30070) · [`00a300dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a300dc)

~~~diff
- 00a3005c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a3005c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a3005c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00a3005c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a3005c bytes f44f05a9
- 00a30070 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a30070 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a30070 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a30070 bytes a8831ff8
- 00a300dc ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:10:8"]]
- 00a300dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00a300dc bytes 090800f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f319154a0fcdaadfc1a52c38cc95e9f5"></a>

### [`00a30170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30170.md) → [`00a3331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a3331c.md) FUN_00a3331c

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a3004c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00a331f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a331f8.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 99.06% / 新版 99.06%

CFGの説明率　旧版 80.00% / 新版 77.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 2件

アドレスに依存する影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a302a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00a3344c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": null,
    "old": {
      "definition_site": "00a30274",
      "incomplete_value": true,
      "site": "00a30280",
      "value": [
        "live",
        "register:4018:8"
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a302a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3345c"
      ]
    ]
  ],
  "added": [
    [
      "00a3344c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3345c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a302a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30170.md#insn-00a302a0) · [`00a301c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30170.md#insn-00a301c4)
- 新版 [`00a3344c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a3331c.md#insn-00a3344c) · [`00a33370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a3331c.md#insn-00a33370)

~~~diff
- 00a302a0 ["CBRANCH", null, ["local:b31:8", "register:101:1"]]
- 00a302a0 bytes 80000054
+ 00a3344c ["CBRANCH", null, ["local:b33:8", "register:101:1"]]
+ 00a3344c bytes 80000054
- 00a301c4 ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 00a301c4 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
+ 00a33370 ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
+ 00a33370 ["CBRANCH", null, ["local:b28:8", "tmp:0:1"]]
- 00a301c4 bytes 0b0600b4
+ 00a33370 bytes 0b0600b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24a31e6e3ba0d46e1890eb30624bc431"></a>

### [`00a30318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md) → [`00a334c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a334c4.md) FUN_00a334c4

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0086d620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d620.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0086fe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086fe10.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 81.00% / 新版 81.00%

CFGの説明率　旧版 30.91% / 新版 30.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `unresolved_branch_alignment` 17件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30384"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30464"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a304c8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a30340",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a336e8"
      ]
    ],
    [
      "unmatched:00a3036c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a33550"
      ]
    ],
    [
      "unmatched:00a30374",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3357c"
      ]
    ]
  ],
  "added": [
    [
      "00a334ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a336e8"
      ]
    ],
    [
      "00a33518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a33550"
      ]
    ],
    [
      "00a33520",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3357c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a30340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a30340) · [`00a30368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a30368) · [`00a3036c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a3036c)

~~~diff
- 00a30340 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a30340 ["CBRANCH", null, ["local:b48:8", "tmp:0:1"]]
- 00a30340 bytes e80f00b4
- 00a30368 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a30368 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00a30368 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a30368 ["COPY", "register:40b0:8", ["tmp:0:8"]]
- 00a30368 bytes 3601889a
- 00a3036c ["INT_EQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
- 00a3036c ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00a3036c bytes d60100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ff7ccb5009dbf40c5917bbef98923bb"></a>

### [`00a30638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30638.md) → [`00a337e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a337e4.md) FUN_00a337e4

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md) [`00a6779c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a6779c.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 3件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) [`00a6a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6a520.md) [`00a6abec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6abec.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "00a337f0",
      "incomplete_value": false,
      "site": "00a337f4",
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
      "definition_site": "00a30644",
      "incomplete_value": false,
      "site": "00a30648",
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
      "00a337f0",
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
      "00a337f0",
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

- 旧版 [`00a30648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30638.md#insn-00a30648) · [`00a30640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30638.md#insn-00a30640) · [`00a30644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30638.md#insn-00a30644)
- 新版 [`00a337f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a337e4.md#insn-00a337f4) · [`00a337ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a337e4.md#insn-00a337ec) · [`00a337f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a337e4.md#insn-00a337f0)

~~~diff
- 00a30648 ["INT_ADD", "register:40f0:8", ["const:a30648:8", "const:4:8"]]
- 00a30648 ["CALL", null, ["callee:00444ed0:8"]]
+ 00a337f4 ["INT_ADD", "register:40f0:8", ["const:a337f4:8", "const:4:8"]]
+ 00a337f4 ["CALL", null, ["callee:00444ed0:8"]]
- 00a30648 bytes 9649e897
+ 00a337f4 bytes b745e897
- 00a30640 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00a337ec ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00a30640 bytes 20c4fff0
+ 00a337ec bytes 20c4ffb0
- 00a30644 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00a30644 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00a30644 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00a30644 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00a337f0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00a337f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00a337f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00a337f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00a30644 bytes 001c3f91
+ 00a337f0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64d448c7f5ec2f0dbe6184bced6ada1c"></a>

### [`00a3064c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3064c.md) → [`00a337f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a337f8.md) _INIT_209

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.40% / 新版 77.40%

CFGの説明率　旧版 68.42% / 新版 74.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a3067c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30690"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30694"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a3067c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a30688",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a30690",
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
      "00a33828",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a33834",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a3383c",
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

- 旧版 [`00a3067c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3064c.md#insn-00a3067c) · [`00a30690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3064c.md#insn-00a30690) · [`00a30694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3064c.md#insn-00a30694)

~~~diff
- 00a3067c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a3067c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a3067c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a3067c bytes a9831ff8
- 00a30690 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00a30690 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00a30690 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00a30690 bytes ea130278
- 00a30694 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00a30694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a30694 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e17566f9251bb0eabeed74c6190b73f8"></a>

### [`00a309dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a309dc.md) → [`00a33b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a33/00a33b88.md) FUN_00a33b88

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.45% / 新版 55.45%

CFGの説明率　旧版 23.33% / 新版 21.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 27件, `unresolved_call_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 42件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30a2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30a5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a30b2c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a30a2c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a30a2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a30a30",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086d9b0"
      ]
    ]
  ],
  "added": [
    [
      "00a33bd8",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00a33bd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "00a33bdc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086d9b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a30a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a309dc.md#insn-00a30a2c) · [`00a30a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a309dc.md#insn-00a30a5c) · [`00a30b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a309dc.md#insn-00a30b2c)

~~~diff
- 00a30a2c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00a30a2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a30a2c bytes e81f00f9
- 00a30a5c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:21:8"]]
- 00a30a5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a30a5c bytes e013823c
- 00a30b2c ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:20:8"]]
- 00a30b2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
- 00a30b2c bytes 142000b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa6bd48a23fca7d8cd22bd0c100bff86"></a>

### [`00a310cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md) → [`00a34278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a34278.md) FUN_00a34278

採用 · 移動量 `+0x31ac` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 6件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00597998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597998.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) · 呼出先 6件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00599bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bc8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.10% / 新版 66.10%

CFGの説明率　旧版 19.23% / 新版 35.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a310d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a310d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a310d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a310d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a310d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a310ec",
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
      "00a3427c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00a34280",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00a34298",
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

- 旧版 [`00a310d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a310d0) · [`00a310d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a310d4) · [`00a310ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a310ec)

~~~diff
- 00a310d0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a310d0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a310d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00a310d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a310d0 bytes fd7b05a9
- 00a310d4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a310d4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a310d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00a310d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a310d4 bytes f44f06a9
- 00a310ec ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00a310ec ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a310ec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a310ec bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f09c7af3739ab4b5178d79205bbf8f8"></a>

### [`00a31238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31238.md) → [`00a343e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a343e4.md) FUN_00a343e4

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00b2d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d764.md) · 呼出先 10件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) [`0077cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc8c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00b310a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b310a0.md) · 呼出先 10件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) [`0077eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eee0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.40% / 新版 99.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a344d0",
      "incomplete_value": false,
      "site": "00a344d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a31324",
      "incomplete_value": false,
      "site": "00a31328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bb000:8"
          ],
          [
            "leaf",
            "const:798:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a344d0",
      "PARAM",
      [
        "storage",
        "002bb798",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a344d0",
      "PARAM",
      [
        "storage",
        "002bc4ab",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a31328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31238.md#insn-00a31328) · [`00a312dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31238.md#insn-00a312dc) · [`00a312f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31238.md#insn-00a312f0)
- 新版 [`00a344d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a343e4.md#insn-00a344d4) · [`00a34488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a343e4.md#insn-00a34488) · [`00a3449c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a343e4.md#insn-00a3449c)

~~~diff
- 00a31328 ["INT_ADD", "register:40f0:8", ["const:a31328:8", "const:4:8"]]
- 00a31328 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00a344d4 ["INT_ADD", "register:40f0:8", ["const:a344d4:8", "const:4:8"]]
+ 00a344d4 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00a31328 bytes da9f0894
+ 00a344d4 bytes b7a10894
- 00a312dc ["INT_ADD", "register:40f0:8", ["const:a312dc:8", "const:4:8"]]
- 00a312dc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a34488 ["INT_ADD", "register:40f0:8", ["const:a34488:8", "const:4:8"]]
+ 00a34488 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a312dc bytes b99f0894
+ 00a34488 bytes 96a10894
- 00a312f0 ["INT_ADD", "register:40f0:8", ["const:a312f0:8", "const:4:8"]]
- 00a312f0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a3449c ["INT_ADD", "register:40f0:8", ["const:a3449c:8", "const:4:8"]]
+ 00a3449c ["CALL", null, ["callee:00c5cc50:8"]]
- 00a312f0 bytes 10a00894
+ 00a3449c bytes eda10894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2f97cfeb89b3f8c9988476fa515e1f4"></a>

### [`00a31504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31504.md) → [`00a346b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a346b0.md) FUN_00a346b0

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 9件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0077cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc8c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 2件 [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) · 呼出先 9件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md) [`0077eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eee0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.12% / 新版 90.12%

CFGの説明率　旧版 67.65% / 新版 62.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a315fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31600"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a347a8"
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
      "unmatched:00a31540",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3487c"
      ]
    ],
    [
      "unmatched:00a315a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a348c0"
      ]
    ],
    [
      "unmatched:00a315f0",
      "READ",
      [
        "storage",
        "002aebf9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a346ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3487c"
      ]
    ],
    [
      "00a34754",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a348c0"
      ]
    ],
    [
      "00a3479c",
      "READ",
      [
        "storage",
        "002af8b0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a31540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31504.md#insn-00a31540) · [`00a315a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31504.md#insn-00a315a8) · [`00a315fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31504.md#insn-00a315fc)

~~~diff
- 00a31540 ["CBRANCH", null, ["local:b25:8", "register:101:1"]]
- 00a31540 bytes 800c0054
- 00a315a8 ["CBRANCH", null, ["local:b29:8", "register:102:1"]]
- 00a315a8 bytes 620b0054
- 00a315fc ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:10:8"]]
- 00a315fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00a315fc bytes 681300b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25217d03adbe48f4e2bbb3113718c01d"></a>

### [`00a31804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31804.md) → [`00a349b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a349b0.md) FUN_00a349b0

採用 · 移動量 `+0x31ac` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d764.md) · 呼出先 11件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) [`0077cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077c/0077cc8c.md)
- 新版 呼出元 1件 [`00b310a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b310a0.md) · 呼出先 11件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) [`0077eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0077e/0077eee0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 87.18% / 新版 87.18%

CFGの説明率　旧版 52.11% / 新版 52.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 3件, `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31a60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31a60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31a64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a318b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a34c68"
      ]
    ],
    [
      "unmatched:00a31908",
      "PARAM",
      [
        "storage",
        "002bb798",
        null,
        "string"
      ]
    ],
    [
      "00a34bd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00a31af4"
      ]
    ]
  ],
  "added": [
    [
      "00a34a60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a34c68"
      ]
    ],
    [
      "00a34ab4",
      "PARAM",
      [
        "storage",
        "002bc4ab",
        null,
        "string"
      ]
    ],
    [
      "00a34bd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a34ca0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a318b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31804.md#insn-00a318b4) · [`00a3190c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31804.md#insn-00a3190c) · [`00a31a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31804.md#insn-00a31a18)
- 新版 [`00a34ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a349b0.md#insn-00a34ab8)

~~~diff
- 00a318b4 ["CBRANCH", null, ["local:b41:8", "register:102:1"]]
- 00a318b4 bytes 42100054
- 00a3190c ["INT_ADD", "register:40f0:8", ["const:a3190c:8", "const:4:8"]]
- 00a3190c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00a34ab8 ["INT_ADD", "register:40f0:8", ["const:a34ab8:8", "const:4:8"]]
+ 00a34ab8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00a3190c bytes 619e0894
+ 00a34ab8 bytes 3ea00894
- 00a31a18 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00a31a18 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00a31a18 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00a31a18 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00a31a18 bytes 1431899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1e0d0aefc26a0b16a2015c7a45ead60"></a>

### [`00a31bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31bf0.md) → [`00a34d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a34/00a34d9c.md) FUN_00a34d9c

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md)
- 新版 呼出元 2件 [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00490658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490658.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment

命令の説明率　旧版 91.63% / 新版 91.63%

CFGの説明率　旧版 78.46% / 新版 76.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `store_value` 1件, `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00a34eb8",
      "incomplete_value": true,
      "site": "00a34ec8",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:8b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a31d0c",
      "incomplete_value": true,
      "site": "00a31d1c",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:bf9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31c6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a31cb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a31c6c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a35040"
      ]
    ],
    [
      "unmatched:00a31cb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a35074"
      ]
    ],
    [
      "00a34eb8",
      "READ",
      [
        "storage",
        "002aebf9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a34e18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a35040"
      ]
    ],
    [
      "00a34e60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a35074"
      ]
    ],
    [
      "00a34eb8",
      "READ",
      [
        "storage",
        "002af8b0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a31c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31bf0.md#insn-00a31c6c) · [`00a31cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31bf0.md#insn-00a31cb4) · [`00a31da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31bf0.md#insn-00a31da8)

~~~diff
- 00a31c6c ["CBRANCH", null, ["local:b35:8", "register:101:1"]]
- 00a31c6c bytes 40110054
- 00a31cb4 ["CBRANCH", null, ["local:b37:8", "register:102:1"]]
- 00a31cb4 bytes a2100054
- 00a31da8 ["CBRANCH", null, ["local:b19:8", "register:102:1"]]
- 00a31da8 bytes 62000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b16aee621850c499fb57f4f5db8f6fb"></a>

### [`00a31ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31ff8.md) → [`00a351a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a35/00a351a4.md) _INIT_210

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 30.00% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a32028"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a32050"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a32074"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a32028",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a32034",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a32050",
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
      "00a351d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a351e0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a351fc",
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

- 旧版 [`00a32028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31ff8.md#insn-00a32028) · [`00a32050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31ff8.md#insn-00a32050) · [`00a32074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a31ff8.md#insn-00a32074)

~~~diff
- 00a32028 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a32028 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a32028 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a32028 bytes a9831ff8
- 00a32050 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00a32050 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a32050 bytes e013813c
- 00a32074 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00a32074 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a32074 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8f8cacd431f4faf79660c2751d83e1c"></a>

### [`00a32390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32390.md) → [`00a3553c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a35/00a3553c.md) FUN_00a3553c

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.06% / 新版 68.06%

CFGの説明率　旧版 44.67% / 新版 44.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 1件, `store_value` 4件, `unresolved_branch_alignment` 23件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 46件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a323e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a32414"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a3252c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a323e0",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a323e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a323e4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086e200"
      ]
    ]
  ],
  "added": [
    [
      "00a3558c",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00a3558c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "00a35590",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086e200"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a323e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32390.md#insn-00a323e0) · [`00a32414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32390.md#insn-00a32414) · [`00a3252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32390.md#insn-00a3252c)

~~~diff
- 00a323e0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:a8:8"]]
- 00a323e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a323e0 bytes e85700f9
- 00a32414 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:89:8"]]
- 00a32414 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a32414 bytes e093883c
- 00a3252c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00a3252c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a3252c bytes e81f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a4143fb43ba7d889955ab121f997966"></a>

### [`00a32ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md) → [`00a36078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36078.md) FUN_00a36078

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 11件 [`005e12a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e12a8.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00626e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/00626e34.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) · 呼出先 1件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md)
- 新版 呼出元 11件 [`005e34d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e3/005e34d4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`00628e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00628/00628e78.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`00712870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00712/00712870.md) · 呼出先 1件 [`008062d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008062d4.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 54.55% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md#insn-00a32ee0) · [`00a32ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md#insn-00a32ee8) · [`00a32ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md#insn-00a32ef0)
- 新版 [`00a3608c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36078.md#insn-00a3608c) · [`00a36094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36078.md#insn-00a36094) · [`00a3609c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36078.md#insn-00a3609c)

~~~diff
- 00a32ee0 ["INT_ADD", "register:40f0:8", ["const:a32ee0:8", "const:4:8"]]
- 00a32ee0 ["CALL", null, ["callee:008062d4:8"]]
+ 00a3608c ["INT_ADD", "register:40f0:8", ["const:a3608c:8", "const:4:8"]]
+ 00a3608c ["CALL", null, ["callee:008062d4:8"]]
- 00a32ee0 bytes 5d43f797
+ 00a3608c bytes 9240f797
- 00a32ee8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a32ee8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00a36094 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00a36094 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00a32ee8 bytes a80000b5
+ 00a36094 bytes a80000b5
- 00a32ef0 ["BRANCH", null, ["local:b7:8"]]
+ 00a3609c ["BRANCH", null, ["local:b9:8"]]
- 00a32ef0 bytes 0b000014
+ 00a3609c bytes 0b000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db647982a92a07cc20ad59b6338c029f"></a>

### [`00a32f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md) → [`00a360d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a360d4.md) FUN_00a360d4

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 2件 [`007cb168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cb168.md) [`00aa00d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`007cdfcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cd/007cdfcc.md) [`00aa3418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3418.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`008062d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008062d4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 93.75% / 新版 88.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a32f50) · [`00a32f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a32f58) · [`00a32f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a32f64)
- 新版 [`00a360fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a360d4.md#insn-00a360fc) · [`00a36104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a360d4.md#insn-00a36104) · [`00a36110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a360d4.md#insn-00a36110)

~~~diff
- 00a32f50 ["BRANCH", null, ["local:b14:8"]]
+ 00a360fc ["BRANCH", null, ["local:b16:8"]]
- 00a32f50 bytes 1e000014
+ 00a360fc bytes 1e000014
- 00a32f58 ["INT_ADD", "register:40f0:8", ["const:a32f58:8", "const:4:8"]]
- 00a32f58 ["CALL", null, ["callee:008062d4:8"]]
+ 00a36104 ["INT_ADD", "register:40f0:8", ["const:a36104:8", "const:4:8"]]
+ 00a36104 ["CALL", null, ["callee:008062d4:8"]]
- 00a32f58 bytes 3f43f797
+ 00a36104 bytes 7440f797
- 00a32f64 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a32f64 ["CBRANCH", null, ["local:b14:8", "tmp:0:1"]]
+ 00a36110 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00a36110 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 00a32f64 bytes 280300b4
+ 00a36110 bytes 280300b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7dba6280d2edb5b361bd7cbca62ab59a"></a>

### [`00a33384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33384.md) → [`00a36530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36530.md) _INIT_211

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 73.45% / 新版 73.45%

CFGの説明率　旧版 37.14% / 新版 37.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_store_alignment` 19件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a333b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a333dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a33400"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a333b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a333c0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a333dc",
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
      "00a36560",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a3656c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a36588",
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

- 旧版 [`00a333b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33384.md#insn-00a333b4) · [`00a333dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33384.md#insn-00a333dc) · [`00a33400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33384.md#insn-00a33400)

~~~diff
- 00a333b4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a333b4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a333b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a333b4 bytes a9831ff8
- 00a333dc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00a333dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a333dc bytes e013813c
- 00a33400 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00a33400 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00a33400 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4221e26be7c5239434e7823869b8a4ff"></a>

### [`00a338b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a338b0.md) → [`00a36a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36a5c.md) FUN_00a36a5c

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 15件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 15件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a120.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_return_alignment

命令の説明率　旧版 89.03% / 新版 89.03%

CFGの説明率　旧版 80.95% / 新版 79.07%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 6件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a36a9c",
      "incomplete_value": false,
      "site": "00a36aa8",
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
      "definition_site": "00a338f0",
      "incomplete_value": false,
      "site": "00a338fc",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00a36ad4",
      "incomplete_value": true,
      "site": "00a36ad4",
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
                "const:a7c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a33928",
      "incomplete_value": true,
      "site": "00a33928",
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
                "const:dfc:8"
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
      "definition_site": "00a36ad8",
      "incomplete_value": true,
      "site": "00a36ad8",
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
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a3392c",
      "incomplete_value": true,
      "site": "00a3392c",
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
                "const:5:8"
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
      "00a36aa8",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "00a36abc",
      "READ",
      [
        "storage",
        "002abdfc",
        null,
        "string"
      ]
    ],
    [
      "00a36ac4",
      "READ",
      [
        "storage",
        "002abe01",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a36aa8",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00a36abc",
      "READ",
      [
        "storage",
        "002aca7c",
        null,
        "string"
      ]
    ],
    [
      "00a36ac4",
      "READ",
      [
        "storage",
        "002aca81",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a33b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a338b0.md#insn-00a33b14) · [`00a338e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a338b0.md#insn-00a338e4)
- 新版 [`00a36cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36a5c.md#insn-00a36cc0) · [`00a36a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36a5c.md#insn-00a36a90)

~~~diff
- 00a33b14 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00a33b14 ["RETURN", null, ["register:0:8"]]
- 00a33b14 bytes c0035fd6
+ 00a36cc0 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00a36cc0 ["RETURN", null, ["register:0:8"]]
+ 00a36cc0 bytes c0035fd6
- 00a338e4 ["INT_ADD", "register:40f0:8", ["const:a338e4:8", "const:4:8"]]
- 00a338e4 ["CALL", null, ["callee:0048a3c0:8"]]
+ 00a36a90 ["INT_ADD", "register:40f0:8", ["const:a36a90:8", "const:4:8"]]
+ 00a36a90 ["CALL", null, ["callee:0048a3c0:8"]]
- 00a338e4 bytes 2b52e997
+ 00a36a90 bytes 4c4ee997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1499aa1b4216819aa89cc0fda7531ff2"></a>

### [`00a33b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md) → [`00a36d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36d0c.md) FUN_00a36d0c

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a8657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a86/00a8657c.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)
- 新版 呼出元 1件 [`00a898d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a89/00a898d4.md) · 呼出先 11件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.58% / 新版 86.58%

CFGの説明率　旧版 54.72% / 新版 53.70%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a33b64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a33b64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a33b68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a33b64",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a33b68",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a33b6c",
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
      "00a36d10",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00a36d14",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00a36d18",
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

- 旧版 [`00a33b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33b64) · [`00a33b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33b68) · [`00a33b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33b6c)

~~~diff
- 00a33b64 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a33b64 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a33b64 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00a33b64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a33b64 bytes fd7b01a9
- 00a33b68 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00a33b68 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00a33b68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00a33b68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a33b68 bytes fc6f02a9
- 00a33b6c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00a33b6c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00a33b6c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00a33b6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a33b6c bytes fa6703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb47c8b115847e705d003ef730c10bea"></a>

### [`00a33db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md) → [`00a36f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36f60.md) FUN_00a36f60

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 12件 [`006bf170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bf170.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 12件 [`006c1190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006c1/006c1190.md) [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) [`007cf540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cf/007cf540.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`008062d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008062d4.md) [`00806424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806424.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 96.05% / 新版 96.05%

CFGの説明率　旧版 74.29% / 新版 78.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34110"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a372bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a33de8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a33de8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37268"
      ]
    ],
    [
      "unmatched:00a33df0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00a36fa8"
      ]
    ],
    [
      "unmatched:00a33e44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37034"
      ]
    ]
  ],
  "added": [
    [
      "00a36f94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37268"
      ]
    ],
    [
      "00a36f9c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00a36fa8"
      ]
    ],
    [
      "00a36ff0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37034"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a33de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33de8) · [`00a33e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33e44) · [`00a33e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33e90)
- 新版 [`00a3703c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a36f60.md#insn-00a3703c)

~~~diff
- 00a33de8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a33de8 ["CBRANCH", null, ["local:b61:8", "tmp:0:1"]]
- 00a33de8 bytes a81600b4
- 00a33e44 ["CBRANCH", null, ["local:b25:8", "register:101:1"]]
- 00a33e44 bytes 20020054
- 00a33e90 ["INT_ADD", "register:40f0:8", ["const:a33e90:8", "const:4:8"]]
- 00a33e90 ["CALL", null, ["callee:008062d4:8"]]
+ 00a3703c ["INT_ADD", "register:40f0:8", ["const:a3703c:8", "const:4:8"]]
+ 00a3703c ["CALL", null, ["callee:008062d4:8"]]
- 00a33e90 bytes 713ff797
+ 00a3703c bytes a63cf797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f1383919630c16841d4a53c6482a3af"></a>

### [`00a34248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md) → [`00a373f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a373f4.md) FUN_00a373f4

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 8件 [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`007f0780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0780.md) [`00803e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e74.md) [`009dac94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009dac94.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 8件 [`007cf540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cf/007cf540.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`007f2df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f2/007f2df0.md) [`008064f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008064f4.md) [`009ddd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009dd/009ddd08.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 93.65% / 新版 93.65%

CFGの説明率　旧版 37.50% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a342a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a342ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34304"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a342a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37438"
      ]
    ],
    [
      "unmatched:00a342ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37440"
      ]
    ],
    [
      "unmatched:00a34304",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a374bc"
      ]
    ]
  ],
  "added": [
    [
      "00a3744c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37438"
      ]
    ],
    [
      "00a37458",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a37440"
      ]
    ],
    [
      "00a374b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a374bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a342a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md#insn-00a342a0) · [`00a342ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md#insn-00a342ac) · [`00a34304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md#insn-00a34304)

~~~diff
- 00a342a0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00a342a0 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00a342a0 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00a342a0 ["CBRANCH", null, ["local:b6:8", "tmp:2:1"]]
- 00a342a0 bytes 6cffff54
- 00a342ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a342ac ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00a342ac bytes 48ffffb5
- 00a34304 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00a34304 ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
- 00a34304 bytes 680000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38873fe3565f6ac8868f0498fe447a20"></a>

### [`00a34344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34344.md) → [`00a374f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a374f0.md) FUN_00a374f0

採用 · 移動量 `+0x31ac` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`008012c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012c8.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 1件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0071bcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcf0.md) [`00803948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803948.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.60% / 新版 63.60%

CFGの説明率　旧版 31.13% / 新版 29.20%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 13件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 35件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34348"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34348"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a3434c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a34348",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a3434c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a34350",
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
      "00a374f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00a374f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00a374fc",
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

- 旧版 [`00a34348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34344.md#insn-00a34348) · [`00a3434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34344.md#insn-00a3434c) · [`00a34350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34344.md#insn-00a34350)

~~~diff
- 00a34348 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a34348 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a34348 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00a34348 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a34348 bytes fd7b01a9
- 00a3434c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00a3434c ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00a3434c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00a3434c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a3434c bytes fc6f02a9
- 00a34350 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00a34350 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00a34350 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00a34350 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a34350 bytes fa6703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ae8dcf6f80652052be2a8b644ddf294"></a>

### [`00a349dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md) → [`00a37b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37b88.md) FUN_00a37b88

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 9件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 9件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 83.87% / 新版 83.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00a37ca0",
      "incomplete_value": true,
      "site": "00a37ca4",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 9,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00a34af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34af8) · [`00a34a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34a1c) · [`00a34a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34a28)
- 新版 [`00a37ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37b88.md#insn-00a37ca4) · [`00a37bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37b88.md#insn-00a37bc8) · [`00a37bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37b88.md#insn-00a37bd4)

~~~diff
- 00a34af8 ["INT_ADD", "register:40f0:8", ["const:a34af8:8", "const:4:8"]]
- 00a34af8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a37ca4 ["INT_ADD", "register:40f0:8", ["const:a37ca4:8", "const:4:8"]]
+ 00a37ca4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a34af8 bytes ba910894
+ 00a37ca4 bytes 97930894
- 00a34a1c ["INT_ADD", "register:40f0:8", ["const:a34a1c:8", "const:4:8"]]
- 00a34a1c ["CALL", null, ["callee:00483188:8"]]
+ 00a37bc8 ["INT_ADD", "register:40f0:8", ["const:a37bc8:8", "const:4:8"]]
+ 00a37bc8 ["CALL", null, ["callee:00483188:8"]]
- 00a34a1c bytes 4f31e997
+ 00a37bc8 bytes 702de997
- 00a34a28 ["INT_ADD", "register:40f0:8", ["const:a34a28:8", "const:4:8"]]
- 00a34a28 ["CALL", null, ["callee:00483638:8"]]
+ 00a37bd4 ["INT_ADD", "register:40f0:8", ["const:a37bd4:8", "const:4:8"]]
+ 00a37bd4 ["CALL", null, ["callee:00483638:8"]]
- 00a34a28 bytes 7832e997
+ 00a37bd4 bytes 992ee997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4f4196a6fa9650a8efa30c1f691f218"></a>

### [`00a34bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34bbc.md) → [`00a37d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37d68.md) _INIT_212

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.36% / 新版 81.36%

CFGの説明率　旧版 80.00% / 新版 73.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34bec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34c00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a34c04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a34bec",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a34bf8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00a34c00",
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
      "00a37d98",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00a37da4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00a37dac",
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

- 旧版 [`00a34bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34bbc.md#insn-00a34bec) · [`00a34c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34bbc.md#insn-00a34c00) · [`00a34c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34bbc.md#insn-00a34c04)

~~~diff
- 00a34bec ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00a34bec ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00a34bec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00a34bec bytes a9831ff8
- 00a34c00 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00a34c00 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00a34c00 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00a34c00 bytes ea130278
- 00a34c04 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00a34c04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a34c04 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34dc3f148f0803336b7790b48e1d43ee"></a>

### [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) → [`00a384d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a384d8.md) FUN_00a384d8

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00a36944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md) [`00a374cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md) [`00a37ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md) · 呼出先 4件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00a3505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md) [`00a3a208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00a39af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a39/00a39af0.md) [`00a3a678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3a/00a3a678.md) [`00a3b074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3b/00a3b074.md) · 呼出先 4件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00a38208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38208.md) [`00a3d3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d3b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 80.24% / 新版 80.24%

CFGの説明率　旧版 63.16% / 新版 72.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a353d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a35450"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a3857c"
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
      "unmatched:00a35524",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a386e0"
      ]
    ],
    [
      "unmatched:00a355b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3873c"
      ]
    ]
  ],
  "added": [
    [
      "00a386d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a386e0"
      ]
    ],
    [
      "00a3875c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00a3873c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a353d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a353d0) · [`00a353ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a353ec) · [`00a35450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a35450)
- 新版 [`00a38598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a384d8.md#insn-00a38598)

~~~diff
- 00a353d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:50:8"]]
- 00a353d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a353d0 bytes 895200b9
- 00a353ec ["INT_ADD", "register:40f0:8", ["const:a353ec:8", "const:4:8"]]
- 00a353ec ["CALL", null, ["callee:00489edc:8"]]
+ 00a38598 ["INT_ADD", "register:40f0:8", ["const:a38598:8", "const:4:8"]]
+ 00a38598 ["CALL", null, ["callee:00489edc:8"]]
- 00a353ec bytes 304ae997
+ 00a38598 bytes 5146e997
- 00a35450 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:50:8"]]
- 00a35450 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00a35450 bytes 895200b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adc3bd98a1f6c24313b3a28181811426"></a>

### [`00a355c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355c8.md) → [`00a38774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38774.md) FUN_00a38774

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 9件 [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0072f5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f5ec.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`0080aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080a/0080aad4.md) [`009c4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c4/009c4d78.md) · 呼出先 1件 [`00a355d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355d8.md)
- 新版 呼出元 9件 [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`00731708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731708.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`0080d15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080d/0080d15c.md) [`009c7eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c7/009c7eb0.md) · 呼出先 1件 [`00a38784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38784.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-9d6ee429b68ed22336af0c5f6e7644db"></a>

### [`00a355d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355d8.md) → [`00a38784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38784.md) FUN_00a38784

採用 · 移動量 `+0x31ac` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`0080aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080a/0080aad4.md) [`009d4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4e5c.md) [`00a355c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355c8.md) [`00a38414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a38/00a38414.md) [`00a39f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39f9c.md) · 呼出先 9件 [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md) [`00597ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ddc.md)
- 新版 呼出元 5件 [`0080d15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080d/0080d15c.md) [`009d7f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009d7/009d7f5c.md) [`00a38774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38774.md) [`00a3b5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3b/00a3b5c0.md) [`00a3d144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d144.md) · 呼出先 9件 [`00599c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md) [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`00599fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599fec.md) [`0059a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a004.md) [`0059a00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a00c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.79% / 新版 84.79%

CFGの説明率　旧版 46.59% / 新版 59.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 1件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a355dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a355dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a355e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a355dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a355e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a355e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00a38788",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00a3878c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00a38790",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a355dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355d8.md#insn-00a355dc) · [`00a355e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355d8.md#insn-00a355e0) · [`00a355e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a355d8.md#insn-00a355e4)

~~~diff
- 00a355dc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:90:8"]]
- 00a355dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5120:8"]]
- 00a355dc ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:8:8"]]
- 00a355dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5100:8"]]
- 00a355dc bytes e923096d
- 00a355e0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a355e0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a355e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 00a355e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a355e0 bytes fd7b0aa9
- 00a355e4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:b0:8"]]
- 00a355e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 00a355e4 bytes fb5b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


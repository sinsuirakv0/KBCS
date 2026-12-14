# v16.0.4 → v16.1.0 · 最優先の変更候補 (50)

[一覧の目次](README.md)

<a id="compare-806bad0d506d0f1652ecfab0a8979e55"></a>

### [`00900c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900c34.md) → [`00903400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/00903400.md) FUN_00903400

採用 · 移動量 `+0x27cc` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008ffd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ff/008ffd4c.md) · 呼出先 29件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md)
- 新版 呼出元 1件 [`00902514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00902/00902514.md) · 呼出先 29件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00449c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00449/00449c94.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00470d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d64.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 49.37% / 新版 49.37%

CFGの説明率　旧版 20.40% / 新版 20.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `store_condition` 7件, `unresolved_branch_alignment` 84件, `unresolved_call_alignment` 80件, `unresolved_store_alignment` 154件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900c78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900cb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00900cc8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00900c78",
      "DATA",
      [
        "storage",
        "00c86fe0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00900cb8",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00900cbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0090470c"
      ]
    ]
  ],
  "added": [
    [
      "00903444",
      "DATA",
      [
        "storage",
        "00c8a980",
        null,
        "pointer"
      ]
    ],
    [
      "00903484",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00903488",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0090470c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00900c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900c34.md#insn-00900c78) · [`00900cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900c34.md#insn-00900cb4) · [`00900cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900c34.md#insn-00900cc8)

~~~diff
- 00900c78 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00900c78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00900c78 bytes 680200f9
- 00900cb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:490:8"]]
- 00900cb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00900cb4 bytes 6026813d
- 00900cc8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00900cc8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00900cc8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:4b:8"]]
- 00900cc8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00900cc8 bytes ff2f0139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69de2f10181eb05ca499c7b74be44458"></a>

### [`009024f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/009024f4.md) → [`00904cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904cc0.md) FUN_00904cc0

採用 · 移動量 `+0x27cc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0090261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/0090261c.md) · 呼出先 6件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00904de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904de8.md) · 呼出先 6件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 87.84% / 新版 87.84%

CFGの説明率　旧版 60.71% / 新版 60.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902514"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00904da0",
      "incomplete_value": false,
      "site": "00904da4",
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
      "definition_site": "009025d4",
      "incomplete_value": false,
      "site": "009025d8",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00904ce0"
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
      "unmatched:00902514",
      "DATA",
      [
        "storage",
        "00c86fe0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00902518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00904d18"
      ]
    ],
    [
      "unmatched:00902568",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00904d50"
      ]
    ]
  ],
  "added": [
    [
      "00904ce0",
      "DATA",
      [
        "storage",
        "00c8a980",
        null,
        "pointer"
      ]
    ],
    [
      "00904ce4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00904d18"
      ]
    ],
    [
      "00904d34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00904d50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00902514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/009024f4.md#insn-00902514) · [`00902518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/009024f4.md#insn-00902518) · [`00902568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/009024f4.md#insn-00902568)

~~~diff
- 00902514 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00902514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00902514 bytes 080000f9
- 00902518 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 00902518 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00902518 bytes b50100b4
- 00902568 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00902568 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00902568 bytes e00000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-604e1dff06a6103d88b88f280980d9c7"></a>

### [`0090261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/0090261c.md) → [`00904de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904de8.md) FUN_00904de8

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`009024f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/009024f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00904cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904cc0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0090262c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/0090261c.md#insn-0090262c)
- 新版 [`00904df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904de8.md#insn-00904df8)

~~~diff
- 0090262c ["INT_ADD", "register:40f0:8", ["const:90262c:8", "const:4:8"]]
- 0090262c ["CALL", null, ["callee:00904cc0:8"]]
+ 00904df8 ["INT_ADD", "register:40f0:8", ["const:904df8:8", "const:4:8"]]
+ 00904df8 ["CALL", null, ["callee:00904cc0:8"]]
- 0090262c bytes b2ffff97
+ 00904df8 bytes b2ffff97
~~~


<a id="compare-e6c46567bc0c21165afca4ff4327e4bf"></a>

### [`00902640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902640.md) → [`00904e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00904/00904e0c.md) FUN_00904e0c

採用 · 移動量 `+0x27cc` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00900c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00900/00900c34.md) [`00a406fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a406fc.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`007f2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2bb4.md) [`007f2f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2f8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00903400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00903/00903400.md) [`00a438a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a438a4.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`007f5224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f5/007f5224.md) [`007f55fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f5/007f55fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 77.12% / 新版 77.12%

CFGの説明率　旧版 35.48% / 新版 39.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902654"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902654"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902658"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00902654",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00902658",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00902678",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00904e20",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00904e24",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00904e44",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00902654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902640.md#insn-00902654) · [`00902658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902640.md#insn-00902658) · [`00902678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902640.md#insn-00902678)

~~~diff
- 00902654 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00902654 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00902654 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00902654 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00902654 bytes f65707a9
- 00902658 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00902658 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00902658 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00902658 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00902658 bytes f44f08a9
- 00902678 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00902678 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00902678 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00902678 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6794584cd12442712e31c4702b28130"></a>

### [`00902a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902a98.md) → [`00905264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905264.md) FUN_00905264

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
      "definition_site": "00905270",
      "incomplete_value": false,
      "site": "00905270",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00902aa4",
      "incomplete_value": false,
      "site": "00902aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:f0:8"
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
      "00905270",
      "DATA",
      [
        "storage",
        "00c870f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00905270",
      "DATA",
      [
        "storage",
        "00c8aa90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00902a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902a98.md#insn-00902a9c) · [`00902aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902a98.md#insn-00902aa0)
- 新版 [`00905268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905264.md#insn-00905268) · [`0090526c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905264.md#insn-0090526c)

~~~diff
- 00902a9c ["COPY", "register:4048:8", ["const:c87000:8"]]
+ 00905268 ["COPY", "register:4048:8", ["const:c8a000:8"]]
- 00902a9c bytes 291c00b0
+ 00905268 bytes 291c00b0
- 00902aa0 ["COPY", "tmp:0:8", ["const:f0:8"]]
- 00902aa0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00902aa0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00902aa0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0090526c ["COPY", "tmp:0:8", ["const:a90:8"]]
+ 0090526c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0090526c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0090526c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00902aa0 bytes 29c10391
+ 0090526c bytes 29412a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4f99fd60880991d9bbc3e602c5acad5"></a>

### [`00902ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902ba8.md) → [`00905374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905374.md) _INIT_177

採用 · 移動量 `+0x27cc` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 67.80% / 新版 67.80%

CFGの説明率　旧版 59.57% / 新版 82.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 23件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00902bb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00902bac",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00902bb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00902bb4",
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
      "00905378",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0090537c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00905380",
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

- 旧版 [`00902bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902ba8.md#insn-00902bac) · [`00902bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902ba8.md#insn-00902bb0) · [`00902bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902ba8.md#insn-00902bb4)

~~~diff
- 00902bac ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00902bac ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00902bac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00902bac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00902bac bytes fd7b0fa9
- 00902bb0 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00902bb0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00902bb0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00902bb0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00902bb0 bytes fc5710a9
- 00902bb4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00902bb4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00902bb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00902bb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00902bb4 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3af43419f25991df692cc676cb3abe0"></a>

### [`00902f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902f38.md) → [`00905704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905704.md) FUN_00905704

採用 · 移動量 `+0x27cc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`009e25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e25e0.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 16件 [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004887a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md)
- 新版 呼出元 3件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`009e56dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e56dc.md) [`00a4c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4c/00a4c458.md) · 呼出先 16件 [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048a9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md) [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`00599ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba8.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 92.57% / 新版 92.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00905744",
      "incomplete_value": false,
      "site": "00905750",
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
      "definition_site": "00902f78",
      "incomplete_value": false,
      "site": "00902f84",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009058b4",
      "incomplete_value": true,
      "site": "009058b8",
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
      "definition_site": "009030e8",
      "incomplete_value": true,
      "site": "009030ec",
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009058b0",
      "incomplete_value": true,
      "site": "009058bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009030e4",
      "incomplete_value": true,
      "site": "009030f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
      "00905750",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "009058a4",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ],
    [
      "009058a8",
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
      "00905750",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "009058a4",
      "READ",
      [
        "storage",
        "00c9fc00",
        null,
        "pointer"
      ]
    ],
    [
      "009058a8",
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

- 旧版 [`00902f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902f38.md#insn-00902f68) · [`00902f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902f38.md#insn-00902f74) · [`00902f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902f38.md#insn-00902f78)
- 新版 [`00905734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905704.md#insn-00905734) · [`00905740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905704.md#insn-00905740) · [`00905744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905704.md#insn-00905744)

~~~diff
- 00902f68 ["INT_ADD", "register:40f0:8", ["const:902f68:8", "const:4:8"]]
- 00902f68 ["CALL", null, ["callee:0048a3c0:8"]]
+ 00905734 ["INT_ADD", "register:40f0:8", ["const:905734:8", "const:4:8"]]
+ 00905734 ["CALL", null, ["callee:0048a3c0:8"]]
- 00902f68 bytes 8a14ee97
+ 00905734 bytes 2313ee97
- 00902f74 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00905740 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00902f74 bytes 281b0090
+ 00905740 bytes 281b0090
- 00902f78 ["COPY", "tmp:0:8", ["const:68:8"]]
- 00902f78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00902f78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00902f78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00905744 ["COPY", "tmp:0:8", ["const:988:8"]]
+ 00905744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00905744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00905744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00902f78 bytes 08a10191
+ 00905744 bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfdb0133371c173a42b80a0c9f98beb9"></a>

### [`009031f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00903/009031f8.md) → [`009059c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/009059c4.md) FUN_009059c4

採用 · 移動量 `+0x27cc` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00902f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00902/00902f38.md) · 呼出先 17件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00493e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493e90.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`00905704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/00905704.md) · 呼出先 17件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`004960c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004960c0.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.63% / 新版 85.63%

CFGの説明率　旧版 58.19% / 新版 58.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 1件, `unresolved_branch_alignment` 52件, `unresolved_call_alignment` 15件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009038f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009038fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0090411c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009032f8",
      "READ",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "unmatched:009032fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00905ad4"
      ]
    ],
    [
      "unmatched:00903300",
      "READ",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00905ac4",
      "READ",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "00905ac8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00905ad4"
      ]
    ],
    [
      "00905acc",
      "READ",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009032f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00903/009031f8.md#insn-009032f4) · [`009032fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00903/009031f8.md#insn-009032fc) · [`009033b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00903/009031f8.md#insn-009033b8)

~~~diff
- 009032f4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 009032f4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 009032f4 ["COPY", "tmp:0:8", ["const:0:8"]]
- 009032f4 ["COPY", "register:40a0:8", ["tmp:0:8"]]
- 009032f4 bytes 14019f9a
- 009032fc ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 009032fc ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 009032fc ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 009032fc ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 009032fc bytes 68000036
- 009033b8 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 009033b8 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 009033b8 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 009033b8 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 009033b8 bytes 48fa0737
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-961e66f51a632363d70ddda51effb410"></a>

### [`00904d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md) → [`009074d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md) FUN_009074d4

採用 · 移動量 `+0x27cc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00904ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904ce4.md) · 呼出先 12件 [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`009074b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074b0.md) · 呼出先 12件 [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 91.08% / 新版 91.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0090750c",
      "incomplete_value": false,
      "site": "00907510",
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
      "definition_site": "00904d40",
      "incomplete_value": false,
      "site": "00904d44",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00907528",
      "incomplete_value": true,
      "site": "00907540",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00904d5c",
      "incomplete_value": true,
      "site": "00904d74",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:94d:8"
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
      "definition_site": "009076a8",
      "incomplete_value": true,
      "site": "009076ac",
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
      "definition_site": "00904edc",
      "incomplete_value": true,
      "site": "00904ee0",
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
    "ordinal": 28,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00907510",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "00907528",
      "READ",
      [
        "storage",
        "002ba94d",
        null,
        "string"
      ]
    ],
    [
      "00907698",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00907510",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00907528",
      "READ",
      [
        "storage",
        "002bb660",
        null,
        "string"
      ]
    ],
    [
      "00907698",
      "READ",
      [
        "storage",
        "00c9fc00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00904d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md#insn-00904d34) · [`00904d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md#insn-00904d3c) · [`00904d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904d08.md#insn-00904d40)
- 新版 [`00907500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md#insn-00907500) · [`00907508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md#insn-00907508) · [`0090750c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074d4.md#insn-0090750c)

~~~diff
- 00904d34 ["INT_ADD", "register:40f0:8", ["const:904d34:8", "const:4:8"]]
- 00904d34 ["CALL", null, ["callee:0048a3c0:8"]]
+ 00907500 ["INT_ADD", "register:40f0:8", ["const:907500:8", "const:4:8"]]
+ 00907500 ["CALL", null, ["callee:0048a3c0:8"]]
- 00904d34 bytes 170dee97
+ 00907500 bytes b00bee97
- 00904d3c ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00907508 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00904d3c bytes 081b00d0
+ 00907508 bytes 081b00d0
- 00904d40 ["COPY", "tmp:0:8", ["const:68:8"]]
- 00904d40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00904d40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00904d40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0090750c ["COPY", "tmp:0:8", ["const:988:8"]]
+ 0090750c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0090750c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0090750c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00904d40 bytes 08a10191
+ 0090750c bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4feda7e21aeb5b873f79e7ccef31dd5b"></a>

### [`00904fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md) → [`009077a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md) FUN_009077a4

採用 · 移動量 `+0x27cc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00904ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904ce4.md) · 呼出先 12件 [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`009074b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009074b0.md) · 呼出先 12件 [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 91.14% / 新版 91.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009077dc",
      "incomplete_value": false,
      "site": "009077e4",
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
      "definition_site": "00905010",
      "incomplete_value": false,
      "site": "00905018",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009077fc",
      "incomplete_value": true,
      "site": "00907814",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:9cf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00905030",
      "incomplete_value": true,
      "site": "00905048",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:d2e:8"
              ]
            ]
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
      "definition_site": "0090797c",
      "incomplete_value": true,
      "site": "00907980",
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
      "definition_site": "009051b0",
      "incomplete_value": true,
      "site": "009051b4",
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
      "009077e4",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "009077fc",
      "READ",
      [
        "storage",
        "002acd2e",
        null,
        "string"
      ]
    ],
    [
      "0090796c",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "009077e4",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "009077fc",
      "READ",
      [
        "storage",
        "002ad9cf",
        null,
        "string"
      ]
    ],
    [
      "0090796c",
      "READ",
      [
        "storage",
        "00c9fc00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00905004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md#insn-00905004) · [`0090500c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md#insn-0090500c) · [`00905010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00904/00904fd8.md#insn-00905010)
- 新版 [`009077d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md#insn-009077d0) · [`009077d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md#insn-009077d8) · [`009077dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/009077a4.md#insn-009077dc)

~~~diff
- 00905004 ["INT_ADD", "register:40f0:8", ["const:905004:8", "const:4:8"]]
- 00905004 ["CALL", null, ["callee:0048a3c0:8"]]
+ 009077d0 ["INT_ADD", "register:40f0:8", ["const:9077d0:8", "const:4:8"]]
+ 009077d0 ["CALL", null, ["callee:0048a3c0:8"]]
- 00905004 bytes 630cee97
+ 009077d0 bytes fc0aee97
- 0090500c ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 009077d8 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 0090500c bytes 081b00b0
+ 009077d8 bytes 081b00d0
- 00905010 ["COPY", "tmp:0:8", ["const:68:8"]]
- 00905010 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00905010 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00905010 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009077dc ["COPY", "tmp:0:8", ["const:988:8"]]
+ 009077dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009077dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009077dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00905010 bytes 08a10191
+ 009077dc bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e889624361f8065e53b93b4d7ca6915"></a>

### [`009055bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009055bc.md) → [`00907d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907d88.md) FUN_00907d88

採用 · 移動量 `+0x27cc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`0078a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078a/0078a220.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`008d4c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4c04.md) [`00a94030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a94/00a94030.md) · 呼出先 2件 [`008070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/008070e0.md) [`008088f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/008088f4.md)
- 新版 呼出元 5件 [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) [`0078c478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078c/0078c478.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`008d73e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d7/008d73e8.md) [`00a97360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a97/00a97360.md) · 呼出先 2件 [`00809768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00809/00809768.md) [`0080af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080a/0080af7c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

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
      "site": "00907d98",
      "value": [
        "leaf",
        "ram:809768:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009055cc",
      "value": [
        "leaf",
        "ram:8070e0:8"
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
      "site": "00907db8",
      "value": [
        "leaf",
        "ram:80af7c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009055ec",
      "value": [
        "leaf",
        "ram:8088f4:8"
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
      "00907d98",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008070e0"
      ]
    ],
    [
      "00907db8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008088f4"
      ]
    ]
  ],
  "added": [
    [
      "00907d98",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00809768"
      ]
    ],
    [
      "00907db8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0080af7c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009055cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009055bc.md#insn-009055cc) · [`009055ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009055bc.md#insn-009055ec)
- 新版 [`00907d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907d88.md#insn-00907d98) · [`00907db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907d88.md#insn-00907db8)

~~~diff
- 009055cc ["INT_ADD", "register:40f0:8", ["const:9055cc:8", "const:4:8"]]
- 009055cc ["CALL", null, ["ram:8070e0:8"]]
+ 00907d98 ["INT_ADD", "register:40f0:8", ["const:907d98:8", "const:4:8"]]
+ 00907d98 ["CALL", null, ["ram:809768:8"]]
- 009055cc bytes c506fc97
+ 00907d98 bytes 7406fc97
- 009055ec ["INT_ADD", "register:40f0:8", ["const:9055ec:8", "const:4:8"]]
- 009055ec ["CALL", null, ["ram:8088f4:8"]]
+ 00907db8 ["INT_ADD", "register:40f0:8", ["const:907db8:8", "const:4:8"]]
+ 00907db8 ["CALL", null, ["ram:80af7c:8"]]
- 009055ec bytes c20cfc97
+ 00907db8 bytes 710cfc97
~~~


<a id="compare-90000f770d8b6307cf30434c4df94199"></a>

### [`00905648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905648.md) → [`00907e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e14.md) FUN_00907e14

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009031f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00903/009031f8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`009059c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00905/009059c4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00907e20",
      "incomplete_value": false,
      "site": "00907e24",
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
      "definition_site": "00905654",
      "incomplete_value": false,
      "site": "00905658",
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
      "00907e20",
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
      "00907e20",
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

- 旧版 [`00905658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905648.md#insn-00905658) · [`00905650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905648.md#insn-00905650) · [`00905654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905648.md#insn-00905654)
- 新版 [`00907e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e14.md#insn-00907e24) · [`00907e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e14.md#insn-00907e1c) · [`00907e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e14.md#insn-00907e20)

~~~diff
- 00905658 ["INT_ADD", "register:40f0:8", ["const:905658:8", "const:4:8"]]
- 00905658 ["CALL", null, ["callee:0043dd18:8"]]
+ 00907e24 ["INT_ADD", "register:40f0:8", ["const:907e24:8", "const:4:8"]]
+ 00907e24 ["CALL", null, ["callee:0043dd18:8"]]
- 00905658 bytes 24d9ec97
+ 00907e24 bytes bdd7ec97
- 00905650 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00907e1c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00905650 bytes 80cdffd0
+ 00907e1c bytes 80cdffb0
- 00905654 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00905654 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00905654 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00905654 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00907e20 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00907e20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00907e20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00907e20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00905654 bytes 001c3f91
+ 00907e20 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca50b88f86c59abc114aa471e59ce962"></a>

### [`009057e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057e0.md) → [`00907fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fac.md) FUN_00907fac

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0090565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090565c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00907e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907e28.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00907fb8",
      "incomplete_value": false,
      "site": "00907fbc",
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
      "definition_site": "009057ec",
      "incomplete_value": false,
      "site": "009057f0",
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
      "00907fb8",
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
      "00907fb8",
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

- 旧版 [`009057f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057e0.md#insn-009057f0) · [`009057e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057e0.md#insn-009057e8) · [`009057ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057e0.md#insn-009057ec)
- 新版 [`00907fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fac.md#insn-00907fbc) · [`00907fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fac.md#insn-00907fb4) · [`00907fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fac.md#insn-00907fb8)

~~~diff
- 009057f0 ["INT_ADD", "register:40f0:8", ["const:9057f0:8", "const:4:8"]]
- 009057f0 ["CALL", null, ["callee:0043dd18:8"]]
+ 00907fbc ["INT_ADD", "register:40f0:8", ["const:907fbc:8", "const:4:8"]]
+ 00907fbc ["CALL", null, ["callee:0043dd18:8"]]
- 009057f0 bytes bed8ec97
+ 00907fbc bytes 57d7ec97
- 009057e8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00907fb4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 009057e8 bytes 80cdffd0
+ 00907fb4 bytes 80cdffb0
- 009057ec ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 009057ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009057ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009057ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00907fb8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00907fb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00907fb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00907fb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009057ec bytes 001c3f91
+ 00907fb8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f43493f9378932a1fdcf11f62fcfeb8"></a>

### [`00905978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905978.md) → [`00908144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908144.md) FUN_00908144

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009057f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/009057f4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00907fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00907/00907fc0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00908150",
      "incomplete_value": false,
      "site": "00908154",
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
      "definition_site": "00905984",
      "incomplete_value": false,
      "site": "00905988",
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
      "00908150",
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
      "00908150",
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

- 旧版 [`00905988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905978.md#insn-00905988) · [`00905980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905978.md#insn-00905980) · [`00905984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905978.md#insn-00905984)
- 新版 [`00908154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908144.md#insn-00908154) · [`0090814c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908144.md#insn-0090814c) · [`00908150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908144.md#insn-00908150)

~~~diff
- 00905988 ["INT_ADD", "register:40f0:8", ["const:905988:8", "const:4:8"]]
- 00905988 ["CALL", null, ["callee:0043dd18:8"]]
+ 00908154 ["INT_ADD", "register:40f0:8", ["const:908154:8", "const:4:8"]]
+ 00908154 ["CALL", null, ["callee:0043dd18:8"]]
- 00905988 bytes 58d8ec97
+ 00908154 bytes f1d6ec97
- 00905980 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0090814c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00905980 bytes 80cdffd0
+ 0090814c bytes 80cdff90
- 00905984 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00905984 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00905984 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00905984 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00908150 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00908150 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00908150 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00908150 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00905984 bytes 001c3f91
+ 00908150 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69c0887e81cc05ca1537794a10670a59"></a>

### [`0090598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090598c.md) → [`00908158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908158.md) _INIT_178

採用 · 移動量 `+0x27cc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "00908194",
      "incomplete_value": true,
      "site": "009081b0",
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
      "definition_site": "009059c8",
      "incomplete_value": true,
      "site": "009059e4",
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
      "definition_site": "009081b8",
      "incomplete_value": true,
      "site": "009081d4",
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
      "definition_site": "009059ec",
      "incomplete_value": true,
      "site": "00905a08",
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
      "definition_site": "009081d8",
      "incomplete_value": true,
      "site": "009081f4",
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
      "definition_site": "00905a0c",
      "incomplete_value": true,
      "site": "00905a28",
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
      "00908194",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009081b8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009081d8",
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
      "00908194",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "009081b8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "009081d8",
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

- 旧版 [`00905aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090598c.md#insn-00905aec) · [`00905bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090598c.md#insn-00905bc0) · [`009059b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/0090598c.md#insn-009059b4)
- 新版 [`009082b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908158.md#insn-009082b8) · [`0090838c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908158.md#insn-0090838c) · [`00908180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/00908158.md#insn-00908180)

~~~diff
- 00905aec ["INT_ADD", "register:40f0:8", ["const:905aec:8", "const:4:8"]]
- 00905aec ["CALL", null, ["callee:0043dd98:8"]]
+ 009082b8 ["INT_ADD", "register:40f0:8", ["const:9082b8:8", "const:4:8"]]
+ 009082b8 ["CALL", null, ["callee:0043dd98:8"]]
- 00905aec bytes 1fd8ec97
+ 009082b8 bytes b8d6ec97
- 00905bc0 ["INT_ADD", "register:40f0:8", ["const:905bc0:8", "const:4:8"]]
- 00905bc0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0090838c ["INT_ADD", "register:40f0:8", ["const:90838c:8", "const:4:8"]]
+ 0090838c ["CALL", null, ["callee:00c5ca80:8"]]
- 00905bc0 bytes 684d0d94
+ 0090838c bytes bd510d94
- 009059b4 ["COPY", "register:4098:8", ["const:1124000:8"]]
+ 00908180 ["COPY", "register:4098:8", ["const:1153000:8"]]
- 009059b4 bytes f34000f0
+ 00908180 bytes 534200f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40749ac19a61c53191f321d9d5fa4b62"></a>

### [`0090967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00909/0090967c.md) → [`0090be48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090b/0090be48.md) FUN_0090be48

採用 · 移動量 `+0x27cc` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00905d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905d1c.md) [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) · 呼出先 16件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`005d8aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d8aec.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`007585e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00758/007585e4.md)
- 新版 呼出元 2件 [`009084e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/009084e8.md) [`0098995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00989/0098995c.md) · 呼出先 16件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`005dad18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005da/005dad18.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`0075a6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075a/0075a6d0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 20.21% / 新版 20.23%

CFGの説明率　旧版 2.69% / 新版 2.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `unresolved_branch_alignment` 173件, `unresolved_call_alignment` 170件, `unresolved_store_alignment` 278件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009096bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00909708"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0090970c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009096bc",
      "DATA",
      [
        "storage",
        "00c871a0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:009096f8",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:009096fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0090d414"
      ]
    ]
  ],
  "added": [
    [
      "0090be88",
      "DATA",
      [
        "storage",
        "00c8ab40",
        null,
        "pointer"
      ]
    ],
    [
      "0090bec4",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "0090bec8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0090d414"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009096bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00909/0090967c.md#insn-009096bc) · [`00909708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00909/0090967c.md#insn-00909708) · [`0090970c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00909/0090967c.md#insn-0090970c)

~~~diff
- 009096bc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 009096bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 009096bc bytes 680200f9
- 00909708 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00909708 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00909708 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:4b:8"]]
- 00909708 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00909708 bytes ff2f0139
- 0090970c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 0090970c ["INT_ADD", "tmp:1:8", ["register:8:8", "const:40:8"]]
- 0090970c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0090970c bytes e8030139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6a54012e20ad809eacc25115cf97d84"></a>

### [`0090b538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b538.md) → [`0090dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090d/0090dd00.md) FUN_0090dd00

採用 · 移動量 `+0x27c8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00905d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905d1c.md) [`0090f064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090f/0090f064.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 13件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md)
- 新版 呼出元 3件 [`009084e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/009084e8.md) [`0091182c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00911/0091182c.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 13件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00564c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/00564c94.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.27% / 新版 92.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0090dd30",
      "incomplete_value": true,
      "site": "0090dd44",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:fc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0090b568",
      "incomplete_value": true,
      "site": "0090b57c",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:369:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0090dd5c",
      "value": [
        "leaf",
        "ram:71e490:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0090b594",
      "value": [
        "leaf",
        "ram:71c2ec:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0090def4",
      "incomplete_value": false,
      "site": "0090df18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:481000:8"
          ],
          [
            "leaf",
            "const:354:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0090b72c",
      "incomplete_value": false,
      "site": "0090b750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:47f000:8"
          ],
          [
            "leaf",
            "const:124:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0090dd30",
      "READ",
      [
        "storage",
        "002a9369",
        null,
        "string"
      ]
    ],
    [
      "0090dd5c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071c2ec"
      ]
    ],
    [
      "0090dddc",
      "READ",
      [
        "storage",
        "00c9bfd0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0090dd30",
      "READ",
      [
        "storage",
        "002a9fc8",
        null,
        "string"
      ]
    ],
    [
      "0090dd5c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071e490"
      ]
    ],
    [
      "0090dddc",
      "READ",
      [
        "storage",
        "00c9fcf0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0090b594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b538.md#insn-0090b594) · [`0090b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b538.md#insn-0090b750) · [`0090b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b538.md#insn-0090b560)
- 新版 [`0090dd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090d/0090dd00.md#insn-0090dd5c) · [`0090df18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090d/0090dd00.md#insn-0090df18) · [`0090dd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090d/0090dd00.md#insn-0090dd28)

~~~diff
- 0090b594 ["INT_ADD", "register:40f0:8", ["const:90b594:8", "const:4:8"]]
- 0090b594 ["CALL", null, ["ram:71c2ec:8"]]
+ 0090dd5c ["INT_ADD", "register:40f0:8", ["const:90dd5c:8", "const:4:8"]]
+ 0090dd5c ["CALL", null, ["ram:71e490:8"]]
- 0090b594 bytes 5643f897
+ 0090dd5c bytes cd41f897
- 0090b750 ["INT_ADD", "register:40f0:8", ["const:90b750:8", "const:4:8"]]
- 0090b750 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0090df18 ["INT_ADD", "register:40f0:8", ["const:90df18:8", "const:4:8"]]
+ 0090df18 ["CALL", null, ["callee:00c5ca80:8"]]
- 0090b750 bytes 84360d94
+ 0090df18 bytes da3a0d94
- 0090b560 ["COPY", "tmp:0:8", ["const:369:8"]]
- 0090b560 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0090b560 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0090b560 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0090dd28 ["COPY", "tmp:0:8", ["const:fc8:8"]]
+ 0090dd28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0090dd28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0090dd28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0090b560 bytes 29a50d91
+ 0090dd28 bytes 29213f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec030d2a54385276191a0cebdade54b4"></a>

### [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) → [`0091dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0091d/0091dd00.md) FUN_0091dd00

採用 · 移動量 `+0x2704` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`0044d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044d/0044d53c.md) [`005648f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md)
- 新版 呼出元 2件 [`008a1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a1/008a1010.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`0044f76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044f/0044f76c.md) [`00566b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566b28.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.10% / 新版 76.10%

CFGの説明率　旧版 42.48% / 新版 42.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 25件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0091b734"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0091b7fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0091b814"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0091dd50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0091b694"
      ]
    ],
    [
      "0091dd58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0091b678"
      ]
    ],
    [
      "0091dd64",
      "PARAM",
      [
        "storage",
        "002b54d8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0091dd50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0091dd98"
      ]
    ],
    [
      "0091dd58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0091dd7c"
      ]
    ],
    [
      "0091dd64",
      "PARAM",
      [
        "storage",
        "002b62b8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0091b734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md#insn-0091b734) · [`0091b7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md#insn-0091b7fc) · [`0091b814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md#insn-0091b814)

~~~diff
- 0091b734 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:60:8"]]
- 0091b734 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0091b734 bytes e01b803d
- 0091b7fc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:23c0:8"]]
- 0091b7fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0091b7fc bytes c8e211f9
- 0091b814 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:23d0:8"]]
- 0091b814 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0091b814 bytes c8ea11f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-895477049da4e685867f1a5096df6212"></a>

### [`00921640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921640.md) → [`00923d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923d9c.md) FUN_00923d9c

採用 · 移動量 `+0x275c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`009212c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/009212c4.md) [`00921844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921844.md) · 呼出先 5件 [`00672b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672b48.md) [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00923a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923a20.md) [`00923fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923fa0.md) · 呼出先 5件 [`00674b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674b8c.md) [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 25.00% / 新版 24.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00921660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092166c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00921734"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00921660",
      "DATA",
      [
        "storage",
        "00c871a0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00921664",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:009217c0"
      ]
    ],
    [
      "unmatched:00921670",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00923dd4"
      ]
    ]
  ],
  "added": [
    [
      "00923dbc",
      "DATA",
      [
        "storage",
        "00c8ab40",
        null,
        "pointer"
      ]
    ],
    [
      "00923dc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00923f1c"
      ]
    ],
    [
      "00923dcc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00923dd4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00921660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921640.md#insn-00921660) · [`00921664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921640.md#insn-00921664) · [`0092166c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921640.md#insn-0092166c)

~~~diff
- 00921660 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00921660 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00921660 bytes 080000f9
- 00921664 ["INT_NOTEQUAL", "tmp:0:1", ["register:40b0:8", "const:0:8"]]
- 00921664 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 00921664 bytes f60a00b5
- 0092166c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3b0:8"]]
- 0092166c ["COPY", "tmp:1:8", ["const:0:8"]]
- 0092166c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 0092166c bytes 7fda01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c3043d80a7557343e628951eb00984f"></a>

### [`00921844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921844.md) → [`00923fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923fa0.md) FUN_00923fa0

採用 · 移動量 `+0x275c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00921640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921640.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00923d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923d9c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00921854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921844.md#insn-00921854)
- 新版 [`00923fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923fa0.md#insn-00923fb0)

~~~diff
- 00921854 ["INT_ADD", "register:40f0:8", ["const:921854:8", "const:4:8"]]
- 00921854 ["CALL", null, ["callee:00923d9c:8"]]
+ 00923fb0 ["INT_ADD", "register:40f0:8", ["const:923fb0:8", "const:4:8"]]
+ 00923fb0 ["CALL", null, ["callee:00923d9c:8"]]
- 00921854 bytes 7bffff97
+ 00923fb0 bytes 7bffff97
~~~


<a id="compare-c6b01d5ab20473c768dd58d14210a533"></a>

### [`00921868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921868.md) → [`00923fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923fc4.md) FUN_00923fc4

採用 · 移動量 `+0x275c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0090b348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0090b/0090b348.md) [`00921868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921868.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`0090db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0090d/0090db10.md) [`00923fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00923/00923fc4.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.88% / 新版 80.88%

CFGの説明率　旧版 35.64% / 新版 34.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 26件, `store_condition` 1件, `unresolved_branch_alignment` 15件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092189c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00921c64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00921cc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0092189c",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "unmatched:009218bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924224"
      ]
    ],
    [
      "unmatched:00921924",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924860"
      ]
    ]
  ],
  "added": [
    [
      "00923ff8",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00924018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924224"
      ]
    ],
    [
      "00924080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924860"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0092189c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921868.md#insn-0092189c) · [`009218b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921868.md#insn-009218b4) · [`009218bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/00921868.md#insn-009218bc)

~~~diff
- 0092189c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0092189c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 0092189c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0092189c bytes a9831ef8
- 009218b4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 009218b4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 009218b4 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 009218b4 ["COPY", "register:40c0:8", ["tmp:0:8"]]
- 009218b4 bytes 38019a9a
- 009218bc ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 009218bc ["CBRANCH", null, ["local:b36:8", "tmp:0:1"]]
- 009218bc bytes 63100054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e42b7df051d1c0b453108e4322f382a4"></a>

### [`00922254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922254.md) → [`009249b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00924/009249b0.md) FUN_009249b0

採用 · 移動量 `+0x275c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`00905d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00905/00905d1c.md) [`00922254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922254.md) [`00a71070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a71/00a71070.md) [`00a74818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a74/00a74818.md) [`00a7d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7d/00a7d7dc.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 6件 [`009084e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00908/009084e8.md) [`009249b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00924/009249b0.md) [`00a743cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a74/00a743cc.md) [`00a77b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a77/00a77b70.md) [`00a80b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a80/00a80b34.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.36% / 新版 72.36%

CFGの説明率　旧版 28.27% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 20件, `store_condition` 1件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00922258"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00922258"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00922644"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00922258",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:009222a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924c04"
      ]
    ],
    [
      "unmatched:009222bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924c04"
      ]
    ]
  ],
  "added": [
    [
      "009249b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00924a00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924c04"
      ]
    ],
    [
      "00924a18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00924c04"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922254.md#insn-00922258) · [`009222a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922254.md#insn-009222a4) · [`009222bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922254.md#insn-009222bc)

~~~diff
- 00922258 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00922258 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00922258 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00922258 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00922258 bytes fd7b08a9
- 009222a4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 009222a4 ["CBRANCH", null, ["local:b35:8", "tmp:0:1"]]
- 009222a4 bytes 23100054
- 009222bc ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 009222bc ["CBRANCH", null, ["local:b35:8", "tmp:0:1"]]
- 009222bc bytes 6b0f0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81a174baadcf2931b4732f63e94765b7"></a>

### [`00922ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ad4.md) → [`00925230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925230.md) FUN_00925230

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925254",
      "incomplete_value": false,
      "site": "00925254",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922af8",
      "incomplete_value": false,
      "site": "00922af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "00925254",
      "DATA",
      [
        "storage",
        "00c871c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00925254",
      "DATA",
      [
        "storage",
        "00c8ab60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ad4.md#insn-00922ae8) · [`00922af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ad4.md#insn-00922af0) · [`00922af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ad4.md#insn-00922af4)
- 新版 [`00925244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925230.md#insn-00925244) · [`0092524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925230.md#insn-0092524c) · [`00925250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925230.md#insn-00925250)

~~~diff
- 00922ae8 ["INT_ADD", "register:40f0:8", ["const:922ae8:8", "const:4:8"]]
- 00922ae8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00925244 ["INT_ADD", "register:40f0:8", ["const:925244:8", "const:4:8"]]
+ 00925244 ["CALL", null, ["callee:00c5cae0:8"]]
- 00922ae8 bytes b6d90c94
+ 00925244 bytes 27de0c94
- 00922af0 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 0092524c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922af0 bytes 281b00b0
+ 0092524c bytes 281b00b0
- 00922af4 ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 00922af4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922af4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922af4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925250 ["COPY", "tmp:0:8", ["const:b60:8"]]
+ 00925250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922af4 bytes 08010791
+ 00925250 bytes 08812d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0b4934e9f4c27af32de1a637c28e878"></a>

### [`00922b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922b6c.md) → [`009252c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009252c8.md) FUN_009252c8

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009252ec",
      "incomplete_value": false,
      "site": "009252ec",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922b90",
      "incomplete_value": false,
      "site": "00922b90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:240:8"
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
      "009252ec",
      "DATA",
      [
        "storage",
        "00c87240",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009252ec",
      "DATA",
      [
        "storage",
        "00c8abe0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922b6c.md#insn-00922b80) · [`00922b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922b6c.md#insn-00922b88) · [`00922b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922b6c.md#insn-00922b8c)
- 新版 [`009252dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009252c8.md#insn-009252dc) · [`009252e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009252c8.md#insn-009252e4) · [`009252e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009252c8.md#insn-009252e8)

~~~diff
- 00922b80 ["INT_ADD", "register:40f0:8", ["const:922b80:8", "const:4:8"]]
- 00922b80 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009252dc ["INT_ADD", "register:40f0:8", ["const:9252dc:8", "const:4:8"]]
+ 009252dc ["CALL", null, ["callee:00c5cae0:8"]]
- 00922b80 bytes 90d90c94
+ 009252dc bytes 01de0c94
- 00922b88 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 009252e4 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922b88 bytes 281b00b0
+ 009252e4 bytes 281b00b0
- 00922b8c ["COPY", "tmp:0:8", ["const:240:8"]]
- 00922b8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922b8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922b8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009252e8 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 009252e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009252e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009252e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922b8c bytes 08010991
+ 009252e8 bytes 08812f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee1a94041c9ca7a381776babd3f8a4fb"></a>

### [`00922bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922bf8.md) → [`00925354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925354.md) FUN_00925354

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925368",
      "incomplete_value": false,
      "site": "0092536c",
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
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922c0c",
      "incomplete_value": false,
      "site": "00922c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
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
      "0092536c",
      "DATA",
      [
        "storage",
        "00c872c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092536c",
      "DATA",
      [
        "storage",
        "00c8ac60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922bf8.md#insn-00922c04) · [`00922c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922bf8.md#insn-00922c08) · [`00922c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922bf8.md#insn-00922c0c)
- 新版 [`00925360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925354.md#insn-00925360) · [`00925364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925354.md#insn-00925364) · [`00925368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925354.md#insn-00925368)

~~~diff
- 00922c04 ["INT_ADD", "register:40f0:8", ["const:922c04:8", "const:4:8"]]
- 00922c04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00925360 ["INT_ADD", "register:40f0:8", ["const:925360:8", "const:4:8"]]
+ 00925360 ["CALL", null, ["callee:00c5cae0:8"]]
- 00922c04 bytes 6fd90c94
+ 00925360 bytes e0dd0c94
- 00922c08 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 00925364 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922c08 bytes 281b00b0
+ 00925364 bytes 281b00b0
- 00922c0c ["COPY", "tmp:0:8", ["const:2c0:8"]]
- 00922c0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922c0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922c0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925368 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 00925368 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925368 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925368 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922c0c bytes 08010b91
+ 00925368 bytes 08813191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4823b9e309211b57ffe2e2ddf47b2257"></a>

### [`00922c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922c34.md) → [`00925390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925390.md) FUN_00925390

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "009253b4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00922c58",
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
      "009253b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "009253b4",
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

- 旧版 [`00922c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922c34.md#insn-00922c58) · [`00922c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922c34.md#insn-00922c64)
- 新版 [`009253b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925390.md#insn-009253b4) · [`009253c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925390.md#insn-009253c0)

~~~diff
- 00922c58 ["INT_ADD", "register:40f0:8", ["const:922c58:8", "const:4:8"]]
- 00922c58 ["CALL", null, ["ram:47b064:8"]]
+ 009253b4 ["INT_ADD", "register:40f0:8", ["const:9253b4:8", "const:4:8"]]
+ 009253b4 ["CALL", null, ["ram:47d294:8"]]
- 00922c58 bytes 0361ed97
+ 009253b4 bytes b85fed97
- 00922c64 ["INT_ADD", "register:40f0:8", ["const:922c64:8", "const:4:8"]]
- 00922c64 ["CALL", null, ["callee:0047f374:8"]]
+ 009253c0 ["INT_ADD", "register:40f0:8", ["const:9253c0:8", "const:4:8"]]
+ 009253c0 ["CALL", null, ["callee:0047f374:8"]]
- 00922c64 bytes 3869ed97
+ 009253c0 bytes ed67ed97
~~~


<a id="compare-559248d44230fa57c9a601bd2bca2a31"></a>

### [`00922ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ca8.md) → [`00925404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925404.md) FUN_00925404

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925418",
      "incomplete_value": false,
      "site": "0092541c",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922cbc",
      "incomplete_value": false,
      "site": "00922cc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:340:8"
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
      "0092541c",
      "DATA",
      [
        "storage",
        "00c87340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092541c",
      "DATA",
      [
        "storage",
        "00c8ace0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ca8.md#insn-00922cb4) · [`00922cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ca8.md#insn-00922cb8) · [`00922cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ca8.md#insn-00922cbc)
- 新版 [`00925410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925404.md#insn-00925410) · [`00925414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925404.md#insn-00925414) · [`00925418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925404.md#insn-00925418)

~~~diff
- 00922cb4 ["INT_ADD", "register:40f0:8", ["const:922cb4:8", "const:4:8"]]
- 00922cb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00925410 ["INT_ADD", "register:40f0:8", ["const:925410:8", "const:4:8"]]
+ 00925410 ["CALL", null, ["callee:00c5cae0:8"]]
- 00922cb4 bytes 43d90c94
+ 00925410 bytes b4dd0c94
- 00922cb8 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 00925414 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922cb8 bytes 281b00b0
+ 00925414 bytes 281b00b0
- 00922cbc ["COPY", "tmp:0:8", ["const:340:8"]]
- 00922cbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922cbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922cbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925418 ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 00925418 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925418 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925418 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922cbc bytes 08010d91
+ 00925418 bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-affa49240bc7aaa41681ab9947a51811"></a>

### [`00922ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ce4.md) → [`00925440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925440.md) FUN_00925440

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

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
      "site": "00925468",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00922d0c",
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
      "00925468",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00925468",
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

- 旧版 [`00922d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ce4.md#insn-00922d0c) · [`00922d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922ce4.md#insn-00922d18)
- 新版 [`00925468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925440.md#insn-00925468) · [`00925474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925440.md#insn-00925474)

~~~diff
- 00922d0c ["INT_ADD", "register:40f0:8", ["const:922d0c:8", "const:4:8"]]
- 00922d0c ["CALL", null, ["ram:47b064:8"]]
+ 00925468 ["INT_ADD", "register:40f0:8", ["const:925468:8", "const:4:8"]]
+ 00925468 ["CALL", null, ["ram:47d294:8"]]
- 00922d0c bytes d660ed97
+ 00925468 bytes 8b5fed97
- 00922d18 ["INT_ADD", "register:40f0:8", ["const:922d18:8", "const:4:8"]]
- 00922d18 ["CALL", null, ["callee:0047f374:8"]]
+ 00925474 ["INT_ADD", "register:40f0:8", ["const:925474:8", "const:4:8"]]
+ 00925474 ["CALL", null, ["callee:0047f374:8"]]
- 00922d18 bytes 0b69ed97
+ 00925474 bytes c067ed97
~~~


<a id="compare-87af885ada1b74ef83c25c3953cd2a0c"></a>

### [`00922d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d5c.md) → [`009254b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254b8.md) FUN_009254b8

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009254cc",
      "incomplete_value": false,
      "site": "009254d0",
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
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922d70",
      "incomplete_value": false,
      "site": "00922d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:3c0:8"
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
      "009254d0",
      "DATA",
      [
        "storage",
        "00c873c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009254d0",
      "DATA",
      [
        "storage",
        "00c8ad60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d5c.md#insn-00922d68) · [`00922d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d5c.md#insn-00922d6c) · [`00922d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d5c.md#insn-00922d70)
- 新版 [`009254c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254b8.md#insn-009254c4) · [`009254c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254b8.md#insn-009254c8) · [`009254cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254b8.md#insn-009254cc)

~~~diff
- 00922d68 ["INT_ADD", "register:40f0:8", ["const:922d68:8", "const:4:8"]]
- 00922d68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009254c4 ["INT_ADD", "register:40f0:8", ["const:9254c4:8", "const:4:8"]]
+ 009254c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00922d68 bytes 16d90c94
+ 009254c4 bytes 87dd0c94
- 00922d6c ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 009254c8 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922d6c bytes 281b00b0
+ 009254c8 bytes 281b00b0
- 00922d70 ["COPY", "tmp:0:8", ["const:3c0:8"]]
- 00922d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009254cc ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 009254cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009254cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009254cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922d70 bytes 08010f91
+ 009254cc bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4a4d053c61a7dabea94d502be8d4607"></a>

### [`00922d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d98.md) → [`009254f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254f4.md) FUN_009254f4

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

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
      "site": "0092551c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00922dc0",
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
      "0092551c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0092551c",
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

- 旧版 [`00922dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d98.md#insn-00922dc0) · [`00922dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922d98.md#insn-00922dcc)
- 新版 [`0092551c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254f4.md#insn-0092551c) · [`00925528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009254f4.md#insn-00925528)

~~~diff
- 00922dc0 ["INT_ADD", "register:40f0:8", ["const:922dc0:8", "const:4:8"]]
- 00922dc0 ["CALL", null, ["ram:47b064:8"]]
+ 0092551c ["INT_ADD", "register:40f0:8", ["const:92551c:8", "const:4:8"]]
+ 0092551c ["CALL", null, ["ram:47d294:8"]]
- 00922dc0 bytes a960ed97
+ 0092551c bytes 5e5fed97
- 00922dcc ["INT_ADD", "register:40f0:8", ["const:922dcc:8", "const:4:8"]]
- 00922dcc ["CALL", null, ["callee:0047f374:8"]]
+ 00925528 ["INT_ADD", "register:40f0:8", ["const:925528:8", "const:4:8"]]
+ 00925528 ["CALL", null, ["callee:0047f374:8"]]
- 00922dcc bytes de68ed97
+ 00925528 bytes 9367ed97
~~~


<a id="compare-f95fc6696bb99f7f935cffa0d7705434"></a>

### [`00922e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922e10.md) → [`0092556c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/0092556c.md) FUN_0092556c

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925580",
      "incomplete_value": false,
      "site": "00925584",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00922e24",
      "incomplete_value": false,
      "site": "00922e28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:440:8"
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
      "00925584",
      "DATA",
      [
        "storage",
        "00c87440",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00925584",
      "DATA",
      [
        "storage",
        "00c8ade0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00922e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922e10.md#insn-00922e1c) · [`00922e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922e10.md#insn-00922e20) · [`00922e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00922/00922e10.md#insn-00922e24)
- 新版 [`00925578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/0092556c.md#insn-00925578) · [`0092557c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/0092556c.md#insn-0092557c) · [`00925580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/0092556c.md#insn-00925580)

~~~diff
- 00922e1c ["INT_ADD", "register:40f0:8", ["const:922e1c:8", "const:4:8"]]
- 00922e1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00925578 ["INT_ADD", "register:40f0:8", ["const:925578:8", "const:4:8"]]
+ 00925578 ["CALL", null, ["callee:00c5cae0:8"]]
- 00922e1c bytes e9d80c94
+ 00925578 bytes 5add0c94
- 00922e20 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 0092557c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00922e20 bytes 281b00b0
+ 0092557c bytes 281b00b0
- 00922e24 ["COPY", "tmp:0:8", ["const:440:8"]]
- 00922e24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00922e24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00922e24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925580 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 00925580 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925580 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925580 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00922e24 bytes 08011191
+ 00925580 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3fa179d354de88e0f24e8fd3bf401ab"></a>

### [`009230cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009230cc.md) → [`00925828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925828.md) FUN_00925828

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0092584c",
      "incomplete_value": false,
      "site": "0092584c",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009230f0",
      "incomplete_value": false,
      "site": "009230f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:4c0:8"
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
      "0092584c",
      "DATA",
      [
        "storage",
        "00c874c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092584c",
      "DATA",
      [
        "storage",
        "00c8ae60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009230e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009230cc.md#insn-009230e0) · [`009230e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009230cc.md#insn-009230e8) · [`009230ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009230cc.md#insn-009230ec)
- 新版 [`0092583c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925828.md#insn-0092583c) · [`00925844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925828.md#insn-00925844) · [`00925848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925828.md#insn-00925848)

~~~diff
- 009230e0 ["INT_ADD", "register:40f0:8", ["const:9230e0:8", "const:4:8"]]
- 009230e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0092583c ["INT_ADD", "register:40f0:8", ["const:92583c:8", "const:4:8"]]
+ 0092583c ["CALL", null, ["callee:00c5cae0:8"]]
- 009230e0 bytes 38d80c94
+ 0092583c bytes a9dc0c94
- 009230e8 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 00925844 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009230e8 bytes 281b0090
+ 00925844 bytes 281b00b0
- 009230ec ["COPY", "tmp:0:8", ["const:4c0:8"]]
- 009230ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009230ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009230ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925848 ["COPY", "tmp:0:8", ["const:e60:8"]]
+ 00925848 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925848 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925848 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009230ec bytes 08011391
+ 00925848 bytes 08813991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1157580805e324a9d8d673f3332319fc"></a>

### [`00923178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923178.md) → [`009258d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009258d4.md) FUN_009258d4

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009258f8",
      "incomplete_value": false,
      "site": "009258f8",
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
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0092319c",
      "incomplete_value": false,
      "site": "0092319c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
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
      "009258f8",
      "DATA",
      [
        "storage",
        "00c87540",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009258f8",
      "DATA",
      [
        "storage",
        "00c8aee0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0092318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923178.md#insn-0092318c) · [`00923194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923178.md#insn-00923194) · [`00923198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923178.md#insn-00923198)
- 新版 [`009258e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009258d4.md#insn-009258e8) · [`009258f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009258d4.md#insn-009258f0) · [`009258f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/009258d4.md#insn-009258f4)

~~~diff
- 0092318c ["INT_ADD", "register:40f0:8", ["const:92318c:8", "const:4:8"]]
- 0092318c ["CALL", null, ["callee:00c5cae0:8"]]
+ 009258e8 ["INT_ADD", "register:40f0:8", ["const:9258e8:8", "const:4:8"]]
+ 009258e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0092318c bytes 0dd80c94
+ 009258e8 bytes 7edc0c94
- 00923194 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 009258f0 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00923194 bytes 281b0090
+ 009258f0 bytes 281b00b0
- 00923198 ["COPY", "tmp:0:8", ["const:540:8"]]
- 00923198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00923198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00923198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009258f4 ["COPY", "tmp:0:8", ["const:ee0:8"]]
+ 009258f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009258f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009258f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00923198 bytes 08011591
+ 009258f4 bytes 08813b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e85fcc703f6f55651a2da2ba8f13df8"></a>

### [`009231c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009231c8.md) → [`00925924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925924.md) FUN_00925924

採用 · 移動量 `+0x275c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 17件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`008bcde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bcde4.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 90.11% / 新版 90.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_value` 4件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009259c4",
      "incomplete_value": true,
      "site": "009259d4",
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
                "const:9de:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00923268",
      "incomplete_value": true,
      "site": "00923278",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:d3d:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009259f4",
      "incomplete_value": false,
      "site": "009259f4",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00923298",
      "incomplete_value": false,
      "site": "00923298",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009233b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00925964",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00925980",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "009259c4",
      "READ",
      [
        "storage",
        "002add3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00925964",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00925980",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "009259c4",
      "READ",
      [
        "storage",
        "002ae9de",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00923208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009231c8.md#insn-00923208) · [`00923224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009231c8.md#insn-00923224) · [`009232c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009231c8.md#insn-009232c0)
- 新版 [`00925964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925924.md#insn-00925964) · [`00925980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925924.md#insn-00925980) · [`00925a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925924.md#insn-00925a1c)

~~~diff
- 00923208 ["INT_ADD", "register:40f0:8", ["const:923208:8", "const:4:8"]]
- 00923208 ["CALL", null, ["ram:47b064:8"]]
+ 00925964 ["INT_ADD", "register:40f0:8", ["const:925964:8", "const:4:8"]]
+ 00925964 ["CALL", null, ["ram:47d294:8"]]
- 00923208 bytes 975fed97
+ 00925964 bytes 4c5eed97
- 00923224 ["INT_ADD", "register:40f0:8", ["const:923224:8", "const:4:8"]]
- 00923224 ["CALL", null, ["ram:47b064:8"]]
+ 00925980 ["INT_ADD", "register:40f0:8", ["const:925980:8", "const:4:8"]]
+ 00925980 ["CALL", null, ["ram:47d294:8"]]
- 00923224 bytes 905fed97
+ 00925980 bytes 455eed97
- 009232c0 ["INT_ADD", "register:40f0:8", ["const:9232c0:8", "const:4:8"]]
- 009232c0 ["CALL", null, ["callee:008bec38:8"]]
+ 00925a1c ["INT_ADD", "register:40f0:8", ["const:925a1c:8", "const:4:8"]]
+ 00925a1c ["CALL", null, ["callee:008bec38:8"]]
- 009232c0 bytes 6664fe97
+ 00925a1c bytes 8764fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38853a58159d3c9186e13d1e2644b620"></a>

### [`009235cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009235cc.md) → [`00925d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d28.md) FUN_00925d28

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925d48",
      "incomplete_value": false,
      "site": "00925d4c",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009235ec",
      "incomplete_value": false,
      "site": "009235f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00925d4c",
      "DATA",
      [
        "storage",
        "00c875b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00925d4c",
      "DATA",
      [
        "storage",
        "00c8af50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009235e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009235cc.md#insn-009235e0) · [`009235e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009235cc.md#insn-009235e8) · [`009235ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009235cc.md#insn-009235ec)
- 新版 [`00925d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d28.md#insn-00925d3c) · [`00925d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d28.md#insn-00925d44) · [`00925d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d28.md#insn-00925d48)

~~~diff
- 009235e0 ["INT_ADD", "register:40f0:8", ["const:9235e0:8", "const:4:8"]]
- 009235e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00925d3c ["INT_ADD", "register:40f0:8", ["const:925d3c:8", "const:4:8"]]
+ 00925d3c ["CALL", null, ["callee:00c5cae0:8"]]
- 009235e0 bytes f8d60c94
+ 00925d3c bytes 69db0c94
- 009235e8 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 00925d44 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009235e8 bytes 281b0090
+ 00925d44 bytes 281b00b0
- 009235ec ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 009235ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009235ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009235ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925d48 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 00925d48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925d48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925d48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009235ec bytes 08c11691
+ 00925d48 bytes 08413d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4143db5c4818157ea60ba363040f8f6"></a>

### [`00923604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923604.md) → [`00925d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d60.md) FUN_00925d60

採用 · 移動量 `+0x275c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00925d64",
      "incomplete_value": false,
      "site": "00925d68",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00923608",
      "incomplete_value": false,
      "site": "0092360c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00925d68",
      "DATA",
      [
        "storage",
        "00c875b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00925d68",
      "DATA",
      [
        "storage",
        "00c8af50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00923604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923604.md#insn-00923604) · [`00923608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923604.md#insn-00923608)
- 新版 [`00925d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d60.md#insn-00925d60) · [`00925d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00925/00925d60.md#insn-00925d64)

~~~diff
- 00923604 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 00925d60 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 00923604 bytes 281b0090
+ 00925d60 bytes 281b00b0
- 00923608 ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 00923608 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00923608 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00923608 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00925d64 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 00925d64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00925d64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00925d64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00923608 bytes 08c11691
+ 00925d64 bytes 08413d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94b3a7b641cb5c36955cb8384e456208"></a>

### [`00923da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923da0.md) → [`00926500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00926/00926500.md) _INIT_179

採用 · 移動量 `+0x2760` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "0092653c",
      "incomplete_value": true,
      "site": "00926558",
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
      "definition_site": "00923ddc",
      "incomplete_value": true,
      "site": "00923df8",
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
      "definition_site": "00926560",
      "incomplete_value": true,
      "site": "0092657c",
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
      "definition_site": "00923e00",
      "incomplete_value": true,
      "site": "00923e1c",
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
      "definition_site": "00926580",
      "incomplete_value": true,
      "site": "0092659c",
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
      "definition_site": "00923e20",
      "incomplete_value": true,
      "site": "00923e3c",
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
      "0092653c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00926560",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00926580",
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
      "0092653c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00926560",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "00926580",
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

- 旧版 [`00923f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923da0.md#insn-00923f00) · [`00923fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923da0.md#insn-00923fd4) · [`00923dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/00923da0.md#insn-00923dc8)
- 新版 [`00926660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00926/00926500.md#insn-00926660) · [`00926734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00926/00926500.md#insn-00926734) · [`00926528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00926/00926500.md#insn-00926528)

~~~diff
- 00923f00 ["INT_ADD", "register:40f0:8", ["const:923f00:8", "const:4:8"]]
- 00923f00 ["CALL", null, ["callee:0043dd98:8"]]
+ 00926660 ["INT_ADD", "register:40f0:8", ["const:926660:8", "const:4:8"]]
+ 00926660 ["CALL", null, ["callee:0043dd98:8"]]
- 00923f00 bytes 1a5fec97
+ 00926660 bytes ce5dec97
- 00923fd4 ["INT_ADD", "register:40f0:8", ["const:923fd4:8", "const:4:8"]]
- 00923fd4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00926734 ["INT_ADD", "register:40f0:8", ["const:926734:8", "const:4:8"]]
+ 00926734 ["CALL", null, ["callee:00c5ca80:8"]]
- 00923fd4 bytes 63d40c94
+ 00926734 bytes d3d80c94
- 00923dc8 ["COPY", "register:4098:8", ["const:1124000:8"]]
+ 00926528 ["COPY", "register:4098:8", ["const:1153000:8"]]
- 00923dc8 bytes 134000b0
+ 00926528 bytes 734100b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abaa801093081e0a2dd77c89559d99e3"></a>

### [`00926898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00926/00926898.md) → [`00929014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00929/00929014.md) FUN_00929014

採用 · 移動量 `+0x277c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`00925c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00925/00925c30.md) · 呼出先 15件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`008babc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008babc4.md) [`008bc458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bc/008bc458.md)
- 新版 呼出元 2件 [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) [`0092838c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00928/0092838c.md) · 呼出先 15件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0059a45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a45c.md) [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`008bd3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd3a4.md) [`008bec38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008be/008bec38.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.73% / 新版 86.73%

CFGの説明率　旧版 52.86% / 新版 55.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00926948"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00926a70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00926a74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009268c4",
      "DATA",
      [
        "storage",
        "00393ca8",
        null,
        "byte[83]"
      ]
    ],
    [
      "00929068",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "009290b0",
      "READ",
      [
        "storage",
        "002b6865",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00929040",
      "DATA",
      [
        "storage",
        "003be210",
        null,
        "qword"
      ]
    ],
    [
      "00929068",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6a520"
      ]
    ],
    [
      "009290b0",
      "READ",
      [
        "storage",
        "002b7645",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009268ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00926/00926898.md#insn-009268ec) · [`00926948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00926/00926898.md#insn-00926948) · [`00926960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00926/00926898.md#insn-00926960)
- 新版 [`00929068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00929/00929014.md#insn-00929068)

~~~diff
- 009268ec ["INT_ADD", "register:40f0:8", ["const:9268ec:8", "const:4:8"]]
- 009268ec ["CALL", null, ["ram:a670d4:8"]]
+ 00929068 ["INT_ADD", "register:40f0:8", ["const:929068:8", "const:4:8"]]
+ 00929068 ["CALL", null, ["ram:a6a520:8"]]
- 009268ec bytes fa010594
+ 00929068 bytes 2e050594
- 00926948 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00926948 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:61:8"]]
- 00926948 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00926948 bytes e91306f8
- 00926960 ["COPY", "register:0:8", ["register:4048:8"]]
- 00926960 ["INT_ADD", "register:40f0:8", ["const:926960:8", "const:4:8"]]
- 00926960 ["CALLIND", null, ["register:0:8"]]
- 00926960 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6540171ca79bbb1a507c58c20256605"></a>

### [`00927918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md) → [`0092a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092a090.md) FUN_0092a090

採用 · 移動量 `+0x2778` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00924130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00924/00924130.md) · 呼出先 25件 [`0046eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eaf0.md) [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md) [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md) [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md)
- 新版 呼出元 1件 [`00926890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00926/00926890.md) · 呼出先 25件 [`00470d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d20.md) [`00470d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d64.md) [`00470f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470f10.md) [`00471498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471498.md) [`00471654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471654.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 51.31% / 新版 51.31%

CFGの説明率　旧版 22.32% / 新版 22.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_condition` 3件, `unresolved_branch_alignment` 16件, `unresolved_call_alignment` 29件, `unresolved_store_alignment` 69件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00927928"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00927928"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092792c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00927928",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0092792c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00927930",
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
      "0092a0a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0092a0a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0092a0a8",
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

- 旧版 [`00927928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md#insn-00927928) · [`0092792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md#insn-0092792c) · [`00927930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md#insn-00927930)

~~~diff
- 00927928 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00927928 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00927928 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 00927928 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00927928 bytes f85f0ca9
- 0092792c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0092792c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0092792c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 0092792c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0092792c bytes f6570da9
- 00927930 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00927930 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00927930 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 00927930 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00927930 bytes f44f0ea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e668cda0011c0523c2aa3518e02497e"></a>

### [`009281c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md) → [`0092a940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092a940.md) FUN_0092a940

採用 · 移動量 `+0x2778` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00928404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928404.md) · 呼出先 6件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00672f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672f48.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0092ab7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092ab7c.md) · 呼出先 6件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md) [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md) [`00674f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674f8c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.83% / 新版 74.83%

CFGの説明率　旧版 28.81% / 新版 27.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009281e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0092a960"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009281ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009281e8",
      "DATA",
      [
        "storage",
        "00c87858",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:009281ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092a9c8"
      ]
    ],
    [
      "unmatched:00928214",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092a97c"
      ]
    ]
  ],
  "added": [
    [
      "0092a960",
      "DATA",
      [
        "storage",
        "00c8b1f8",
        null,
        "pointer"
      ]
    ],
    [
      "0092a964",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092a9c8"
      ]
    ],
    [
      "0092a98c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092a97c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009281e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md#insn-009281e8) · [`009281ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md#insn-009281ec) · [`00928214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md#insn-00928214)

~~~diff
- 009281e8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 009281e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 009281e8 bytes 080000f9
- 009281ec ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 009281ec ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 009281ec bytes 350300b4
- 00928214 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00928214 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00928214 bytes 94ffffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c9d29e375c3962db15a0bd7c44a6df1"></a>

### [`00928404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928404.md) → [`0092ab7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092ab7c.md) FUN_0092ab7c

採用 · 移動量 `+0x2778` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`009281c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0092a940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092a940.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00928414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928404.md#insn-00928414)
- 新版 [`0092ab8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092ab7c.md#insn-0092ab8c)

~~~diff
- 00928414 ["INT_ADD", "register:40f0:8", ["const:928414:8", "const:4:8"]]
- 00928414 ["CALL", null, ["callee:0092a940:8"]]
+ 0092ab8c ["INT_ADD", "register:40f0:8", ["const:92ab8c:8", "const:4:8"]]
+ 0092ab8c ["CALL", null, ["callee:0092a940:8"]]
- 00928414 bytes 6dffff97
+ 0092ab8c bytes 6dffff97
~~~


<a id="compare-6cde73d27716c21b623b5855f58a6402"></a>

### [`0092842c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092842c.md) → [`0092aba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092aba4.md) FUN_0092aba4

採用 · 移動量 `+0x2778` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0092abc4",
      "incomplete_value": false,
      "site": "0092abc8",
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
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0092844c",
      "incomplete_value": false,
      "site": "00928450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:878:8"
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
      "0092abc8",
      "DATA",
      [
        "storage",
        "00c87878",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092abc8",
      "DATA",
      [
        "storage",
        "00c8b218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00928440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092842c.md#insn-00928440) · [`00928448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092842c.md#insn-00928448) · [`0092844c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092842c.md#insn-0092844c)
- 新版 [`0092abb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092aba4.md#insn-0092abb8) · [`0092abc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092aba4.md#insn-0092abc0) · [`0092abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092aba4.md#insn-0092abc4)

~~~diff
- 00928440 ["INT_ADD", "register:40f0:8", ["const:928440:8", "const:4:8"]]
- 00928440 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0092abb8 ["INT_ADD", "register:40f0:8", ["const:92abb8:8", "const:4:8"]]
+ 0092abb8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00928440 bytes 60c30c94
+ 0092abb8 bytes cac70c94
- 00928448 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 0092abc0 ["COPY", "register:4040:8", ["const:c8b000:8"]]
- 00928448 bytes e81a00f0
+ 0092abc0 bytes 081b00b0
- 0092844c ["COPY", "tmp:0:8", ["const:878:8"]]
- 0092844c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0092844c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0092844c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0092abc4 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 0092abc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0092abc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0092abc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0092844c bytes 08e12191
+ 0092abc4 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1435c2b9d03584243cc50347628930e"></a>

### [`00928464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928464.md) → [`0092abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abdc.md) FUN_0092abdc

採用 · 移動量 `+0x2778` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0092abe0",
      "incomplete_value": false,
      "site": "0092abe4",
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
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00928468",
      "incomplete_value": false,
      "site": "0092846c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c87000:8"
          ],
          [
            "leaf",
            "const:878:8"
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
      "0092abe4",
      "DATA",
      [
        "storage",
        "00c87878",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092abe4",
      "DATA",
      [
        "storage",
        "00c8b218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00928464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928464.md#insn-00928464) · [`00928468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928464.md#insn-00928468)
- 新版 [`0092abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abdc.md#insn-0092abdc) · [`0092abe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abdc.md#insn-0092abe0)

~~~diff
- 00928464 ["COPY", "register:4040:8", ["const:c87000:8"]]
+ 0092abdc ["COPY", "register:4040:8", ["const:c8b000:8"]]
- 00928464 bytes e81a00f0
+ 0092abdc bytes 081b00b0
- 00928468 ["COPY", "tmp:0:8", ["const:878:8"]]
- 00928468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00928468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00928468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0092abe0 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 0092abe0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0092abe0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0092abe0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00928468 bytes 08e12191
+ 0092abe0 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3783a139fbd74b0afc86eca0a6868cd"></a>

### [`00928484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928484.md) → [`0092abfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abfc.md) FUN_0092abfc

採用 · 移動量 `+0x2778` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`009d9ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d9/009d9ba8.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`009dcc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009dc/009dcc78.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 68.75% / 新版 78.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "009284b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0092ac30",
      "incomplete_value": false,
      "site": "0092ac38",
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
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0092ac70",
      "value": [
        "leaf",
        "ram:9dcc78:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009284f8",
      "value": [
        "leaf",
        "ram:9d9ba8:8"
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
      "unmatched:009284b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "0092ac70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009d9ba8"
      ]
    ],
    [
      "0092ac8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00852b68"
      ]
    ]
  ],
  "added": [
    [
      "0092ac2c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "0092ac70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009dcc78"
      ]
    ],
    [
      "0092ac8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008552c8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009284b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928484.md#insn-009284b4) · [`009284c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928484.md#insn-009284c0) · [`009284f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928484.md#insn-009284f8)
- 新版 [`0092ac38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abfc.md#insn-0092ac38) · [`0092ac70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092abfc.md#insn-0092ac70)

~~~diff
- 009284b4 ["INT_ADD", "register:40f0:8", ["const:9284b4:8", "const:4:8"]]
- 009284b4 ["CALL", null, ["ram:47b064:8"]]
- 009284b4 bytes ec4aed97
- 009284c0 ["INT_ADD", "register:40f0:8", ["const:9284c0:8", "const:4:8"]]
- 009284c0 ["CALL", null, ["callee:0047f374:8"]]
+ 0092ac38 ["INT_ADD", "register:40f0:8", ["const:92ac38:8", "const:4:8"]]
+ 0092ac38 ["CALL", null, ["callee:0047f374:8"]]
- 009284c0 bytes 2153ed97
+ 0092ac38 bytes cf51ed97
- 009284f8 ["INT_ADD", "register:40f0:8", ["const:9284f8:8", "const:4:8"]]
- 009284f8 ["CALL", null, ["ram:9d9ba8:8"]]
+ 0092ac70 ["INT_ADD", "register:40f0:8", ["const:92ac70:8", "const:4:8"]]
+ 0092ac70 ["CALL", null, ["ram:9dcc78:8"]]
- 009284f8 bytes acc50294
+ 0092ac70 bytes 02c80294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eddf03e8e95bae5068d59fe47b0947da"></a>

### [`0092854c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092854c.md) → [`0092acc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092acc4.md) _INIT_180

採用 · 移動量 `+0x2778` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 57.06% / 新版 57.06%

CFGの説明率　旧版 84.85% / 新版 87.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928550"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928550"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928554"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00928550",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00928554",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00928558",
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
      "0092acc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0092accc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0092acd0",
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

- 旧版 [`00928550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092854c.md#insn-00928550) · [`00928554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092854c.md#insn-00928554) · [`00928558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/0092854c.md#insn-00928558)

~~~diff
- 00928550 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00928550 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00928550 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00928550 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928550 bytes fd7b0fa9
- 00928554 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00928554 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00928554 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00928554 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928554 bytes fc5710a9
- 00928558 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00928558 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00928558 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00928558 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928558 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84893c6dad6ad8a7c5b0ee58b6827ff3"></a>

### [`009288dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009288dc.md) → [`0092b054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092b054.md) _INIT_181

採用 · 移動量 `+0x2778` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 68.36% / 新版 68.36%

CFGの説明率　旧版 78.79% / 新版 78.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `unresolved_store_alignment` 29件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092890c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928934"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928958"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0092890c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00928918",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00928934",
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
      "0092b084",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0092b090",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0092b0ac",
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

- 旧版 [`0092890c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009288dc.md#insn-0092890c) · [`00928934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009288dc.md#insn-00928934) · [`00928958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009288dc.md#insn-00928958)

~~~diff
- 0092890c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0092890c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0092890c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0092890c bytes a9831ff8
- 00928934 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00928934 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00928934 bytes e013813c
- 00928958 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00928958 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00928958 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7678f3ed382cf7a704fe4c42edfb3daa"></a>

### [`00928c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928c6c.md) → [`0092b3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092b3e4.md) _INIT_182

採用 · 移動量 `+0x2778` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 72.88% / 新版 72.88%

CFGの説明率　旧版 44.44% / 新版 47.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 20件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928c70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928c70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00928c74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00928c70",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00928c74",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00928c78",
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
      "0092b3e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0092b3ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0092b3f0",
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

- 旧版 [`00928c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928c6c.md#insn-00928c70) · [`00928c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928c6c.md#insn-00928c74) · [`00928c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928c6c.md#insn-00928c78)

~~~diff
- 00928c70 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00928c70 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00928c70 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00928c70 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928c70 bytes fd7b0fa9
- 00928c74 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00928c74 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00928c74 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00928c74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928c74 bytes fc5710a9
- 00928c78 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00928c78 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00928c78 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00928c78 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00928c78 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad461fcda093d103a18f72615fef3bfe"></a>

### [`00929314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929314.md) → [`0092bc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092bc10.md) FUN_0092bc10

採用 · 移動量 `+0x28fc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00929680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0092bfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092bfb0.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 29.63% / 新版 32.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 6件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00929348"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00929380"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009293c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00929348",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bc58"
      ]
    ],
    [
      "unmatched:00929380",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bd70"
      ]
    ],
    [
      "unmatched:009293c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bccc"
      ]
    ]
  ],
  "added": [
    [
      "0092bc44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bc58"
      ]
    ],
    [
      "0092bc7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bd70"
      ]
    ],
    [
      "0092bcbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092bccc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00929348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929314.md#insn-00929348) · [`00929380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929314.md#insn-00929380) · [`009293c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929314.md#insn-009293c0)

~~~diff
- 00929348 ["CBRANCH", null, ["local:b4:8", "register:102:1"]]
- 00929348 bytes a2000054
- 00929380 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00929380 ["CBRANCH", null, ["local:b20:8", "tmp:0:1"]]
- 00929380 bytes a90700b5
- 009293c0 ["CBRANCH", null, ["local:b11:8", "register:102:1"]]
- 009293c0 bytes 82000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b79f79b470ccba25e2bd347a4ca1644"></a>

### [`00929680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md) → [`0092bfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092bfb0.md) FUN_0092bfb0

採用 · 移動量 `+0x2930` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00929508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929508.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`0092be34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092b/0092be34.md) · 呼出先 18件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.55% / 新版 81.55%

CFGの説明率　旧版 14.74% / 新版 13.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `store_condition` 1件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 21件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00929680"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00929680"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00929684"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00929680",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00929684",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00929688",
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
      "0092bfb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "0092bfb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0092bfb8",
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

- 旧版 [`00929680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md#insn-00929680) · [`00929684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md#insn-00929684) · [`00929688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929680.md#insn-00929688)

~~~diff
- 00929680 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00929680 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00929680 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00929680 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00929680 bytes fd7bbaa9
- 00929684 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00929684 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00929684 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00929684 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00929684 bytes fc6f01a9
- 00929688 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00929688 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00929688 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00929688 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00929688 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0373329b6958f78918e253d609e472dd"></a>

### [`0092a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a504.md) → [`0092d1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d1a0.md) FUN_0092d1a0

採用 · 移動量 `+0x2c9c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 2件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`00775df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00775/00775df8.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 50.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0092a520"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0092d1bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0092d1e0",
      "incomplete_value": false,
      "site": "0092d1e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0092a544",
      "incomplete_value": true,
      "site": "0092a548",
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
            "const:1b0:8"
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
      "unmatched:0092a520",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092d1dc"
      ]
    ],
    [
      "unmatched:0092a544",
      "PARAM",
      [
        "storage",
        "002a01b0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0092d1bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092d1dc"
      ]
    ],
    [
      "0092d1e0",
      "PARAM",
      [
        "storage",
        "002a0e30",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0092a520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a504.md#insn-0092a520) · [`0092a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a504.md#insn-0092a548)
- 新版 [`0092d1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d1a0.md#insn-0092d1e4) · [`0092d1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d1a0.md#insn-0092d1bc)

~~~diff
- 0092a520 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 0092a520 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 0092a520 bytes 080100b4
- 0092a548 ["INT_ADD", "register:40f0:8", ["const:92a548:8", "const:4:8"]]
- 0092a548 ["CALL", null, ["callee:00444ed0:8"]]
+ 0092d1e4 ["INT_ADD", "register:40f0:8", ["const:92d1e4:8", "const:4:8"]]
+ 0092d1e4 ["CALL", null, ["callee:00444ed0:8"]]
- 0092a548 bytes d661ec97
+ 0092d1e4 bytes 3b5fec97
+ 0092d1bc ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 0092d1bc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 0092d1bc bytes 080100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4263c9461bbb85daa0432432888b3814"></a>

### [`0092b018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b018.md) → [`0092dd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092dd44.md) FUN_0092dd44

採用 · 移動量 `+0x2d2c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0092a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a800.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0092d49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d49c.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 77.27% / 新版 77.27%

CFGの説明率　旧版 62.50% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b038"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0092dd70",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0092b044",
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
    "kind": "call_position_unpaired",
    "new": {
      "site": "0092dd64"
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
      "unmatched:0092b038",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:0092b040",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0092dd78"
      ]
    ],
    [
      "0092dd70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0092dd64",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "0092dd6c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0092dd78"
      ]
    ],
    [
      "0092dd70",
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

- 旧版 [`0092b038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b018.md#insn-0092b038) · [`0092b044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b018.md#insn-0092b044)
- 新版 [`0092dd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092dd44.md#insn-0092dd70) · [`0092dd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092dd44.md#insn-0092dd64)

~~~diff
- 0092b038 ["INT_ADD", "register:40f0:8", ["const:92b038:8", "const:4:8"]]
- 0092b038 ["CALL", null, ["ram:47b064:8"]]
- 0092b038 bytes 0b40ed97
- 0092b044 ["INT_ADD", "register:40f0:8", ["const:92b044:8", "const:4:8"]]
- 0092b044 ["CALL", null, ["ram:47b064:8"]]
+ 0092dd70 ["INT_ADD", "register:40f0:8", ["const:92dd70:8", "const:4:8"]]
+ 0092dd70 ["CALL", null, ["ram:47d294:8"]]
- 0092b044 bytes 0840ed97
+ 0092dd70 bytes 493ded97
+ 0092dd64 ["INT_ADD", "register:40f0:8", ["const:92dd64:8", "const:4:8"]]
+ 0092dd64 ["CALL", null, ["ram:47d294:8"]]
+ 0092dd64 bytes 4c3ded97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7a8b829c484ad4367ae7834d3bd4364"></a>

### [`0092b09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b09c.md) → [`0092ddc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092ddc8.md) FUN_0092ddc8

採用 · 移動量 `+0x2d2c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b0c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b0c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0092ddec"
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
      "unmatched:0092b0c0",
      "DATA",
      [
        "storage",
        "00c87978",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0092b0c4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0092b0c8",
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
      "0092ddec",
      "DATA",
      [
        "storage",
        "00c8b318",
        null,
        "undefined *"
      ]
    ],
    [
      "0092ddf0",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0092ddf4",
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

- 旧版 [`0092b0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b09c.md#insn-0092b0b0) · [`0092b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b09c.md#insn-0092b0c0) · [`0092b0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b09c.md#insn-0092b0cc)
- 新版 [`0092dddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092ddc8.md#insn-0092dddc)

~~~diff
- 0092b0b0 ["INT_ADD", "register:40f0:8", ["const:92b0b0:8", "const:4:8"]]
- 0092b0b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0092dddc ["INT_ADD", "register:40f0:8", ["const:92dddc:8", "const:4:8"]]
+ 0092dddc ["CALL", null, ["callee:00c5cae0:8"]]
- 0092b0b0 bytes 44b80c94
+ 0092dddc bytes 41bb0c94
- 0092b0c0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0092b0c0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0092b0c0 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 0092b0c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0092b0c0 bytes 082400a9
- 0092b0cc ["COPY", "register:0:8", ["register:40f0:8"]]
- 0092b0cc ["RETURN", null, ["register:0:8"]]
- 0092b0cc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3f00f17b38d402f31a7dda45e520fac"></a>

### [`0092b0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b0ec.md) → [`0092de18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092de18.md) FUN_0092de18

採用 · 移動量 `+0x2d2c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0092a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a800.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0092d49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092d49c.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 25.00% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b104"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0092de30"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0092de38",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0092b10c",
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
      "unmatched:0092b104",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0092b118"
      ]
    ],
    [
      "0092de38",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:0092b118",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0092de30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0092de44"
      ]
    ],
    [
      "0092de38",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "0092de44",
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

- 旧版 [`0092b104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b0ec.md#insn-0092b104) · [`0092b10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b0ec.md#insn-0092b10c) · [`0092b118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b0ec.md#insn-0092b118)
- 新版 [`0092de38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092d/0092de18.md#insn-0092de38)

~~~diff
- 0092b104 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 0092b104 bytes a0000054
- 0092b10c ["INT_ADD", "register:40f0:8", ["const:92b10c:8", "const:4:8"]]
- 0092b10c ["CALL", null, ["ram:47b064:8"]]
+ 0092de38 ["INT_ADD", "register:40f0:8", ["const:92de38:8", "const:4:8"]]
+ 0092de38 ["CALL", null, ["ram:47d294:8"]]
- 0092b10c bytes d63fed97
+ 0092de38 bytes 173ded97
- 0092b118 ["INT_ADD", "register:40f0:8", ["const:92b118:8", "const:4:8"]]
- 0092b118 ["CALL", null, ["ram:47b064:8"]]
- 0092b118 bytes d33fed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0faa5455001030a65aac29b81f4010fa"></a>

### [`0092b3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md) → [`0092e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e200.md) FUN_0092e200

採用 · 移動量 `+0x2e48` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0092b378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b378.md) [`0092b73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b73c.md) · 呼出先 10件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00550d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d2c.md) [`00598238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598238.md)
- 新版 呼出元 2件 [`0092e1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e1c0.md) [`0092e584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e584.md) · 呼出先 10件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`00552f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f5c.md) [`0059a468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a468.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 36.36% / 新版 42.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b460"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b464"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b468"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0092b458",
      "READ",
      [
        "storage",
        "002aefb2",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0092b45c",
      "READ",
      [
        "storage",
        "002aefb8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0092b460",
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
      "0092e2a0",
      "READ",
      [
        "storage",
        "002afc69",
        null,
        "string"
      ]
    ],
    [
      "0092e2a4",
      "READ",
      [
        "storage",
        "002afc6f",
        null,
        "string"
      ]
    ],
    [
      "0092e2a8",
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

- 旧版 [`0092b3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md#insn-0092b3f4) · [`0092b460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md#insn-0092b460) · [`0092b464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md#insn-0092b464)
- 新版 [`0092e23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e200.md#insn-0092e23c)

~~~diff
- 0092b3f4 ["INT_ADD", "register:40f0:8", ["const:92b3f4:8", "const:4:8"]]
- 0092b3f4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0092e23c ["INT_ADD", "register:40f0:8", ["const:92e23c:8", "const:4:8"]]
+ 0092e23c ["CALL", null, ["callee:00c5cd30:8"]]
- 0092b3f4 bytes 07b80c94
+ 0092e23c bytes bdba0c94
- 0092b460 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 0092b460 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:50:8"]]
- 0092b460 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0092b460 bytes e8430139
- 0092b464 ["COPY", "tmp:0:4", ["const:0:4"]]
- 0092b464 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 0092b464 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:5f:8"]]
- 0092b464 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 0092b464 bytes ff7f0139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a68c5030c5fd95c971763e17a3a7dd0"></a>

### [`0092b6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b6e4.md) → [`0092e52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e52c.md) FUN_0092e52c

採用 · 移動量 `+0x2e48` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b708"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0092e550"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0092e53c",
      "incomplete_value": false,
      "site": "0092e540",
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
      "unmatched:0092b708",
      "DATA",
      [
        "storage",
        "00c87b78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0092e550",
      "DATA",
      [
        "storage",
        "00c8b598",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0092b6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b6e4.md#insn-0092b6f8) · [`0092b708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b6e4.md#insn-0092b708)
- 新版 [`0092e540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e52c.md#insn-0092e540) · [`0092e550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e52c.md#insn-0092e550)

~~~diff
- 0092b6f8 ["INT_ADD", "register:40f0:8", ["const:92b6f8:8", "const:4:8"]]
- 0092b6f8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0092e540 ["INT_ADD", "register:40f0:8", ["const:92e540:8", "const:4:8"]]
+ 0092e540 ["CALL", null, ["callee:00c5cae0:8"]]
- 0092b6f8 bytes b2b60c94
+ 0092e540 bytes 68b90c94
- 0092b708 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0092b708 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0092b708 bytes 080000f9
+ 0092e550 ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 0092e550 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0092e550 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dfbb40577a38ca7a46fcc4cab704fab"></a>

### [`0092b77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b77c.md) → [`0092e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e5c4.md) _INIT_183

採用 · 移動量 `+0x2e48` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.71% / 新版 75.71%

CFGの説明率　旧版 66.67% / 新版 90.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b780"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b780"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092b784"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0092b780",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0092b784",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0092b788",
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
      "0092e5c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0092e5cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0092e5d0",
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

- 旧版 [`0092b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b77c.md#insn-0092b780) · [`0092b784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b77c.md#insn-0092b784) · [`0092b788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b77c.md#insn-0092b788)

~~~diff
- 0092b780 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0092b780 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0092b780 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 0092b780 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0092b780 bytes fd7b0fa9
- 0092b784 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0092b784 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0092b784 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 0092b784 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0092b784 bytes fc5710a9
- 0092b788 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0092b788 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0092b788 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 0092b788 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0092b788 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62127fe8373aa9f169171dc67c48b257"></a>

### [`0092ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092e/0092ee58.md) → [`00931ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00931/00931ca0.md) FUN_00931ca0

採用 · 移動量 `+0x2e48` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`0092bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092bb0c.md) [`0092f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md) [`009348c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/009348c4.md) [`009349ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/009349ec.md) [`00935198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935198.md) · 呼出先 4件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0093792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 6件 [`0092e954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092e/0092e954.md) [`0093281c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00932/0093281c.md) [`0093858c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/0093858c.md) [`009386b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009386b4.md) [`00938e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e60.md) · 呼出先 4件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0093b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093b5ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.78% / 新版 88.78%

CFGの説明率　旧版 72.22% / 新版 61.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `store_value` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092eea4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00931d44",
      "incomplete_value": true,
      "site": "00931d5c",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:2f5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0092eefc",
      "incomplete_value": true,
      "site": "0092ef14",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:696:8"
              ]
            ]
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
      "definition_site": "00931db0",
      "incomplete_value": true,
      "site": "00931dc8",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:fd9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0092ef68",
      "incomplete_value": true,
      "site": "0092ef80",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:37a:8"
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
      "unmatched:0092ee8c",
      "READ",
      [
        "storage",
        "0029f67b",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0092eea4",
      "WRITE",
      [
        "storage",
        "Stack[-0x4f]",
        null,
        null
      ]
    ],
    [
      "unmatched:0092eed8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00931d2c"
      ]
    ]
  ],
  "added": [
    [
      "00931cd4",
      "READ",
      [
        "storage",
        "002a02fb",
        null,
        "string"
      ]
    ],
    [
      "00931cec",
      "WRITE",
      [
        "storage",
        "Stack[-0x4f]",
        null,
        null
      ]
    ],
    [
      "00931d20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00931d2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0092eea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092e/0092ee58.md#insn-0092eea4) · [`0092eed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092e/0092ee58.md#insn-0092eed8)
- 新版 [`00931cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00931/00931ca0.md#insn-00931cec)

~~~diff
- 0092eea4 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffe1:8"]]
- 0092eea4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0092eea4 bytes a0139e3c
- 0092eed8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0092eed8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0092eed8 bytes 61000054
+ 00931cec ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffe1:8"]]
+ 00931cec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00931cec bytes a0139e3c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01025145d6c70276f6dec7ca2687360b"></a>

### [`0092f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md) → [`0093281c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00932/0093281c.md) FUN_0093281c

採用 · 移動量 `+0x2e48` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0093177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/0093177c.md) [`009360c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360c0.md) · 呼出先 39件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d438.md) [`0047d440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d440.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md)
- 新版 呼出元 2件 [`009345c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/009345c4.md) [`00939d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d80.md) · 呼出先 39件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f668.md) [`0047f670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f670.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 46.72% / 新版 46.72%

CFGの説明率　旧版 19.24% / 新版 20.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 44件, `store_condition` 1件, `store_value` 3件, `unresolved_branch_alignment` 70件, `unresolved_call_alignment` 138件, `unresolved_store_alignment` 108件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092fa6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092fa74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0092fa74"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0092fa34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00932898"
      ]
    ],
    [
      "unmatched:0092fa68",
      "READ",
      [
        "storage",
        "002c2160",
        null,
        null
      ]
    ],
    [
      "unmatched:0092fa80",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "0093287c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00932898"
      ]
    ],
    [
      "009328b0",
      "READ",
      [
        "storage",
        "002c2e10",
        null,
        null
      ]
    ],
    [
      "009328c8",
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

- 旧版 [`0092fa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md#insn-0092fa6c) · [`0092fa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md#insn-0092fa74) · [`0092fa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md#insn-0092fa7c)

~~~diff
- 0092fa6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
- 0092fa6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0092fa6c bytes 6082813c
- 0092fa74 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 0092fa74 ["COPY", "tmp:1:4", ["register:4040:4"]]
- 0092fa74 ["INT_ADD", "tmp:2:8", ["register:4098:8", "const:10:8"]]
- 0092fa74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:4"]]
- 0092fa74 bytes 69220229
- 0092fa7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:28:8"]]
- 0092fa7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0092fa7c bytes 692a00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5fa2242a46e0130f2f61f32b45adf9c"></a>

### [`009311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009311a8.md) → [`00933ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00933/00933ff0.md) FUN_00933ff0

採用 · 移動量 `+0x2e48` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00931870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/00931870.md) · 呼出先 12件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md)
- 新版 呼出元 1件 [`009346b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/009346b8.md) · 呼出先 12件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md) [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 93.48% / 新版 93.48%

CFGの説明率　旧版 36.84% / 新版 43.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 15件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "009311cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00934014"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "009311c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009311c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "unmatched:009311c8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "004901ec"
      ]
    ],
    [
      "unmatched:009311cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00934038"
      ]
    ]
  ],
  "added": [
    [
      "0093400c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "00934010",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "004901ec"
      ]
    ],
    [
      "00934014",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00934038"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009311c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009311a8.md#insn-009311c4) · [`009311c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009311a8.md#insn-009311c8) · [`009311cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009311a8.md#insn-009311cc)

~~~diff
- 009311c4 ["INT_ADD", "register:40f0:8", ["const:9311c4:8", "const:4:8"]]
- 009311c4 ["CALL", null, ["ram:48d068:8"]]
- 009311c4 bytes a96fed97
- 009311c8 ["INT_ADD", "register:40f0:8", ["const:9311c8:8", "const:4:8"]]
- 009311c8 ["CALL", null, ["callee:004901ec:8"]]
- 009311c8 bytes 7d73ed97
- 009311cc ["INT_RIGHT", "tmp:0:4", ["register:4000:4", "const:0:4"]]
- 009311cc ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 009311cc ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 009311cc ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 009311cc bytes 20010036
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a5defd66f9c91aea2602e1f205a343b"></a>

### [`009317e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md) → [`0093462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/0093462c.md) FUN_0093462c

採用 · 移動量 `+0x2e48` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00931ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/00931ad0.md) [`00934e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e90.md) [`00935c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c38.md) · 呼出先 6件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d52c.md) [`00727384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727384.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f748.md)
- 新版 呼出元 3件 [`00934918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/00934918.md) [`00938b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b58.md) [`009398f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398f8.md) · 呼出先 6件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f75c.md) [`007294a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/007294a8.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00932590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00932/00932590.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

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
      "site": "00934658",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00931810",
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
      "site": "00934678",
      "value": [
        "leaf",
        "ram:932590:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00931830",
      "value": [
        "leaf",
        "ram:92f748:8"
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
      "00934658",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00934678",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0092f748"
      ]
    ],
    [
      "009346a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009315f8"
      ]
    ]
  ],
  "added": [
    [
      "00934658",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00934678",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00932590"
      ]
    ],
    [
      "009346a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00934440"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00931810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md#insn-00931810) · [`00931830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md#insn-00931830) · [`00931804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md#insn-00931804)
- 新版 [`00934658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/0093462c.md#insn-00934658) · [`00934678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/0093462c.md#insn-00934678) · [`0093464c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00934/0093462c.md#insn-0093464c)

~~~diff
- 00931810 ["INT_ADD", "register:40f0:8", ["const:931810:8", "const:4:8"]]
- 00931810 ["CALL", null, ["ram:47b064:8"]]
+ 00934658 ["INT_ADD", "register:40f0:8", ["const:934658:8", "const:4:8"]]
+ 00934658 ["CALL", null, ["ram:47d294:8"]]
- 00931810 bytes 1526ed97
+ 00934658 bytes 0f23ed97
- 00931830 ["INT_ADD", "register:40f0:8", ["const:931830:8", "const:4:8"]]
- 00931830 ["CALL", null, ["ram:92f748:8"]]
+ 00934678 ["INT_ADD", "register:40f0:8", ["const:934678:8", "const:4:8"]]
+ 00934678 ["CALL", null, ["ram:932590:8"]]
- 00931830 bytes c6f7ff97
+ 00934678 bytes c6f7ff97
- 00931804 ["INT_ADD", "register:40f0:8", ["const:931804:8", "const:4:8"]]
- 00931804 ["CALL", null, ["callee:00854db4:8"]]
+ 0093464c ["INT_ADD", "register:40f0:8", ["const:93464c:8", "const:4:8"]]
+ 0093464c ["CALL", null, ["callee:00854db4:8"]]
- 00931804 bytes 9483fc97
+ 0093464c bytes da81fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f30868e4e43851a9f889c7c933ad341f"></a>

### [`00934af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934af8.md) → [`009387c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009387c0.md) FUN_009387c0

採用 · 移動量 `+0x3cc8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 14件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`007279b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279b0.md) [`007279b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279b4.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00729adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729adc.md) [`00729ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729ae0.md)

変更の種類 call, call_argument_candidate, call_target, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00938890",
      "incomplete_value": true,
      "site": "009388a4",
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
                "const:70c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934bc8",
      "incomplete_value": true,
      "site": "00934bdc",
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
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:a62:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009388a8",
      "incomplete_value": true,
      "site": "009388a8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934be0",
      "incomplete_value": true,
      "site": "00934be0",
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
                "const:d:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009388bc",
      "incomplete_value": false,
      "site": "009388c4",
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
            "const:688:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934bf4",
      "incomplete_value": false,
      "site": "00934bfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:968:8"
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
      "00938804",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00938848",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00938890",
      "READ",
      [
        "storage",
        "002a4a62",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00938804",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00938848",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00938890",
      "READ",
      [
        "storage",
        "002a570c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934af8.md#insn-00934b3c) · [`00934b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934af8.md#insn-00934b80) · [`00934c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934af8.md#insn-00934c20)
- 新版 [`00938804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009387c0.md#insn-00938804) · [`00938848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009387c0.md#insn-00938848) · [`009388e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009387c0.md#insn-009388e8)

~~~diff
- 00934b3c ["INT_ADD", "register:40f0:8", ["const:934b3c:8", "const:4:8"]]
- 00934b3c ["CALL", null, ["ram:47b064:8"]]
+ 00938804 ["INT_ADD", "register:40f0:8", ["const:938804:8", "const:4:8"]]
+ 00938804 ["CALL", null, ["ram:47d294:8"]]
- 00934b3c bytes 4a19ed97
+ 00938804 bytes a412ed97
- 00934b80 ["INT_ADD", "register:40f0:8", ["const:934b80:8", "const:4:8"]]
- 00934b80 ["CALL", null, ["ram:47b064:8"]]
+ 00938848 ["INT_ADD", "register:40f0:8", ["const:938848:8", "const:4:8"]]
+ 00938848 ["CALL", null, ["ram:47d294:8"]]
- 00934b80 bytes 3919ed97
+ 00938848 bytes 9312ed97
- 00934c20 ["INT_ADD", "register:40f0:8", ["const:934c20:8", "const:4:8"]]
- 00934c20 ["CALL", null, ["callee:008be814:8"]]
+ 009388e8 ["INT_ADD", "register:40f0:8", ["const:9388e8:8", "const:4:8"]]
+ 009388e8 ["CALL", null, ["callee:008be814:8"]]
- 00934c20 bytes 051dfe97
+ 009388e8 bytes cb17fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0ad94154e942811f607c46cfa8788fd"></a>

### [`00934de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934de0.md) → [`00938aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938aa8.md) FUN_00938aa8

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "00938acc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00934e04",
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
      "00938acc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00938acc",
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

- 旧版 [`00934e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934de0.md#insn-00934e04) · [`00934e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934de0.md#insn-00934e10)
- 新版 [`00938acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938aa8.md#insn-00938acc) · [`00938ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938aa8.md#insn-00938ad8)

~~~diff
- 00934e04 ["INT_ADD", "register:40f0:8", ["const:934e04:8", "const:4:8"]]
- 00934e04 ["CALL", null, ["ram:47b064:8"]]
+ 00938acc ["INT_ADD", "register:40f0:8", ["const:938acc:8", "const:4:8"]]
+ 00938acc ["CALL", null, ["ram:47d294:8"]]
- 00934e04 bytes 9818ed97
+ 00938acc bytes f211ed97
- 00934e10 ["INT_ADD", "register:40f0:8", ["const:934e10:8", "const:4:8"]]
- 00934e10 ["CALL", null, ["callee:0047f374:8"]]
+ 00938ad8 ["INT_ADD", "register:40f0:8", ["const:938ad8:8", "const:4:8"]]
+ 00938ad8 ["CALL", null, ["callee:0047f374:8"]]
- 00934e10 bytes cd20ed97
+ 00938ad8 bytes 271aed97
~~~


<a id="compare-08d449be887b1c65bca9435649032aa8"></a>

### [`00934e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e54.md) → [`00938b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b1c.md) FUN_00938b1c

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938b30",
      "incomplete_value": false,
      "site": "00938b34",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934e68",
      "incomplete_value": false,
      "site": "00934e6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:9f8:8"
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
      "00938b34",
      "DATA",
      [
        "storage",
        "00c889f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938b34",
      "DATA",
      [
        "storage",
        "00c8c718",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e54.md#insn-00934e60) · [`00934e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e54.md#insn-00934e64) · [`00934e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e54.md#insn-00934e68)
- 新版 [`00938b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b1c.md#insn-00938b28) · [`00938b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b1c.md#insn-00938b2c) · [`00938b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b1c.md#insn-00938b30)

~~~diff
- 00934e60 ["INT_ADD", "register:40f0:8", ["const:934e60:8", "const:4:8"]]
- 00934e60 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00938b28 ["INT_ADD", "register:40f0:8", ["const:938b28:8", "const:4:8"]]
+ 00938b28 ["CALL", null, ["callee:00c5cae0:8"]]
- 00934e60 bytes d8900c94
+ 00938b28 bytes ee8f0c94
- 00934e64 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938b2c ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00934e64 bytes a81a0090
+ 00938b2c bytes a81a0090
- 00934e68 ["COPY", "tmp:0:8", ["const:9f8:8"]]
- 00934e68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00934e68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00934e68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938b30 ["COPY", "tmp:0:8", ["const:718:8"]]
+ 00938b30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938b30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938b30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00934e68 bytes 08e12791
+ 00938b30 bytes 08611c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56416225cc43a5aacb2db8b263f2bef3"></a>

### [`00934e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e78.md) → [`00938b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b40.md) FUN_00938b40

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938b44",
      "incomplete_value": false,
      "site": "00938b48",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934e7c",
      "incomplete_value": false,
      "site": "00934e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:9f8:8"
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
      "00938b48",
      "DATA",
      [
        "storage",
        "00c889f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938b48",
      "DATA",
      [
        "storage",
        "00c8c718",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e78.md#insn-00934e78) · [`00934e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e78.md#insn-00934e7c)
- 新版 [`00938b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b40.md#insn-00938b40) · [`00938b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b40.md#insn-00938b44)

~~~diff
- 00934e78 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938b40 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00934e78 bytes a81a0090
+ 00938b40 bytes a81a0090
- 00934e7c ["COPY", "tmp:0:8", ["const:9f8:8"]]
- 00934e7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00934e7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00934e7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938b44 ["COPY", "tmp:0:8", ["const:718:8"]]
+ 00938b44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938b44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938b44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00934e7c bytes 08e12791
+ 00938b44 bytes 08611c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75aa81e88979b436770709481d2e7912"></a>

### [`00934e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e90.md) → [`00938b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b58.md) FUN_00938b58

採用 · 移動量 `+0x3cc8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00855144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855144.md) [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0085789c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/0085789c.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 83.33% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00934e90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00934e90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00934e94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00934e90",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00934e94",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00938bc8",
      "DATA",
      [
        "storage",
        "00333f9c",
        null,
        "fde_table_entry"
      ]
    ]
  ],
  "added": [
    [
      "00938b58",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00938b5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00938bc8",
      "DATA",
      [
        "storage",
        "0035e4ac",
        null,
        "uleb128"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e90.md#insn-00934e90) · [`00934e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e90.md#insn-00934e94) · [`00934f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934e90.md#insn-00934f50)
- 新版 [`00938c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938b58.md#insn-00938c18)

~~~diff
- 00934e90 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00934e90 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00934e90 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00934e90 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00934e90 bytes fd7bbea9
- 00934e94 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00934e94 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00934e94 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00934e94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00934e94 bytes f44f01a9
- 00934f50 ["INT_ADD", "register:40f0:8", ["const:934f50:8", "const:4:8"]]
- 00934f50 ["CALL", null, ["callee:0093462c:8"]]
+ 00938c18 ["INT_ADD", "register:40f0:8", ["const:938c18:8", "const:4:8"]]
+ 00938c18 ["CALL", null, ["callee:0093462c:8"]]
- 00934f50 bytes 25f2ff97
+ 00938c18 bytes 85eeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47ab14908c556cb966686b4dcd6542d4"></a>

### [`00934fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934fd4.md) → [`00938c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938c9c.md) FUN_00938c9c

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938cb0",
      "incomplete_value": false,
      "site": "00938cb4",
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
            "const:798:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934fe8",
      "incomplete_value": false,
      "site": "00934fec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:a78:8"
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
      "00938cb4",
      "DATA",
      [
        "storage",
        "00c88a78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938cb4",
      "DATA",
      [
        "storage",
        "00c8c798",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934fd4.md#insn-00934fe0) · [`00934fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934fd4.md#insn-00934fe4) · [`00934fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934fd4.md#insn-00934fe8)
- 新版 [`00938ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938c9c.md#insn-00938ca8) · [`00938cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938c9c.md#insn-00938cac) · [`00938cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938c9c.md#insn-00938cb0)

~~~diff
- 00934fe0 ["INT_ADD", "register:40f0:8", ["const:934fe0:8", "const:4:8"]]
- 00934fe0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00938ca8 ["INT_ADD", "register:40f0:8", ["const:938ca8:8", "const:4:8"]]
+ 00938ca8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00934fe0 bytes 78900c94
+ 00938ca8 bytes 8e8f0c94
- 00934fe4 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938cac ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00934fe4 bytes a81a0090
+ 00938cac bytes a81a0090
- 00934fe8 ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00934fe8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00934fe8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00934fe8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938cb0 ["COPY", "tmp:0:8", ["const:798:8"]]
+ 00938cb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938cb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938cb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00934fe8 bytes 08e12991
+ 00938cb0 bytes 08611e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae773a3c5b2d938db0435930afb94709"></a>

### [`00934ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934ff8.md) → [`00938cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938cc0.md) FUN_00938cc0

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938cc4",
      "incomplete_value": false,
      "site": "00938cc8",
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
            "const:798:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00934ffc",
      "incomplete_value": false,
      "site": "00935000",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:a78:8"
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
      "00938cc8",
      "DATA",
      [
        "storage",
        "00c88a78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938cc8",
      "DATA",
      [
        "storage",
        "00c8c798",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00934ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934ff8.md#insn-00934ff8) · [`00934ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/00934ff8.md#insn-00934ffc)
- 新版 [`00938cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938cc0.md#insn-00938cc0) · [`00938cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938cc0.md#insn-00938cc4)

~~~diff
- 00934ff8 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938cc0 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00934ff8 bytes a81a0090
+ 00938cc0 bytes a81a0090
- 00934ffc ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00934ffc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00934ffc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00934ffc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938cc4 ["COPY", "tmp:0:8", ["const:798:8"]]
+ 00938cc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938cc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938cc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00934ffc bytes 08e12991
+ 00938cc4 bytes 08611e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3da07a320f6dc2e12819b162042bac84"></a>

### [`00935010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935010.md) → [`00938cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938cd8.md) FUN_00938cd8

採用 · 移動量 `+0x3cc8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md) [`00a47c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47c88.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md) [`00a4ae30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae30.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.54% / 新版 81.54%

CFGの説明率　旧版 61.54% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009350d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009350e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00938d9c"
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
      "unmatched:00935064",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00938dac"
      ]
    ],
    [
      "unmatched:00935080",
      "DATA",
      [
        "storage",
        "00333f9c",
        null,
        "fde_table_entry"
      ]
    ],
    [
      "unmatched:009350d8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "00938d2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00938dac"
      ]
    ],
    [
      "00938d48",
      "DATA",
      [
        "storage",
        "0035e4ac",
        null,
        "uleb128"
      ]
    ],
    [
      "00938da0",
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

- 旧版 [`00935064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935010.md#insn-00935064) · [`009350d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935010.md#insn-009350d4) · [`009350d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935010.md#insn-009350d8)

~~~diff
- 00935064 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00935064 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00935064 bytes 01040054
- 009350d4 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 009350d4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 009350d4 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 009350d4 ["INT_LEFT", "tmp:2:8", ["tmp:2:8", "const:0:8"]]
- 009350d4 bytes 09682838
- 009350d8 ["INT_ADD", "register:40f0:8", ["const:9350d8:8", "const:4:8"]]
- 009350d8 ["CALL", null, ["callee:00854db4:8"]]
- 009350d8 bytes 5f75fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c562123f81e3c90b7c64c46070968378"></a>

### [`00935178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935178.md) → [`00938e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e40.md) FUN_00938e40

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938e44",
      "incomplete_value": false,
      "site": "00938e48",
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
            "const:818:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0093517c",
      "incomplete_value": false,
      "site": "00935180",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:af8:8"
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
      "00938e48",
      "DATA",
      [
        "storage",
        "00c88af8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938e48",
      "DATA",
      [
        "storage",
        "00c8c818",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00935178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935178.md#insn-00935178) · [`0093517c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935178.md#insn-0093517c)
- 新版 [`00938e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e40.md#insn-00938e40) · [`00938e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e40.md#insn-00938e44)

~~~diff
- 00935178 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938e40 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00935178 bytes 881a00f0
+ 00938e40 bytes a81a0090
- 0093517c ["COPY", "tmp:0:8", ["const:af8:8"]]
- 0093517c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0093517c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0093517c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938e44 ["COPY", "tmp:0:8", ["const:818:8"]]
+ 00938e44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938e44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938e44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0093517c bytes 08e12b91
+ 00938e44 bytes 08612091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c92f3a2e24d6432a6f87ad1a3d3ef705"></a>

### [`00935198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935198.md) → [`00938e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e60.md) FUN_00938e60

採用 · 移動量 `+0x3cc8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d438.md) [`0047d450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d450.md) [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0047f668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f668.md) [`0047f680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f680.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md)

変更の種類 branch_condition_or_target, call, call_count, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 50.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "009351c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "009351e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00938ed8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00935210",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 8,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009351c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:009351e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00938ed8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00938e88",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00938eb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00938ed8",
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

- 旧版 [`009351c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935198.md#insn-009351c0) · [`009351e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935198.md#insn-009351e8) · [`00935210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935198.md#insn-00935210)
- 新版 [`00938ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938e60.md#insn-00938ed8)

~~~diff
- 009351c0 ["INT_ADD", "register:40f0:8", ["const:9351c0:8", "const:4:8"]]
- 009351c0 ["CALL", null, ["ram:47b064:8"]]
- 009351c0 bytes a917ed97
- 009351e8 ["INT_ADD", "register:40f0:8", ["const:9351e8:8", "const:4:8"]]
- 009351e8 ["CALL", null, ["ram:47b064:8"]]
- 009351e8 bytes 9f17ed97
- 00935210 ["INT_ADD", "register:40f0:8", ["const:935210:8", "const:4:8"]]
- 00935210 ["CALL", null, ["ram:47b064:8"]]
+ 00938ed8 ["INT_ADD", "register:40f0:8", ["const:938ed8:8", "const:4:8"]]
+ 00938ed8 ["CALL", null, ["ram:47d294:8"]]
- 00935210 bytes 9517ed97
+ 00938ed8 bytes ef10ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f96987385e0163bceb65a6d0121679dd"></a>

### [`00935268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935268.md) → [`00938f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f30.md) FUN_00938f30

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938f50",
      "incomplete_value": false,
      "site": "00938f54",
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
            "const:898:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00935288",
      "incomplete_value": false,
      "site": "0093528c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:b78:8"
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
      "00938f54",
      "DATA",
      [
        "storage",
        "00c88b78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938f54",
      "DATA",
      [
        "storage",
        "00c8c898",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0093527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935268.md#insn-0093527c) · [`00935284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935268.md#insn-00935284) · [`00935288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935268.md#insn-00935288)
- 新版 [`00938f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f30.md#insn-00938f44) · [`00938f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f30.md#insn-00938f4c) · [`00938f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f30.md#insn-00938f50)

~~~diff
- 0093527c ["INT_ADD", "register:40f0:8", ["const:93527c:8", "const:4:8"]]
- 0093527c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00938f44 ["INT_ADD", "register:40f0:8", ["const:938f44:8", "const:4:8"]]
+ 00938f44 ["CALL", null, ["callee:00c5cae0:8"]]
- 0093527c bytes d18f0c94
+ 00938f44 bytes e78e0c94
- 00935284 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938f4c ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00935284 bytes 881a00f0
+ 00938f4c bytes a81a0090
- 00935288 ["COPY", "tmp:0:8", ["const:b78:8"]]
- 00935288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00935288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00935288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938f50 ["COPY", "tmp:0:8", ["const:898:8"]]
+ 00938f50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938f50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938f50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00935288 bytes 08e12d91
+ 00938f50 bytes 08612291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-440e9000109137ad5cf650b36d32b18d"></a>

### [`009352a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352a0.md) → [`00938f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f68.md) FUN_00938f68

採用 · 移動量 `+0x3cc8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00938f6c",
      "incomplete_value": false,
      "site": "00938f70",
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
            "const:898:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009352a4",
      "incomplete_value": false,
      "site": "009352a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:b78:8"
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
      "00938f70",
      "DATA",
      [
        "storage",
        "00c88b78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00938f70",
      "DATA",
      [
        "storage",
        "00c8c898",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009352a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352a0.md#insn-009352a0) · [`009352a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352a0.md#insn-009352a4)
- 新版 [`00938f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f68.md#insn-00938f68) · [`00938f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f68.md#insn-00938f6c)

~~~diff
- 009352a0 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00938f68 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 009352a0 bytes 881a00f0
+ 00938f68 bytes a81a0090
- 009352a4 ["COPY", "tmp:0:8", ["const:b78:8"]]
- 009352a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009352a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009352a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00938f6c ["COPY", "tmp:0:8", ["const:898:8"]]
+ 00938f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00938f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00938f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009352a4 bytes 08e12d91
+ 00938f6c bytes 08612291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67283379e6a9d79807d3862f28caec9f"></a>

### [`009352c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352c0.md) → [`00938f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f88.md) FUN_00938f88

採用 · 移動量 `+0x3cc8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d440.md) [`0047d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d48c.md) [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0047f670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f670.md) [`0047f6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f6bc.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00938fb0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009352e8",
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
      "site": "00938fd8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00935310",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00939000",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00935338",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 8,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00938fb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00938fd8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00939000",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00938fb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00938fd8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00939000",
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

- 旧版 [`009352e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352c0.md#insn-009352e8) · [`00935310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352c0.md#insn-00935310) · [`00935338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352c0.md#insn-00935338)
- 新版 [`00938fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f88.md#insn-00938fb0) · [`00938fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f88.md#insn-00938fd8) · [`00939000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f88.md#insn-00939000)

~~~diff
- 009352e8 ["INT_ADD", "register:40f0:8", ["const:9352e8:8", "const:4:8"]]
- 009352e8 ["CALL", null, ["ram:47b064:8"]]
+ 00938fb0 ["INT_ADD", "register:40f0:8", ["const:938fb0:8", "const:4:8"]]
+ 00938fb0 ["CALL", null, ["ram:47d294:8"]]
- 009352e8 bytes 5f17ed97
+ 00938fb0 bytes b910ed97
- 00935310 ["INT_ADD", "register:40f0:8", ["const:935310:8", "const:4:8"]]
- 00935310 ["CALL", null, ["ram:47b064:8"]]
+ 00938fd8 ["INT_ADD", "register:40f0:8", ["const:938fd8:8", "const:4:8"]]
+ 00938fd8 ["CALL", null, ["ram:47d294:8"]]
- 00935310 bytes 5517ed97
+ 00938fd8 bytes af10ed97
- 00935338 ["INT_ADD", "register:40f0:8", ["const:935338:8", "const:4:8"]]
- 00935338 ["CALL", null, ["ram:47b064:8"]]
+ 00939000 ["INT_ADD", "register:40f0:8", ["const:939000:8", "const:4:8"]]
+ 00939000 ["CALL", null, ["ram:47d294:8"]]
- 00935338 bytes 4b17ed97
+ 00939000 bytes a510ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75ad320080f48fc133bcfb2f7b0b8a84"></a>

### [`00935ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935ab8.md) → [`00939778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939778.md) FUN_00939778

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8210.md) [`008b8220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8220.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md) [`008baa00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa00.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 94.92% / 新版 94.92%

CFGの説明率　旧版 75.00% / 新版 69.23%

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
      "site": "009397a0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00935ae0",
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
      "site": "009397ac",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00935aec",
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
      "009397a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "009397ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00939860",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008b8220"
      ]
    ]
  ],
  "added": [
    [
      "009397a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "009397ac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00939860",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008baa00"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00935ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935ab8.md#insn-00935ae0) · [`00935aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935ab8.md#insn-00935aec) · [`00935adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935ab8.md#insn-00935adc)
- 新版 [`009397a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939778.md#insn-009397a0) · [`009397ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939778.md#insn-009397ac) · [`0093979c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939778.md#insn-0093979c)

~~~diff
- 00935ae0 ["INT_ADD", "register:40f0:8", ["const:935ae0:8", "const:4:8"]]
- 00935ae0 ["CALL", null, ["ram:47b064:8"]]
+ 009397a0 ["INT_ADD", "register:40f0:8", ["const:9397a0:8", "const:4:8"]]
+ 009397a0 ["CALL", null, ["ram:47d294:8"]]
- 00935ae0 bytes 6115ed97
+ 009397a0 bytes bd0eed97
- 00935aec ["INT_ADD", "register:40f0:8", ["const:935aec:8", "const:4:8"]]
- 00935aec ["CALL", null, ["ram:47b064:8"]]
+ 009397ac ["INT_ADD", "register:40f0:8", ["const:9397ac:8", "const:4:8"]]
+ 009397ac ["CALL", null, ["ram:47d294:8"]]
- 00935aec bytes 5e15ed97
+ 009397ac bytes ba0eed97
- 00935adc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 00935adc ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
+ 0093979c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 0093979c ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00935adc bytes 68040035
+ 0093979c bytes 68040035
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92e3238551bde3f664ab3311d40e4a5b"></a>

### [`00935bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935bd0.md) → [`00939890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939890.md) FUN_00939890

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009398b4",
      "incomplete_value": false,
      "site": "009398b8",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00935bf4",
      "incomplete_value": false,
      "site": "00935bf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:d78:8"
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
      "009398b8",
      "DATA",
      [
        "storage",
        "00c88d78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009398b8",
      "DATA",
      [
        "storage",
        "00c8ca98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00935be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935bd0.md#insn-00935be4) · [`00935bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935bd0.md#insn-00935bf0) · [`00935bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935bd0.md#insn-00935bf4)
- 新版 [`009398a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939890.md#insn-009398a4) · [`009398b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939890.md#insn-009398b0) · [`009398b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939890.md#insn-009398b4)

~~~diff
- 00935be4 ["INT_ADD", "register:40f0:8", ["const:935be4:8", "const:4:8"]]
- 00935be4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 009398a4 ["INT_ADD", "register:40f0:8", ["const:9398a4:8", "const:4:8"]]
+ 009398a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00935be4 bytes 778d0c94
+ 009398a4 bytes 8f8c0c94
- 00935bf0 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 009398b0 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00935bf0 bytes 881a00f0
+ 009398b0 bytes 881a00f0
- 00935bf4 ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00935bf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00935bf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00935bf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009398b4 ["COPY", "tmp:0:8", ["const:a98:8"]]
+ 009398b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009398b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009398b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00935bf4 bytes 08e13591
+ 009398b4 bytes 08612a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d121058e535836ed37e8eebdff14aeb"></a>

### [`00935c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c10.md) → [`009398d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398d0.md) FUN_009398d0

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009398d4",
      "incomplete_value": false,
      "site": "009398d8",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00935c14",
      "incomplete_value": false,
      "site": "00935c18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:d78:8"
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
      "009398d8",
      "DATA",
      [
        "storage",
        "00c88d78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009398d8",
      "DATA",
      [
        "storage",
        "00c8ca98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00935c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c10.md#insn-00935c10) · [`00935c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c10.md#insn-00935c14)
- 新版 [`009398d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398d0.md#insn-009398d0) · [`009398d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398d0.md#insn-009398d4)

~~~diff
- 00935c10 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 009398d0 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00935c10 bytes 881a00f0
+ 009398d0 bytes 881a00f0
- 00935c14 ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00935c14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00935c14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00935c14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009398d4 ["COPY", "tmp:0:8", ["const:a98:8"]]
+ 009398d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009398d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009398d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00935c14 bytes 08e13591
+ 009398d4 bytes 08612a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89efa8e6c62dbed7dedff457cde3b3a5"></a>

### [`00935c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c38.md) → [`009398f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398f8.md) FUN_009398f8

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 18件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005d8fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d8fc8.md) [`0070797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00707/0070797c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 18件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`005db1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db1f4.md) [`00709a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00709/00709a90.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.34% / 新版 86.34%

CFGの説明率　旧版 78.72% / 新版 71.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件, `call_target` 3件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00939a04",
      "incomplete_value": true,
      "site": "00939a04",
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
      "definition_site": "00935d44",
      "incomplete_value": true,
      "site": "00935d44",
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
    "ordinal": 14,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00935e40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00935eb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00939938",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00939954",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "009399d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0070797c"
      ]
    ]
  ],
  "added": [
    [
      "00939938",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00939954",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "009399d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00709a90"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00935c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c38.md#insn-00935c78) · [`00935c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c38.md#insn-00935c94) · [`00935d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/00935c38.md#insn-00935d18)
- 新版 [`00939938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398f8.md#insn-00939938) · [`00939954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398f8.md#insn-00939954) · [`009399d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/009398f8.md#insn-009399d8)

~~~diff
- 00935c78 ["INT_ADD", "register:40f0:8", ["const:935c78:8", "const:4:8"]]
- 00935c78 ["CALL", null, ["ram:47b064:8"]]
+ 00939938 ["INT_ADD", "register:40f0:8", ["const:939938:8", "const:4:8"]]
+ 00939938 ["CALL", null, ["ram:47d294:8"]]
- 00935c78 bytes fb14ed97
+ 00939938 bytes 570eed97
- 00935c94 ["INT_ADD", "register:40f0:8", ["const:935c94:8", "const:4:8"]]
- 00935c94 ["CALL", null, ["ram:47b064:8"]]
+ 00939954 ["INT_ADD", "register:40f0:8", ["const:939954:8", "const:4:8"]]
+ 00939954 ["CALL", null, ["ram:47d294:8"]]
- 00935c94 bytes f414ed97
+ 00939954 bytes 500eed97
- 00935d18 ["INT_ADD", "register:40f0:8", ["const:935d18:8", "const:4:8"]]
- 00935d18 ["CALL", null, ["ram:70797c:8"]]
+ 009399d8 ["INT_ADD", "register:40f0:8", ["const:9399d8:8", "const:4:8"]]
+ 009399d8 ["CALL", null, ["ram:709a90:8"]]
- 00935d18 bytes 1947f797
+ 009399d8 bytes 2e40f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc286aef495637294573ea60f17cb511"></a>

### [`00936070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936070.md) → [`00939d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d30.md) FUN_00939d30

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00939d54",
      "incomplete_value": false,
      "site": "00939d54",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936094",
      "incomplete_value": false,
      "site": "00936094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:de8:8"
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
      "00939d54",
      "DATA",
      [
        "storage",
        "00c88de8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00939d54",
      "DATA",
      [
        "storage",
        "00c8cb08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00936084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936070.md#insn-00936084) · [`0093608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936070.md#insn-0093608c) · [`00936090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936070.md#insn-00936090)
- 新版 [`00939d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d30.md#insn-00939d44) · [`00939d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d30.md#insn-00939d4c) · [`00939d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d30.md#insn-00939d50)

~~~diff
- 00936084 ["INT_ADD", "register:40f0:8", ["const:936084:8", "const:4:8"]]
- 00936084 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00939d44 ["INT_ADD", "register:40f0:8", ["const:939d44:8", "const:4:8"]]
+ 00939d44 ["CALL", null, ["callee:00c5cae0:8"]]
- 00936084 bytes 4f8c0c94
+ 00939d44 bytes 678b0c94
- 0093608c ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00939d4c ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 0093608c bytes 881a00d0
+ 00939d4c bytes 881a00f0
- 00936090 ["COPY", "tmp:0:8", ["const:de8:8"]]
- 00936090 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00936090 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00936090 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00939d50 ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 00939d50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00939d50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00939d50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00936090 bytes 08a13791
+ 00939d50 bytes 08212c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bc7caa1bd099ffd219f59e996244f0b"></a>

### [`009360a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360a4.md) → [`00939d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d64.md) FUN_00939d64

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00939d70",
      "incomplete_value": false,
      "site": "00939d70",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009360b0",
      "incomplete_value": false,
      "site": "009360b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:de8:8"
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
      "00939d70",
      "DATA",
      [
        "storage",
        "00c88de8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00939d70",
      "DATA",
      [
        "storage",
        "00c8cb08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009360a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360a4.md#insn-009360a8) · [`009360ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360a4.md#insn-009360ac)
- 新版 [`00939d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d64.md#insn-00939d68) · [`00939d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939d64.md#insn-00939d6c)

~~~diff
- 009360a8 ["COPY", "register:4048:8", ["const:c88000:8"]]
+ 00939d68 ["COPY", "register:4048:8", ["const:c8c000:8"]]
- 009360a8 bytes 891a00d0
+ 00939d68 bytes 891a00f0
- 009360ac ["COPY", "tmp:0:8", ["const:de8:8"]]
- 009360ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009360ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009360ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00939d6c ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 00939d6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00939d6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00939d6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009360ac bytes 29a13791
+ 00939d6c bytes 29212c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4fcceec0d65e50de112402db18ad4a4"></a>

### [`009361e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009361e0.md) → [`00939ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ea0.md) FUN_00939ea0

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00939eb4",
      "incomplete_value": false,
      "site": "00939eb8",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009361f4",
      "incomplete_value": false,
      "site": "009361f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:e78:8"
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
      "00939eb8",
      "DATA",
      [
        "storage",
        "00c88e78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00939eb8",
      "DATA",
      [
        "storage",
        "00c8cb98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009361ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009361e0.md#insn-009361ec) · [`009361f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009361e0.md#insn-009361f0) · [`009361f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009361e0.md#insn-009361f4)
- 新版 [`00939eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ea0.md#insn-00939eac) · [`00939eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ea0.md#insn-00939eb0) · [`00939eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ea0.md#insn-00939eb4)

~~~diff
- 009361ec ["INT_ADD", "register:40f0:8", ["const:9361ec:8", "const:4:8"]]
- 009361ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00939eac ["INT_ADD", "register:40f0:8", ["const:939eac:8", "const:4:8"]]
+ 00939eac ["CALL", null, ["callee:00c5cae0:8"]]
- 009361ec bytes f58b0c94
+ 00939eac bytes 0d8b0c94
- 009361f0 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00939eb0 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 009361f0 bytes 881a00d0
+ 00939eb0 bytes 881a00f0
- 009361f4 ["COPY", "tmp:0:8", ["const:e78:8"]]
- 009361f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009361f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009361f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00939eb4 ["COPY", "tmp:0:8", ["const:b98:8"]]
+ 00939eb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00939eb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00939eb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009361f4 bytes 08e13991
+ 00939eb4 bytes 08612e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d2a0ba1cd743b555323b66982f34be9"></a>

### [`00936204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936204.md) → [`00939ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ec4.md) FUN_00939ec4

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00939ec8",
      "incomplete_value": false,
      "site": "00939ecc",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936208",
      "incomplete_value": false,
      "site": "0093620c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:e78:8"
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
      "00939ecc",
      "DATA",
      [
        "storage",
        "00c88e78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00939ecc",
      "DATA",
      [
        "storage",
        "00c8cb98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00936204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936204.md#insn-00936204) · [`00936208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936204.md#insn-00936208)
- 新版 [`00939ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ec4.md#insn-00939ec4) · [`00939ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939ec4.md#insn-00939ec8)

~~~diff
- 00936204 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 00939ec4 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00936204 bytes 881a00d0
+ 00939ec4 bytes 881a00f0
- 00936208 ["COPY", "tmp:0:8", ["const:e78:8"]]
- 00936208 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00936208 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00936208 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00939ec8 ["COPY", "tmp:0:8", ["const:b98:8"]]
+ 00939ec8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00939ec8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00939ec8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00936208 bytes 08e13991
+ 00939ec8 bytes 08612e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf5e2e32563787750350d728a3f5d3cd"></a>

### [`0093621c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/0093621c.md) → [`00939edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939edc.md) FUN_00939edc

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 14件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`007279b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279b0.md) [`007279b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279b4.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00729adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729adc.md) [`00729ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729ae0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 87.10% / 新版 87.10%

CFGの説明率　旧版 64.71% / 新版 73.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009362f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009362fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00936300"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00939f20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00939f64",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:009362ec",
      "READ",
      [
        "storage",
        "002a4a62",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00939f20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00939f64",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00939fac",
      "READ",
      [
        "storage",
        "002a570c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00936260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/0093621c.md#insn-00936260) · [`009362a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/0093621c.md#insn-009362a4) · [`009362f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/0093621c.md#insn-009362f0)
- 新版 [`00939f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939edc.md#insn-00939f20) · [`00939f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00939/00939edc.md#insn-00939f64)

~~~diff
- 00936260 ["INT_ADD", "register:40f0:8", ["const:936260:8", "const:4:8"]]
- 00936260 ["CALL", null, ["ram:47b064:8"]]
+ 00939f20 ["INT_ADD", "register:40f0:8", ["const:939f20:8", "const:4:8"]]
+ 00939f20 ["CALL", null, ["ram:47d294:8"]]
- 00936260 bytes 8113ed97
+ 00939f20 bytes dd0ced97
- 009362a4 ["INT_ADD", "register:40f0:8", ["const:9362a4:8", "const:4:8"]]
- 009362a4 ["CALL", null, ["ram:47b064:8"]]
+ 00939f64 ["INT_ADD", "register:40f0:8", ["const:939f64:8", "const:4:8"]]
+ 00939f64 ["CALL", null, ["ram:47d294:8"]]
- 009362a4 bytes 7013ed97
+ 00939f64 bytes cc0ced97
- 009362f0 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 009362f0 ["COPY", "tmp:1:8", ["register:8:8"]]
- 009362f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 009362f0 bytes e8030039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33ef9555461f0398496e9eb0ee3b78ea"></a>

### [`009364ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009364ec.md) → [`0093a1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1ac.md) FUN_0093a1ac

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0093a1b0",
      "incomplete_value": false,
      "site": "0093a1b4",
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
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009364f0",
      "incomplete_value": false,
      "site": "009364f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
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
      "0093a1b4",
      "DATA",
      [
        "storage",
        "00c88ee8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0093a1b4",
      "DATA",
      [
        "storage",
        "00c8cc08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009364ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009364ec.md#insn-009364ec) · [`009364f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009364ec.md#insn-009364f0)
- 新版 [`0093a1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1ac.md#insn-0093a1ac) · [`0093a1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1ac.md#insn-0093a1b0)

~~~diff
- 009364ec ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093a1ac ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 009364ec bytes 881a00d0
+ 0093a1ac bytes 881a00d0
- 009364f0 ["COPY", "tmp:0:8", ["const:ee8:8"]]
- 009364f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009364f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009364f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0093a1b0 ["COPY", "tmp:0:8", ["const:c08:8"]]
+ 0093a1b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a1b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a1b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009364f0 bytes 08a13b91
+ 0093a1b0 bytes 08213091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ead836be71a39f3f5d3f87608d51a69"></a>

### [`00936504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936504.md) → [`0093a1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1c4.md) FUN_0093a1c4

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "0093a1e8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00936528",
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
      "0093a1e8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0093a1e8",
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

- 旧版 [`00936528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936504.md#insn-00936528) · [`00936534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936504.md#insn-00936534)
- 新版 [`0093a1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1c4.md#insn-0093a1e8) · [`0093a1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a1c4.md#insn-0093a1f4)

~~~diff
- 00936528 ["INT_ADD", "register:40f0:8", ["const:936528:8", "const:4:8"]]
- 00936528 ["CALL", null, ["ram:47b064:8"]]
+ 0093a1e8 ["INT_ADD", "register:40f0:8", ["const:93a1e8:8", "const:4:8"]]
+ 0093a1e8 ["CALL", null, ["ram:47d294:8"]]
- 00936528 bytes cf12ed97
+ 0093a1e8 bytes 2b0ced97
- 00936534 ["INT_ADD", "register:40f0:8", ["const:936534:8", "const:4:8"]]
- 00936534 ["CALL", null, ["callee:0047f374:8"]]
+ 0093a1f4 ["INT_ADD", "register:40f0:8", ["const:93a1f4:8", "const:4:8"]]
+ 0093a1f4 ["CALL", null, ["callee:0047f374:8"]]
- 00936534 bytes 041bed97
+ 0093a1f4 bytes 6014ed97
~~~


<a id="compare-3cfb7899828926e6934b8a115c48538a"></a>

### [`00936574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936574.md) → [`0093a234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a234.md) _INIT_184

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 70.62% / 新版 70.62%

CFGの説明率　旧版 53.85% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 27件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009365a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009365cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009365f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009365a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:009365b0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:009365cc",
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
      "0093a264",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0093a270",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0093a28c",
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

- 旧版 [`009365a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936574.md#insn-009365a4) · [`009365cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936574.md#insn-009365cc) · [`009365f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936574.md#insn-009365f0)

~~~diff
- 009365a4 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 009365a4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 009365a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 009365a4 bytes a9831ff8
- 009365cc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 009365cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 009365cc bytes e013813c
- 009365f0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 009365f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 009365f0 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a828b5b6a4a80772ea7d4bc46a7d89bc"></a>

### [`00936904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936904.md) → [`0093a5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a5c4.md) FUN_0093a5c4

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009b9c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9c40.md) · 呼出先 3件 [`00936a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md) [`00accd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd40.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`009bcd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bc/009bcd88.md) · 呼出先 3件 [`0093a6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a6d8.md) [`00ad00a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00a0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.76% / 新版 87.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0093a604",
      "incomplete_value": false,
      "site": "0093a60c",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936944",
      "incomplete_value": false,
      "site": "0093694c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:f78:8"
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
      "definition_site": "0093a63c",
      "incomplete_value": true,
      "site": "0093a64c",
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
                "const:fa0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0093697c",
      "incomplete_value": true,
      "site": "0093698c",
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
                "const:2f0:8"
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
      "definition_site": "0093a650",
      "incomplete_value": true,
      "site": "0093a65c",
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936990",
      "incomplete_value": true,
      "site": "0093699c",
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
                "const:3d0:8"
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
      "0093a60c",
      "DATA",
      [
        "storage",
        "00c88f78",
        null,
        "undefined *"
      ]
    ],
    [
      "0093a63c",
      "READ",
      [
        "storage",
        "002c32f0",
        null,
        null
      ]
    ],
    [
      "0093a650",
      "READ",
      [
        "storage",
        "002c23d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0093a60c",
      "DATA",
      [
        "storage",
        "00c8cc98",
        null,
        "undefined *"
      ]
    ],
    [
      "0093a63c",
      "READ",
      [
        "storage",
        "002c3fa0",
        null,
        null
      ]
    ],
    [
      "0093a650",
      "READ",
      [
        "storage",
        "002c3080",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0093693c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936904.md#insn-0093693c) · [`00936940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936904.md#insn-00936940) · [`00936944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936904.md#insn-00936944)
- 新版 [`0093a5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a5c4.md#insn-0093a5fc) · [`0093a600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a5c4.md#insn-0093a600) · [`0093a604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a5c4.md#insn-0093a604)

~~~diff
- 0093693c ["INT_ADD", "register:40f0:8", ["const:93693c:8", "const:4:8"]]
- 0093693c ["CALL", null, ["callee:00ad00a0:8"]]
+ 0093a5fc ["INT_ADD", "register:40f0:8", ["const:93a5fc:8", "const:4:8"]]
+ 0093a5fc ["CALL", null, ["callee:00ad00a0:8"]]
- 0093693c bytes 01590694
+ 0093a5fc bytes a9560694
- 00936940 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093a600 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00936940 bytes 881a00d0
+ 0093a600 bytes 881a00d0
- 00936944 ["COPY", "tmp:0:8", ["const:f78:8"]]
- 00936944 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00936944 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00936944 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0093a604 ["COPY", "tmp:0:8", ["const:c98:8"]]
+ 0093a604 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a604 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a604 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00936944 bytes 08e13d91
+ 0093a604 bytes 08613291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f7b3514337241e2c4d3785105552a36"></a>

### [`00936a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md) → [`0093a6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a6d8.md) FUN_0093a6d8

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00936904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936904.md) · 呼出先 10件 [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`007322d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/007322d8.md) [`009372b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009372b0.md) [`00acd034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd034.md) [`00acd200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acd/00acd200.md)
- 新版 呼出元 1件 [`0093a5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a5c4.md) · 呼出先 10件 [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`007343f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/007343f4.md) [`0093af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af70.md) [`00ad0394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0394.md) [`00ad0560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad0560.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.97% / 新版 97.97%

CFGの説明率　旧版 45.95% / 新版 54.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00936bdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00936c40"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0093a89c"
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
      "0093a7fc",
      "DATA",
      [
        "storage",
        "00c88fc8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00936bdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093a798"
      ]
    ],
    [
      "0093a8b8",
      "READ",
      [
        "storage",
        "00c88fd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0093a7fc",
      "DATA",
      [
        "storage",
        "00c8cce8",
        null,
        "pointer"
      ]
    ],
    [
      "0093a89c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093a798"
      ]
    ],
    [
      "0093a8b8",
      "READ",
      [
        "storage",
        "00c8ccf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00936b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md#insn-00936b50) · [`00936bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md#insn-00936bb0) · [`00936bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936a18.md#insn-00936bdc)
- 新版 [`0093a810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a6d8.md#insn-0093a810) · [`0093a870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a6d8.md#insn-0093a870)

~~~diff
- 00936b50 ["INT_ADD", "register:40f0:8", ["const:936b50:8", "const:4:8"]]
- 00936b50 ["CALL", null, ["callee:00c58920:8"]]
+ 0093a810 ["INT_ADD", "register:40f0:8", ["const:93a810:8", "const:4:8"]]
+ 0093a810 ["CALL", null, ["callee:00c58920:8"]]
- 00936b50 bytes 28790c94
+ 0093a810 bytes 44780c94
- 00936bb0 ["INT_ADD", "register:40f0:8", ["const:936bb0:8", "const:4:8"]]
- 00936bb0 ["CALL", null, ["callee:00c58920:8"]]
+ 0093a870 ["INT_ADD", "register:40f0:8", ["const:93a870:8", "const:4:8"]]
+ 0093a870 ["CALL", null, ["callee:00c58920:8"]]
- 00936bb0 bytes 10790c94
+ 0093a870 bytes 2c780c94
- 00936bdc ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00936bdc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00936bdc bytes f4f7ffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84669312babde5e2f48f784d22a3c2c3"></a>

### [`00936cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936cb8.md) → [`0093a978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a978.md) FUN_0093a978

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00accd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd70.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00ad00d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00d0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0093a990",
      "incomplete_value": false,
      "site": "0093a99c",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936cd0",
      "incomplete_value": false,
      "site": "00936cdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:f78:8"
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
      "0093a99c",
      "DATA",
      [
        "storage",
        "00c88f78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0093a99c",
      "DATA",
      [
        "storage",
        "00c8cc98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00936ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936cb8.md#insn-00936ccc) · [`00936cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936cb8.md#insn-00936cd0) · [`00936d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936cb8.md#insn-00936d00)
- 新版 [`0093a98c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a978.md#insn-0093a98c) · [`0093a990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a978.md#insn-0093a990) · [`0093a9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093a978.md#insn-0093a9c0)

~~~diff
- 00936ccc ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093a98c ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00936ccc bytes 881a00d0
+ 0093a98c bytes 881a00d0
- 00936cd0 ["COPY", "tmp:0:8", ["const:f78:8"]]
- 00936cd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00936cd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00936cd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0093a990 ["COPY", "tmp:0:8", ["const:c98:8"]]
+ 0093a990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0093a990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00936cd0 bytes 08e13d91
+ 0093a990 bytes 08613291
- 00936d00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00936d00 ["INT_ADD", "register:40f0:8", ["const:936d00:8", "const:4:8"]]
- 00936d00 ["CALLIND", null, ["register:0:8"]]
+ 0093a9c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093a9c0 ["INT_ADD", "register:40f0:8", ["const:93a9c0:8", "const:4:8"]]
+ 0093a9c0 ["CALLIND", null, ["register:0:8"]]
- 00936d00 bytes 00013fd6
+ 0093a9c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76626ad4351aad35de30e126f90762df"></a>

### [`00936d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936d44.md) → [`0093aa04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa04.md) FUN_0093aa04

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`00accd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acc/00accd70.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00ad00d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad0/00ad00d0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 83.33% / 新版 76.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0093aa1c",
      "incomplete_value": false,
      "site": "0093aa28",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00936d5c",
      "incomplete_value": false,
      "site": "00936d68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:f78:8"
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
      "site": "00936db4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "0093aa74"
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
      "0093aa28",
      "DATA",
      [
        "storage",
        "00c88f78",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00936db4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0093aa28",
      "DATA",
      [
        "storage",
        "00c8cc98",
        null,
        "undefined *"
      ]
    ],
    [
      "0093aa74",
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

- 旧版 [`00936db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936d44.md#insn-00936db4) · [`00936d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936d44.md#insn-00936d58)
- 新版 [`0093aa74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa04.md#insn-0093aa74) · [`0093aa18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093aa04.md#insn-0093aa18)

~~~diff
- 00936db4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00936db4 ["INT_ADD", "register:40f0:8", ["const:936db4:8", "const:4:8"]]
- 00936db4 ["CALLIND", null, ["register:0:8"]]
- 00936db4 bytes 00013fd6
+ 0093aa74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093aa74 ["INT_ADD", "register:40f0:8", ["const:93aa74:8", "const:4:8"]]
+ 0093aa74 ["CALLIND", null, ["register:0:8"]]
+ 0093aa74 bytes 00013fd6
- 00936d58 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093aa18 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00936d58 bytes 881a00d0
+ 0093aa18 bytes 881a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4436b664bb47636e9930a6d3b899e926"></a>

### [`00937270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937270.md) → [`0093af30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af30.md) FUN_0093af30

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0093af34",
      "incomplete_value": false,
      "site": "0093af38",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00937274",
      "incomplete_value": false,
      "site": "00937278",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
      "0093af38",
      "DATA",
      [
        "storage",
        "00c88fc8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0093af38",
      "DATA",
      [
        "storage",
        "00c8cce8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00937270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937270.md#insn-00937270) · [`00937274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937270.md#insn-00937274)
- 新版 [`0093af30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af30.md#insn-0093af30) · [`0093af34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af30.md#insn-0093af34)

~~~diff
- 00937270 ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093af30 ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 00937270 bytes 881a00b0
+ 0093af30 bytes 881a00d0
- 00937274 ["COPY", "tmp:0:8", ["const:fc8:8"]]
- 00937274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00937274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00937274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0093af34 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0093af34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0093af34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0093af34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00937274 bytes 08213f91
+ 0093af34 bytes 08a13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7793ae8d20d02d9baa6e7afa0eec8382"></a>

### [`00937280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937280.md) → [`0093af40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af40.md) FUN_0093af40

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0093af50",
      "incomplete_value": false,
      "site": "0093af58",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00937290",
      "incomplete_value": false,
      "site": "00937298",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c88000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
      "0093af58",
      "DATA",
      [
        "storage",
        "00c88fc8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0093af58",
      "DATA",
      [
        "storage",
        "00c8cce8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0093728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937280.md#insn-0093728c) · [`00937290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937280.md#insn-00937290) · [`0093729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937280.md#insn-0093729c)
- 新版 [`0093af4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af40.md#insn-0093af4c) · [`0093af50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af40.md#insn-0093af50) · [`0093af5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af40.md#insn-0093af5c)

~~~diff
- 0093728c ["COPY", "register:4040:8", ["const:c88000:8"]]
+ 0093af4c ["COPY", "register:4040:8", ["const:c8c000:8"]]
- 0093728c bytes 881a00b0
+ 0093af4c bytes 881a00d0
- 00937290 ["COPY", "tmp:0:8", ["const:fc8:8"]]
- 00937290 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00937290 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00937290 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0093af50 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0093af50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0093af50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0093af50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00937290 bytes 08213f91
+ 0093af50 bytes 08a13391
- 0093729c ["INT_ADD", "register:40f0:8", ["const:93729c:8", "const:4:8"]]
- 0093729c ["CALL", null, ["callee:00c5caf0:8"]]
+ 0093af5c ["INT_ADD", "register:40f0:8", ["const:93af5c:8", "const:4:8"]]
+ 0093af5c ["CALL", null, ["callee:00c5caf0:8"]]
- 0093729c bytes cd870c94
+ 0093af5c bytes e5860c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6df12bf25b4ba17940b1bafac6760682"></a>

### [`009372c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009372c0.md) → [`0093af80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093a/0093af80.md) _INIT_185

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 79.10% / 新版 79.10%

CFGの説明率　旧版 45.71% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009372f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937318"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093733c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:009372f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:009372fc",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00937318",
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
      "0093afb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0093afbc",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0093afd8",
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

- 旧版 [`009372f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009372c0.md#insn-009372f0) · [`00937318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009372c0.md#insn-00937318) · [`0093733c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009372c0.md#insn-0093733c)

~~~diff
- 009372f0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 009372f0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 009372f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 009372f0 bytes a9831ff8
- 00937318 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00937318 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00937318 bytes e013813c
- 0093733c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 0093733c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0093733c bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2067932b993d9956e20b8613082296ec"></a>

### [`00937650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937650.md) → [`0093b310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093b310.md) FUN_0093b310

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 15件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 15件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.28% / 新版 76.28%

CFGの説明率　旧版 78.95% / 新版 78.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `store_destination` 1件, `store_value` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 13件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937654"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937654"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937658"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00937654",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00937658",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0093765c",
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
      "0093b314",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0093b318",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0093b31c",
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

- 旧版 [`00937654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937650.md#insn-00937654) · [`00937658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937650.md#insn-00937658) · [`0093765c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937650.md#insn-0093765c)

~~~diff
- 00937654 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00937654 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00937654 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1a0:8"]]
- 00937654 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00937654 bytes fd7b1aa9
- 00937658 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:1b0:8"]]
- 00937658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 00937658 bytes fcdb00f9
- 0093765c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0093765c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0093765c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1c0:8"]]
- 0093765c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0093765c bytes f6571ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a39bf27384eb3928977ad5df3c8d675a"></a>

### [`0093792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md) → [`0093b5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093b5ec.md) FUN_0093b5ec

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 39件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005e8098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8098.md) [`005edb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005edb98.md) [`005f020c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f020c.md) [`005f5b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f5b90.md) · 呼出先 5件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md)
- 新版 呼出元 39件 [`005bedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005bedf8.md) [`005ea2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ea/005ea2b0.md) [`005efdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ef/005efdb0.md) [`005f2424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f2/005f2424.md) [`005f7df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f7/005f7df4.md) · 呼出先 5件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5ccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ccb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 79.21% / 新版 79.21%

CFGの説明率　旧版 52.17% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093793c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093793c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937940"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0093793c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00937940",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00937944",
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
      "0093b5fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0093b600",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0093b604",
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

- 旧版 [`0093793c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md#insn-0093793c) · [`00937940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md#insn-00937940) · [`00937944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md#insn-00937944)

~~~diff
- 0093793c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0093793c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0093793c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 0093793c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0093793c bytes f85f04a9
- 00937940 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00937940 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00937940 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00937940 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00937940 bytes f65705a9
- 00937944 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00937944 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00937944 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00937944 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00937944 bytes f44f06a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-071ca2a8545d74dad6f08cab6a2abad6"></a>

### [`00937c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937c5c.md) → [`0093b91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093b91c.md) _INIT_186

採用 · 移動量 `+0x3cc0` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 73.45% / 新版 73.45%

CFGの説明率　旧版 51.35% / 新版 55.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937c8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937cb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00937cc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00937c8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00937c98",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00937cb4",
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
      "0093b94c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0093b958",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0093b974",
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

- 旧版 [`00937c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937c5c.md#insn-00937c8c) · [`00937cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937c5c.md#insn-00937cb4) · [`00937cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/00937c5c.md#insn-00937cc0)

~~~diff
- 00937c8c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00937c8c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00937c8c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00937c8c bytes a9831ff8
- 00937cb4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00937cb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00937cb4 bytes e013813c
- 00937cc0 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00937cc0 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:41:8"]]
- 00937cc0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00937cc0 bytes e9130478
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58b83d7918e6a2c0f82d8923ac2fcd0e"></a>

### [`0093801c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/0093801c.md) → [`0093bcdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093b/0093bcdc.md) FUN_0093bcdc

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 56.82% / 新版 56.82%

CFGの説明率　旧版 31.88% / 新版 30.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 33件, `unresolved_call_alignment` 19件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 85件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093806c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093809c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0093be8c",
      "incomplete_value": true,
      "site": "0093be98",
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
                "const:4d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009381cc",
      "incomplete_value": true,
      "site": "009381d8",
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
                "const:820:8"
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
      "unmatched:0093806c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0093806c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00938070",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086e478"
      ]
    ]
  ],
  "added": [
    [
      "0093bd2c",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "0093bd2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c8]",
        null,
        null
      ]
    ],
    [
      "0093bd30",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0086e478"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0093806c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/0093801c.md#insn-0093806c) · [`0093809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/0093801c.md#insn-0093809c) · [`009382e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/0093801c.md#insn-009382e8)

~~~diff
- 0093806c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:b8:8"]]
- 0093806c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0093806c bytes e85f00f9
- 0093809c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:99:8"]]
- 0093809c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0093809c bytes e093893c
- 009382e8 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:20:8"]]
- 009382e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
- 009382e8 bytes 142000b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29f7ce975912d0481d4a8a8551c25cbf"></a>

### [`00938e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938e28.md) → [`0093cae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093cae8.md) FUN_0093cae8

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0071ed80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071e/0071ed80.md) [`007cb624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cb624.md) [`007de460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de460.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046de2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de2c.md) [`0080c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c13c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 6件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`00720f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00720/00720f28.md) [`007ce488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ce/007ce488.md) [`007e0ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e0/007e0ac4.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0047005c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/0047005c.md) [`0080e7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080e7c4.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.57% / 新版 84.57%

CFGの説明率　旧版 59.46% / 新版 64.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00938ffc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00939000"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "009390a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00938f98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc6c"
      ]
    ],
    [
      "unmatched:00938f9c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc8c"
      ]
    ],
    [
      "unmatched:00938fa8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc8c"
      ]
    ]
  ],
  "added": [
    [
      "0093cc58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc6c"
      ]
    ],
    [
      "0093cc5c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc8c"
      ]
    ],
    [
      "0093cc68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093cc8c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00938f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938e28.md#insn-00938f98) · [`00938fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938e28.md#insn-00938fa8) · [`00938ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938e28.md#insn-00938ffc)

~~~diff
- 00938f98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00938f98 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 00938f98 bytes a80000b5
- 00938fa8 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00938fa8 ["CBRANCH", null, ["local:b31:8", "tmp:0:1"]]
- 00938fa8 bytes 280100b4
- 00938ffc ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:48:8"]]
- 00938ffc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00938ffc bytes 0080843c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d36d10100e9d6685503f99d5acd8917"></a>

### [`00939118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939118.md) → [`0093cdd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093cdd8.md) FUN_0093cdd8

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 99.29% / 新版 99.29%

CFGの説明率　旧版 75.56% / 新版 82.93%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0093ced8",
      "incomplete_value": false,
      "site": "0093cee0",
      "value": [
        "leaf",
        "const:40:8"
      ]
    },
    "old": null,
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "0093933c"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "0093cffc"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00939220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939118.md#insn-00939220) · [`0093933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939118.md#insn-0093933c)
- 新版 [`0093cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093cdd8.md#insn-0093cee0) · [`0093cffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093c/0093cdd8.md#insn-0093cffc)

~~~diff
- 00939220 ["INT_ADD", "register:40f0:8", ["const:939220:8", "const:4:8"]]
- 00939220 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0093cee0 ["INT_ADD", "register:40f0:8", ["const:93cee0:8", "const:4:8"]]
+ 0093cee0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00939220 bytes e87f0c94
+ 0093cee0 bytes 007f0c94
- 0093933c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0093933c ["RETURN", null, ["register:0:8"]]
- 0093933c bytes c0035fd6
+ 0093cffc ["COPY", "register:0:8", ["register:40f0:8"]]
+ 0093cffc ["RETURN", null, ["register:0:8"]]
+ 0093cffc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93c800e72ddf38192bffa6ffdad164a5"></a>

### [`00939418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939418.md) → [`0093d0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d0d8.md) FUN_0093d0d8

採用 · 移動量 `+0x3cc0` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005dc700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc700.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`0080c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c13c.md)
- 新版 呼出元 2件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 13件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005de92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005de/005de92c.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`0080e7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080e/0080e7c4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 93.89% / 新版 93.89%

CFGの説明率　旧版 87.13% / 新版 90.72%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00939444"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0093944c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00939458"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00939444",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ],
    [
      "unmatched:0093944c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00939458",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0093d104",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ],
    [
      "0093d10c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "0093d118",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00939444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939418.md#insn-00939444) · [`0093944c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939418.md#insn-0093944c) · [`00939458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939418.md#insn-00939458)

~~~diff
- 00939444 ["COPY", "tmp:0:8", ["register:8:8"]]
- 00939444 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00939444 bytes e80300f9
- 0093944c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0093944c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0093944c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0093944c bytes a8831ff8
- 00939458 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00939458 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 00939458 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:18:8"]]
- 00939458 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00939458 bytes e98301a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dfa4decd0145107dcf4252db4d1024c"></a>

### [`00939868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939868.md) → [`0093d528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d528.md) FUN_0093d528

採用 · 移動量 `+0x3cc0` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00939418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939418.md) [`00939adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939adc.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 2件 [`0093d0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d0d8.md) [`0093d79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0093d/0093d79c.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 94.84% / 新版 94.84%

CFGの説明率　旧版 60.29% / 新版 66.13%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00939938"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0093d5f8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0093997c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0093d62c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00939980"
      ]
    ],
    [
      "unmatched:0093997c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093d660"
      ]
    ],
    [
      "unmatched:0093998c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093d634"
      ]
    ]
  ],
  "added": [
    [
      "0093d62c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093d640"
      ]
    ],
    [
      "0093d63c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093d660"
      ]
    ],
    [
      "0093d64c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0093d634"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00939938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939868.md#insn-00939938) · [`0093997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939868.md#insn-0093997c) · [`0093998c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/00939868.md#insn-0093998c)

~~~diff
- 00939938 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 00939938 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00939938 bytes 681a00f9
- 0093997c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 0093997c ["CBRANCH", null, ["local:b33:8", "tmp:0:1"]]
- 0093997c bytes 280100b4
- 0093998c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0093998c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 0093998c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 0093998c ["CBRANCH", null, ["local:b24:8", "tmp:2:1"]]
- 0093998c bytes 4cffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


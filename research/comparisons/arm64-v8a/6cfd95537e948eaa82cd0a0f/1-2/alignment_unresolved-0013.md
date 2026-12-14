# v16.0.4 → v16.1.0 · 命令位置の検査未完了 (13)

[一覧の目次](README.md)

<a id="compare-3b100680b8d2785320b87b8da4b6bf56"></a>

### [`00b3c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c310.md) → [`00b3fc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3fc4c.md) FUN_00b3fc4c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b3a224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3a/00b3a224.md) [`00b3c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c310.md) · 呼出先 2件 [`00b3c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c310.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00b3db60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3d/00b3db60.md) [`00b3fc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3fc4c.md) · 呼出先 2件 [`00b3fc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3fc4c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 40.91% / 新版 45.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3c314"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3c314"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3c318"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b3c314",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b3c318",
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
      "00b3fc50",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b3fc54",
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

- 旧版 [`00b3c314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c310.md#insn-00b3c314) · [`00b3c318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c310.md#insn-00b3c318)
- 新版 [`00b3fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3fc4c.md#insn-00b3fc50)

~~~diff
- 00b3c314 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b3c314 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b3c314 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b3c314 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b3c314 bytes fd7bbea9
- 00b3c318 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b3c318 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b3c318 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b3c318 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b3c318 bytes f44f01a9
+ 00b3fc50 ["COPY", "tmp:0:8", ["register:40e8:8"]]
+ 00b3fc50 ["COPY", "tmp:1:8", ["register:40f0:8"]]
+ 00b3fc50 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 00b3fc50 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00b3fc50 bytes fd7bbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b590d31e31422e1ac7000f6a8149c58f"></a>

### [`00b3c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c9cc.md) → [`00b40308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40308.md) FUN_00b40308

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00b3b704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3b/00b3b704.md) [`00b3b8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3b/00b3b8cc.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00b3f040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3f040.md) [`00b3f208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3f208.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 94.38% / 新版 94.38%

CFGの説明率　旧版 50.00% / 新版 47.37%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3ca68"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3cad4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b403a4"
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
      "unmatched:00b3ca68",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00b3cad4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b403a4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00b40410",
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

- 旧版 [`00b3ca68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c9cc.md#insn-00b3ca68) · [`00b3cad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3c9cc.md#insn-00b3cad4)
- 新版 [`00b403a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40308.md#insn-00b403a4)

~~~diff
- 00b3ca68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b3ca68 ["INT_ADD", "register:40f0:8", ["const:b3ca68:8", "const:4:8"]]
- 00b3ca68 ["CALLIND", null, ["register:0:8"]]
- 00b3ca68 bytes 00013fd6
- 00b3cad4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b3cad4 ["INT_ADD", "register:40f0:8", ["const:b3cad4:8", "const:4:8"]]
- 00b3cad4 ["CALLIND", null, ["register:0:8"]]
- 00b3cad4 bytes 00013fd6
+ 00b403a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b403a4 ["INT_ADD", "register:40f0:8", ["const:b403a4:8", "const:4:8"]]
+ 00b403a4 ["CALLIND", null, ["register:0:8"]]
+ 00b403a4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b43ac2f39255a15d1879efc7c619f6e5"></a>

### [`00b3cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3cb34.md) → [`00b40470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b40/00b40470.md) FUN_00b40470

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`00b3be20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3b/00b3be20.md) [`00b3bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3b/00b3bee0.md) [`00b3bfec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3b/00b3bfec.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`00b3f75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3f75c.md) [`00b3f81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3f81c.md) [`00b3f928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3f/00b3f928.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3cb8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3cb94"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3cb9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b3cbc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b404b4"
      ]
    ],
    [
      "unmatched:00b3cbd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b40558"
      ]
    ]
  ],
  "added": [
    [
      "00b40504",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b404b4"
      ]
    ],
    [
      "00b4050c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b40558"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b3cb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3cb34.md#insn-00b3cb8c) · [`00b3cb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3cb34.md#insn-00b3cb94) · [`00b3cb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3c/00b3cb34.md#insn-00b3cb9c)

~~~diff
- 00b3cb8c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b3cb8c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b3cb8c ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00b3cb8c ["COPY", "register:40c8:8", ["tmp:0:8"]]
- 00b3cb8c bytes 39018a9a
- 00b3cb94 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b3cb94 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b3cb94 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b3cb94 ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00b3cb94 bytes 2001889a
- 00b3cb9c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b3cb9c ["COPY", "tmp:1:8", ["register:40b0:8"]]
- 00b3cb9c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b3cb9c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b3cb9c bytes c232999a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a75abd68b1c6e0b5aed9eb0d08124f7"></a>

### [`00b3dbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3dbf0.md) → [`00b4152c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b41/00b4152c.md) FUN_00b4152c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 20件 [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`00476ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476ec0.md) [`0048dc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dc8c.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 20件 [`004473c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00447/004473c0.md) [`004790f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/004790f0.md) [`0048febc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048febc.md) [`00491a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00491/00491a00.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 3件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.43% / 新版 84.43%

CFGの説明率　旧版 55.00% / 新版 55.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3dbf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3dbf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3dbf4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b3dbf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b3dbf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b3dbf8",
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
      "00b4152c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b41530",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b41534",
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

- 旧版 [`00b3dbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3dbf0.md#insn-00b3dbf0) · [`00b3dbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3dbf0.md#insn-00b3dbf4) · [`00b3dbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3dbf0.md#insn-00b3dbf8)

~~~diff
- 00b3dbf0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b3dbf0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b3dbf0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b3dbf0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b3dbf0 bytes fd7bbca9
- 00b3dbf4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00b3dbf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00b3dbf4 bytes f70b00f9
- 00b3dbf8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b3dbf8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b3dbf8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b3dbf8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b3dbf8 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3f8f6edbd90195c6630c8d68158858b"></a>

### [`00b3f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md) → [`00b43060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b43/00b43060.md) FUN_00b43060

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 40件 [`005ccae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccae4.md) [`006068d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md) [`00676b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676b2c.md) [`00679934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00679/00679934.md) [`006d23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d23f8.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 40件 [`005ced10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ce/005ced10.md) [`00608920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608920.md) [`00678b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678b70.md) [`0067b980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0067b/0067b980.md) [`006d44dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d44dc.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 58.67% / 新版 58.67%

CFGの説明率　旧版 9.09% / 新版 9.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3f804"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3f808"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b3f814"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b3f74c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b3f780"
      ]
    ],
    [
      "00b430ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b3f780"
      ]
    ],
    [
      "unmatched:00b3f780",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "00b43088",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b430bc"
      ]
    ],
    [
      "00b430ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b430bc"
      ]
    ],
    [
      "00b430bc",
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

- 旧版 [`00b3f74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md#insn-00b3f74c) · [`00b3f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md#insn-00b3f760) · [`00b3f77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md#insn-00b3f77c)

~~~diff
- 00b3f74c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00b3f74c ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b3f74c bytes a90100b4
- 00b3f760 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b3f760 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b3f760 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00b3f760 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b3f760 bytes 08b1899a
- 00b3f77c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b3f77c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00b3f77c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00b3f77c ["COPY", "tmp:3:8", ["register:40a0:8"]]
- 00b3f77c bytes 94c2889a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36db442f9c6900ece6d23e83382cd156"></a>

### [`00b40b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40b18.md) → [`00b44454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44454.md) FUN_00b44454

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40b30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4446c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40b38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b40b30",
      "DATA",
      [
        "storage",
        "00c90818",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00b40b34",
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
      "00b4446c",
      "DATA",
      [
        "storage",
        "00c94538",
        null,
        "undefined *"
      ]
    ],
    [
      "00b44470",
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

- 旧版 [`00b40b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40b18.md#insn-00b40b30) · [`00b40b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40b18.md#insn-00b40b38)
- 新版 [`00b4446c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44454.md#insn-00b4446c)

~~~diff
- 00b40b30 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00b40b30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b40b30 bytes 080000f9
- 00b40b38 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b40b38 ["RETURN", null, ["register:0:8"]]
- 00b40b38 bytes c0035fd6
+ 00b4446c ["COPY", "tmp:0:8", ["register:4000:8"]]
+ 00b4446c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00b4446c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-664d0590490479dad2f203327bc9d139"></a>

### [`00b40c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40c9c.md) → [`00b445d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b445d8.md) FUN_00b445d8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40cc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40cc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b445fc"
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
      "unmatched:00b40cc0",
      "DATA",
      [
        "storage",
        "00c90898",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00b40cc4",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b40cc8",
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
      "00b445fc",
      "DATA",
      [
        "storage",
        "00c945b8",
        null,
        "undefined *"
      ]
    ],
    [
      "00b44600",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b44604",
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

- 旧版 [`00b40cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40c9c.md#insn-00b40cc0) · [`00b40ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40c9c.md#insn-00b40ccc)
- 新版 [`00b445fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b445d8.md#insn-00b445fc)

~~~diff
- 00b40cc0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b40cc0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b40cc0 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00b40cc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b40cc0 bytes 082400a9
- 00b40ccc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b40ccc ["RETURN", null, ["register:0:8"]]
- 00b40ccc bytes c0035fd6
+ 00b445fc ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00b445fc ["COPY", "tmp:1:8", ["register:4048:8"]]
+ 00b445fc ["COPY", "tmp:2:8", ["register:4000:8"]]
+ 00b445fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00b445fc bytes 082400a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4881004d2c0ba91667c59f9099cb4e37"></a>

### [`00b40cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40cd0.md) → [`00b4460c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b4460c.md) FUN_00b4460c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40cdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b40cdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b44618"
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
      "unmatched:00b40cdc",
      "DATA",
      [
        "storage",
        "00c90898",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00b44618",
      "DATA",
      [
        "storage",
        "00c945b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b40cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40cd0.md#insn-00b40cdc) · [`00b40ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b40/00b40cd0.md#insn-00b40ce0)
- 新版 [`00b44618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b4460c.md#insn-00b44618)

~~~diff
- 00b40cdc ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b40cdc ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00b40cdc ["COPY", "tmp:2:8", ["register:4008:8"]]
- 00b40cdc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b40cdc bytes 292000a9
- 00b40ce0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b40ce0 ["RETURN", null, ["register:0:8"]]
- 00b40ce0 bytes c0035fd6
+ 00b44618 ["COPY", "tmp:0:8", ["register:4048:8"]]
+ 00b44618 ["COPY", "tmp:1:8", ["register:4040:8"]]
+ 00b44618 ["COPY", "tmp:2:8", ["register:4008:8"]]
+ 00b44618 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
+ 00b44618 bytes 292000a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ca02de99c6cbfd5f4011ec0b67e850a"></a>

### [`00b411b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b411b8.md) → [`00b44af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44af4.md) FUN_00b44af4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b416c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md) · 呼出先 2件 [`00c5bc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc70.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md)
- 新版 呼出元 1件 [`00b44ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ffc.md) · 呼出先 2件 [`00c5f590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f590.md) [`00c5f8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8b0.md)

変更の種類 branch_condition_or_target, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b411dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b44b18"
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
      "00b44b0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b411e0"
      ]
    ],
    [
      "unmatched:00b411e0",
      "DATA",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b411e8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f590"
      ]
    ]
  ],
  "added": [
    [
      "00b44b0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b44b1c"
      ]
    ],
    [
      "00b44b1c",
      "DATA",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b44b24",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5f590"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b411dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b411b8.md#insn-00b411dc) · [`00b411c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b411b8.md#insn-00b411c8)
- 新版 [`00b44b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44af4.md#insn-00b44b18) · [`00b44b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44af4.md#insn-00b44b04)

~~~diff
- 00b411dc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b411dc ["RETURN", null, ["register:0:8"]]
- 00b411dc bytes c0035fd6
+ 00b44b18 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b44b18 ["RETURN", null, ["register:0:8"]]
+ 00b44b18 bytes c0035fd6
- 00b411c8 ["INT_ADD", "register:40f0:8", ["const:b411c8:8", "const:4:8"]]
- 00b411c8 ["CALL", null, ["callee:00c5f8b0:8"]]
+ 00b44b04 ["INT_ADD", "register:40f0:8", ["const:b44b04:8", "const:4:8"]]
+ 00b44b04 ["CALL", null, ["callee:00c5f8b0:8"]]
- 00b411c8 bytes 726b0494
+ 00b44b04 bytes 6b6b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47115ace5dfcc11922980982805883fe"></a>

### [`00b4123c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b4123c.md) → [`00b44b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44b78.md) _ZN8firebase9analytics8internal10FutureData7DestroyEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c000.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md)
- 新版 呼出元 1件 [`00c5f920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f920.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8a0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41254"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b44b90"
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
      "00b44b88",
      "READ",
      [
        "storage",
        "00c9c9d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b44b8c",
      "READ",
      [
        "storage",
        "01126668",
        "_ZN8firebase9analytics8internal10FutureData14s_future_data_E",
        "undefined8"
      ]
    ],
    [
      "unmatched:00b41254",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b44ba4"
      ]
    ]
  ],
  "added": [
    [
      "00b44b88",
      "READ",
      [
        "storage",
        "00ca06f0",
        null,
        "pointer"
      ]
    ],
    [
      "00b44b8c",
      "READ",
      [
        "storage",
        "011554d8",
        "_ZN8firebase9analytics8internal10FutureData14s_future_data_E",
        "undefined8"
      ]
    ],
    [
      "00b44b90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b44ba4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b4123c.md#insn-00b41254) · [`00b41248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b4123c.md#insn-00b41248)
- 新版 [`00b44b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44b78.md#insn-00b44b90) · [`00b44b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44b78.md#insn-00b44b84)

~~~diff
- 00b41254 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 00b41254 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b41254 bytes b30000b4
+ 00b44b90 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 00b44b90 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b44b90 bytes b30000b4
- 00b41248 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00b44b84 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00b41248 bytes d40a00f0
+ 00b44b84 bytes f40a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a7637523c5f6c1d351d83207095d1db"></a>

### [`00b41624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41624.md) → [`00b44f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f60.md) FUN_00b44f60

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) · 呼出先 1件 [`00c59260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59260.md)
- 新版 呼出元 1件 [`00b44f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f10.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb80.md)

変更の種類 constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41644"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b44f80"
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
      "00b44f78",
      "READ",
      [
        "storage",
        "00c9bed0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b41644",
      "DATA",
      [
        "storage",
        "00c97af0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00b44f78",
      "READ",
      [
        "storage",
        "00c9fbf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b44f80",
      "DATA",
      [
        "storage",
        "00c9b810",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41624.md#insn-00b41644) · [`00b41634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41624.md#insn-00b41634)
- 新版 [`00b44f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f60.md#insn-00b44f80) · [`00b44f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44f60.md#insn-00b44f70)

~~~diff
- 00b41644 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b41644 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b41644 bytes 680200f9
+ 00b44f80 ["COPY", "tmp:0:8", ["register:4098:8"]]
+ 00b44f80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00b44f80 bytes 680200f9
- 00b41634 ["INT_ADD", "register:40f0:8", ["const:b41634:8", "const:4:8"]]
- 00b41634 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b44f70 ["INT_ADD", "register:40f0:8", ["const:b44f70:8", "const:4:8"]]
+ 00b44f70 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b41634 bytes 0b5f0494
+ 00b44f70 bytes 045f0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-059b9fd9bf682e0b0def8fca467db893"></a>

### [`00b416c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md) → [`00b44ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ffc.md) _INIT_277

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b41184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md) [`00b411b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b411b8.md) [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b44ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44ac0.md) [`00b44af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b44/00b44af4.md) [`00c5f810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f810.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b416d0",
      "PARAM",
      [
        "storage",
        "01126648",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b416e0",
      "WRITE",
      [
        "storage",
        "01126648",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b416e0",
      "DATA",
      [
        "storage",
        "002a83ce",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4500c",
      "PARAM",
      [
        "storage",
        "011554b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4501c",
      "WRITE",
      [
        "storage",
        "011554b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4501c",
      "DATA",
      [
        "storage",
        "002a902d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b416e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md#insn-00b416e0) · [`00b416e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md#insn-00b416e4) · [`00b416e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md#insn-00b416e8)

~~~diff
- 00b416e0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b416e0 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00b416e0 ["COPY", "tmp:2:8", ["register:4000:8"]]
- 00b416e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b416e0 bytes 082400a9
- 00b416e4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:10:8"]]
- 00b416e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00b416e4 bytes 0a0800f9
- 00b416e8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b416e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b416e8 ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:18:8"]]
- 00b416e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b416e8 bytes 1f600039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c60da376971f699d8a864187d2f27f8e"></a>

### [`00b416f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416f0.md) → [`00b4502c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4502c.md) _ZN8firebase9analytics9analytics19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b416f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b416f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b416f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41700",
      "READ",
      [
        "storage",
        "01126670",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4502c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b45030",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4503c",
      "READ",
      [
        "storage",
        "011554e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b416f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416f0.md#insn-00b416f0) · [`00b416f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416f0.md#insn-00b416f4) · [`00b41704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416f0.md#insn-00b41704)

~~~diff
- 00b416f0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b416f0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b416f0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b416f0 bytes f30f1ef8
- 00b416f4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b416f4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b416f4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b416f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b416f4 bytes fd7b01a9
- 00b41704 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b41704 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b41704 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85c29ea4a0a893c7b60ff0ad27a6c07f"></a>

### [`00b41950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41950.md) → [`00b4528c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4528c.md) _ZN8firebase9analytics9analytics11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41970"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b452ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41988"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b452a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b41974"
      ]
    ],
    [
      "unmatched:00b4196c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b41970",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b452a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b452b0"
      ]
    ],
    [
      "00b452a8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b452ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41950.md#insn-00b41970) · [`00b41988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41950.md#insn-00b41988)
- 新版 [`00b452ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4528c.md#insn-00b452ac)

~~~diff
- 00b41970 ["INT_ADD", "register:40f0:8", ["const:b41970:8", "const:4:8"]]
- 00b41970 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b41970 bytes 706a0494
- 00b41988 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b41988 ["RETURN", null, ["register:0:8"]]
- 00b41988 bytes c0035fd6
+ 00b452ac ["INT_ADD", "register:40f0:8", ["const:b452ac:8", "const:4:8"]]
+ 00b452ac ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b452ac bytes 696a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30a99c649cdb9b28b8759e48cef704b4"></a>

### [`00b419fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b419fc.md) → [`00b45338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b45338.md) _ZN8firebase9analytics9analytics10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 26.67% / 新版 26.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b419fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41a00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41a00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b419fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41a00",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4534c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b41a20"
      ]
    ]
  ],
  "added": [
    [
      "00b45338",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4533c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4534c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4535c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b419fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b419fc.md#insn-00b419fc) · [`00b41a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b419fc.md#insn-00b41a00) · [`00b41a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b419fc.md#insn-00b41a1c)

~~~diff
- 00b419fc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b419fc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b419fc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b419fc bytes f30f1ef8
- 00b41a00 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b41a00 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b41a00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b41a00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b41a00 bytes fd7b01a9
- 00b41a1c ["INT_ADD", "register:40f0:8", ["const:b41a1c:8", "const:4:8"]]
- 00b41a1c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b41a1c bytes 456a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc15830e4f4991360eafafd0aa5afd78"></a>

### [`00b41c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41c98.md) → [`00b455d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b455d4.md) _ZN8firebase9analytics22analytics_consent_type11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 26.67% / 新版 26.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41c98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41c9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41c9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b41c98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41c9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b455e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b41cbc"
      ]
    ]
  ],
  "added": [
    [
      "00b455d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b455d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b455e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b455f8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41c98.md#insn-00b41c98) · [`00b41c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41c98.md#insn-00b41c9c) · [`00b41cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41c98.md#insn-00b41cb8)

~~~diff
- 00b41c98 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b41c98 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b41c98 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b41c98 bytes f30f1ef8
- 00b41c9c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b41c9c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b41c9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b41c9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b41c9c bytes fd7b01a9
- 00b41cb8 ["INT_ADD", "register:40f0:8", ["const:b41cb8:8", "const:4:8"]]
- 00b41cb8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b41cb8 bytes 9e690494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99a04198538a15d73c822e45568f4567"></a>

### [`00b41d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d44.md) → [`00b45680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b45680.md) _ZN8firebase9analytics22analytics_consent_type10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41d64"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b456a0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41d7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b45694",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b41d68"
      ]
    ],
    [
      "unmatched:00b41d60",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b41d64",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b45694",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b456a4"
      ]
    ],
    [
      "00b4569c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b456a0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d44.md#insn-00b41d64) · [`00b41d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d44.md#insn-00b41d7c)
- 新版 [`00b456a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b45680.md#insn-00b456a0)

~~~diff
- 00b41d64 ["INT_ADD", "register:40f0:8", ["const:b41d64:8", "const:4:8"]]
- 00b41d64 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b41d64 bytes 73690494
- 00b41d7c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b41d7c ["RETURN", null, ["register:0:8"]]
- 00b41d7c bytes c0035fd6
+ 00b456a0 ["INT_ADD", "register:40f0:8", ["const:b456a0:8", "const:4:8"]]
+ 00b456a0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b456a0 bytes 6c690494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfa4ab3828cbf637e331e7680ac892d2"></a>

### [`00b41d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d80.md) → [`00b456bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b456bc.md) _ZN8firebase9analytics24analytics_consent_status19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 25.00% / 新版 25.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41d80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41d84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41d84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b41d80",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41d84",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41d90",
      "READ",
      [
        "storage",
        "01126718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b456bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b456c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b456cc",
      "READ",
      [
        "storage",
        "01155588",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d80.md#insn-00b41d80) · [`00b41d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d80.md#insn-00b41d84) · [`00b41d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41d80.md#insn-00b41d94)

~~~diff
- 00b41d80 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b41d80 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b41d80 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b41d80 bytes f30f1ef8
- 00b41d84 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b41d84 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b41d84 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b41d84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b41d84 bytes fd7b01a9
- 00b41d94 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b41d94 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00b41d94 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b912ea879b84fd3c5a3df9e4d9b0b4b9"></a>

### [`00b41e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e00.md) → [`00b4573c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4573c.md) _ZN8firebase9analytics24analytics_consent_status10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 23.53% / 新版 23.53%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4576c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e14"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b41e10",
      "READ",
      [
        "storage",
        "01126718",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b41e14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b41e34"
      ]
    ],
    [
      "unmatched:00b41e20",
      "PARAM",
      [
        "storage",
        "002a3a28",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4574c",
      "READ",
      [
        "storage",
        "01155588",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45750",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b45770"
      ]
    ],
    [
      "00b4575c",
      "PARAM",
      [
        "storage",
        "002a46f3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e00.md#insn-00b41e14) · [`00b41e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e00.md#insn-00b41e28) · [`00b41e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e00.md#insn-00b41e30)

~~~diff
- 00b41e14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b41e14 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b41e14 bytes 080100b5
- 00b41e28 ["INT_ADD", "register:40f0:8", ["const:b41e28:8", "const:4:8"]]
- 00b41e28 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b41e28 bytes 06690494
- 00b41e30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00b41e30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b41e30 bytes 608e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5614bddb192c79524fa7c62dc475d20"></a>

### [`00b41e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e88.md) → [`00b457c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b457c4.md) _ZN8firebase9analytics24analytics_consent_status8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e90"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b457cc"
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
      "unmatched:00b41e8c",
      "READ",
      [
        "storage",
        "01126718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b457c8",
      "READ",
      [
        "storage",
        "01155588",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b41e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e88.md#insn-00b41e90) · [`00b41e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e88.md#insn-00b41e88)
- 新版 [`00b457cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b457c4.md#insn-00b457cc)

~~~diff
- 00b41e90 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b41e90 ["RETURN", null, ["register:0:8"]]
- 00b41e90 bytes c0035fd6
+ 00b457cc ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b457cc ["RETURN", null, ["register:0:8"]]
+ 00b457cc bytes c0035fd6
- 00b41e88 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b41e88 bytes 282f00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d79c31233534e848de6c74041d9cffc"></a>

### [`00b41e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e94.md) → [`00b457d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b457d0.md) _ZN8firebase9analytics24analytics_consent_status15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 14.29% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e94"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b41e98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b41e94",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41e98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b41e9c",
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
      "00b457d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b457d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b457d8",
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

- 旧版 [`00b41e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e94.md#insn-00b41e94) · [`00b41e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e94.md#insn-00b41e98) · [`00b41e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41e94.md#insn-00b41e9c)

~~~diff
- 00b41e94 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b41e94 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b41e94 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b41e94 bytes f50f1df8
- 00b41e98 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b41e98 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b41e98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b41e98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b41e98 bytes f44f01a9
- 00b41e9c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b41e9c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b41e9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b41e9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b41e9c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9a577ca6507fb6159ef8db568c7a7dd"></a>

### [`00b41fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41fe0.md) → [`00b4591c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4591c.md) _ZN8firebase9analytics24analytics_consent_status11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b42000"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4593c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b42018"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b45930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b42004"
      ]
    ],
    [
      "unmatched:00b41ffc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b42000",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b45930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b45940"
      ]
    ],
    [
      "00b45938",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4593c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b42000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41fe0.md#insn-00b42000) · [`00b42018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41fe0.md#insn-00b42018)
- 新版 [`00b4593c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b4591c.md#insn-00b4593c)

~~~diff
- 00b42000 ["INT_ADD", "register:40f0:8", ["const:b42000:8", "const:4:8"]]
- 00b42000 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b42000 bytes cc680494
- 00b42018 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b42018 ["RETURN", null, ["register:0:8"]]
- 00b42018 bytes c0035fd6
+ 00b4593c ["INT_ADD", "register:40f0:8", ["const:b4593c:8", "const:4:8"]]
+ 00b4593c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4593c bytes c5680494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34abd8c01840182ae230db0be0ae1ea0"></a>

### [`00b423bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b423bc.md) → [`00b45cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b45/00b45cf8.md) _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5f7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7f0.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 23.08% / 新版 23.08%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b423dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b423dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b423e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b423dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x100]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b423e0",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b423e4",
      "WRITE",
      [
        "storage",
        "Stack[-0xc0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b45d18",
      "WRITE",
      [
        "storage",
        "Stack[-0x100]",
        null,
        null
      ]
    ],
    [
      "00b45d1c",
      "WRITE",
      [
        "storage",
        "Stack[-0xe0]",
        null,
        null
      ]
    ],
    [
      "00b45d20",
      "WRITE",
      [
        "storage",
        "Stack[-0xc0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b423dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b423bc.md#insn-00b423dc) · [`00b423e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b423bc.md#insn-00b423e0) · [`00b423e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b423bc.md#insn-00b423e4)

~~~diff
- 00b423dc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b423dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5040:16"]]
- 00b423dc ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00b423dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5060:16"]]
- 00b423dc bytes e20f01ad
- 00b423e0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 00b423e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5080:16"]]
- 00b423e0 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00b423e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:50a0:16"]]
- 00b423e0 bytes e41702ad
- 00b423e4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:60:8"]]
- 00b423e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:50c0:16"]]
- 00b423e4 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00b423e4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:50e0:16"]]
- 00b423e4 bytes e61f03ad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1025d296603e711e2547ec8e2f4cebe5"></a>

### [`00b43958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43958.md) → [`00b47294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b47/00b47294.md) _ZN8firebase6FutureIvEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c100.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00c5fa20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa20.md) · 呼出先 3件 [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fa40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa40.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b439c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b472fc"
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
      "unmatched:00b439c0",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b472fc",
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

- 旧版 [`00b439c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43958.md#insn-00b439c0) · [`00b43978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43958.md#insn-00b43978)
- 新版 [`00b472fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b47/00b47294.md#insn-00b472fc) · [`00b472b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b47/00b47294.md#insn-00b472b4)

~~~diff
- 00b439c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b439c0 ["INT_ADD", "register:40f0:8", ["const:b439c0:8", "const:4:8"]]
- 00b439c0 ["CALLIND", null, ["register:0:8"]]
- 00b439c0 bytes 00013fd6
+ 00b472fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b472fc ["INT_ADD", "register:40f0:8", ["const:b472fc:8", "const:4:8"]]
+ 00b472fc ["CALLIND", null, ["register:0:8"]]
+ 00b472fc bytes 00013fd6
- 00b43978 ["INT_ADD", "register:40f0:8", ["const:b43978:8", "const:4:8"]]
- 00b43978 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00b472b4 ["INT_ADD", "register:40f0:8", ["const:b472b4:8", "const:4:8"]]
+ 00b472b4 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00b43978 bytes 8a610494
+ 00b472b4 bytes 83610494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9154fb21f949520668396ad976f9115a"></a>

### [`00b445b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b445b4.md) → [`00b47ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b47/00b47ef0.md) _ZN8firebase6FutureIlEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0f0.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00c5fa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa10.md) · 呼出先 3件 [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fa40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa40.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.97% / 新版 70.97%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b445b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b445b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b445b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b445b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b445b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b445bc",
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
      "00b47ef0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b47ef4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b47ef8",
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

- 旧版 [`00b445b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b445b4.md#insn-00b445b4) · [`00b445b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b445b4.md#insn-00b445b8) · [`00b445bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b445b4.md#insn-00b445bc)

~~~diff
- 00b445b4 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b445b4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b445b4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b445b4 bytes f50f1df8
- 00b445b8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b445b8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b445b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b445b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b445b8 bytes f44f01a9
- 00b445bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b445bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b445bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b445bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b445bc bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9118554bc016278f3228f68ad91dc1eb"></a>

### [`00b44c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b44c04.md) → [`00b48540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48540.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)
- 新版 呼出元 1件 [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5fcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcf0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 70.83% / 新版 70.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b44c54"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b48590"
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
      "unmatched:00b44c54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b48570"
      ]
    ]
  ],
  "added": [
    [
      "00b48590",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b48570"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b44c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b44c04.md#insn-00b44c54) · [`00b44c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b44/00b44c04.md#insn-00b44c30)
- 新版 [`00b48590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48540.md#insn-00b48590) · [`00b4856c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48540.md#insn-00b4856c)

~~~diff
- 00b44c54 ["CBRANCH", null, ["local:b2:8", "register:102:1"]]
- 00b44c54 bytes 02ffff54
+ 00b48590 ["CBRANCH", null, ["local:b2:8", "register:102:1"]]
+ 00b48590 bytes 02ffff54
- 00b44c30 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00b44c30 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4856c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00b4856c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b44c30 bytes 43010054
+ 00b4856c bytes 43010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d749bfb637f893c7e7b27fb1542c9060"></a>

### [`00b45568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45568.md) → [`00b48ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48ea4.md) _ZN8firebase11SetLogLevelENS_8LogLevelE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c420.md) · 呼出先 1件 [`00c5c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c440.md)
- 新版 呼出元 1件 [`00c5fd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd40.md) · 呼出先 1件 [`00c5fd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd60.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45570"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b48eac"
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
      "unmatched:00b4556c",
      "READ",
      [
        "storage",
        "00c9ca00",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b45570",
      "WRITE",
      [
        "storage",
        "00ca5970",
        "_ZN8firebase11g_log_levelE",
        "undefined4"
      ]
    ],
    [
      "unmatched:00b45574",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fd60"
      ]
    ]
  ],
  "added": [
    [
      "00b48ea8",
      "READ",
      [
        "storage",
        "00ca0720",
        null,
        "pointer"
      ]
    ],
    [
      "00b48eac",
      "WRITE",
      [
        "storage",
        "00ca9690",
        "_ZN8firebase11g_log_levelE",
        "undefined4"
      ]
    ],
    [
      "00b48eb0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fd60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45568.md#insn-00b45570) · [`00b45568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45568.md#insn-00b45568)
- 新版 [`00b48eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48ea4.md#insn-00b48eac)

~~~diff
- 00b45570 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b45570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 00b45570 bytes 000100b9
+ 00b48eac ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00b48eac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
+ 00b48eac bytes 000100b9
- 00b45568 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00b45568 bytes a80a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25d2838479710e70f87017bb74492064"></a>

### [`00b45588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45588.md) → [`00b48ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48ec4.md) _ZN8firebase11LogGetLevelEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45594"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b48ed0"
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
      "unmatched:00b4558c",
      "READ",
      [
        "storage",
        "00c9ca00",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b45590",
      "READ",
      [
        "storage",
        "00ca5970",
        "_ZN8firebase11g_log_levelE",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b48ec8",
      "READ",
      [
        "storage",
        "00ca0720",
        null,
        "pointer"
      ]
    ],
    [
      "00b48ecc",
      "READ",
      [
        "storage",
        "00ca9690",
        "_ZN8firebase11g_log_levelE",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45588.md#insn-00b45594) · [`00b45588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45588.md#insn-00b45588)
- 新版 [`00b48ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48ec4.md#insn-00b48ed0)

~~~diff
- 00b45594 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b45594 ["RETURN", null, ["register:0:8"]]
- 00b45594 bytes c0035fd6
+ 00b48ed0 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b48ed0 ["RETURN", null, ["register:0:8"]]
+ 00b48ed0 bytes c0035fd6
- 00b45588 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00b45588 bytes a80a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11e04398c5ef58383df0fd2422377f56"></a>

### [`00b4563c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4563c.md) → [`00b48f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48f78.md) _ZN8firebase7LogInfoEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c310.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)
- 新版 呼出元 1件 [`00c5fc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc30.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd70.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 63.41% / 新版 63.41%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45640"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45640"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45644"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45640",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45644",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4564c",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b48f7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b48f80",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b48f88",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4563c.md#insn-00b45640) · [`00b45644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4563c.md#insn-00b45644) · [`00b4564c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4563c.md#insn-00b4564c)

~~~diff
- 00b45640 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b45640 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b45640 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00b45640 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45640 bytes fc4f11a9
- 00b45644 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b45644 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b45644 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 00b45644 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45644 bytes fd7b12a9
- 00b4564c ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00b4564c ["COPY", "tmp:1:8", ["register:4010:8"]]
- 00b4564c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:88:8"]]
- 00b4564c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4564c bytes e18b08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f8bf9656963c654992ec33ea615ea78"></a>

### [`00b45828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45828.md) → [`00b49164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49164.md) _ZN8firebase9LogAssertEPKcz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)
- 新版 呼出元 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd70.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 50.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b458c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b49200"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b458c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45828.md#insn-00b458c4) · [`00b458a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45828.md#insn-00b458a4)
- 新版 [`00b49200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49164.md#insn-00b49200) · [`00b491e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49164.md#insn-00b491e0)

~~~diff
- 00b458c4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b458c4 ["RETURN", null, ["register:0:8"]]
- 00b458c4 bytes c0035fd6
+ 00b49200 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b49200 ["RETURN", null, ["register:0:8"]]
+ 00b49200 bytes c0035fd6
- 00b458a4 ["INT_ADD", "register:40f0:8", ["const:b458a4:8", "const:4:8"]]
- 00b458a4 ["CALL", null, ["callee:00c5fd70:8"]]
+ 00b491e0 ["INT_ADD", "register:40f0:8", ["const:b491e0:8", "const:4:8"]]
+ 00b491e0 ["CALL", null, ["callee:00c5fd70:8"]]
- 00b458a4 bytes eb5a0494
+ 00b491e0 bytes e45a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d2928f11188e6ee256125b74b0788f0"></a>

### [`00b45960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md) → [`00b4929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b4929c.md) _ZN8firebase14LogSetCallbackEPFvNS_8LogLevelEPKcPvES3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00b45434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00b48d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b48/00b48d70.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 36.36% / 新版 36.36%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45980"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45984"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b492bc"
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
      "unmatched:00b45968",
      "READ",
      [
        "storage",
        "00c9ca10",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b4596c",
      "READ",
      [
        "storage",
        "00c9ca18",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b45980",
      "WRITE",
      [
        "storage",
        "00ca5978",
        "_ZN8firebase14g_log_callbackE",
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b492a4",
      "READ",
      [
        "storage",
        "00ca0730",
        null,
        "pointer"
      ]
    ],
    [
      "00b492a8",
      "READ",
      [
        "storage",
        "00ca0738",
        null,
        "pointer"
      ]
    ],
    [
      "00b492bc",
      "WRITE",
      [
        "storage",
        "00ca9698",
        "_ZN8firebase14g_log_callbackE",
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md#insn-00b45980) · [`00b45984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md#insn-00b45984) · [`00b45988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md#insn-00b45988)

~~~diff
- 00b45980 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b45980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b45980 bytes 280100f9
- 00b45984 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00b45984 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00b45984 bytes 410100f9
- 00b45988 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b45988 ["RETURN", null, ["register:0:8"]]
- 00b45988 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23ba6fba4ffe474e8409bd666347ebad"></a>

### [`00b45b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45b08.md) → [`00b49444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49444.md) _ZN8firebase11LogMessageVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c410.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c520.md)
- 新版 呼出元 1件 [`00c5fd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd30.md) · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fe40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe40.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 35.00% / 新版 31.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45b0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45b10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45b10"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45b0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45b10",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45b24",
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
      "00b49448",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4944c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b49460",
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

- 旧版 [`00b45b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45b08.md#insn-00b45b0c) · [`00b45b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45b08.md#insn-00b45b10) · [`00b45b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45b08.md#insn-00b45b24)

~~~diff
- 00b45b0c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 00b45b0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00b45b0c bytes f31b00f9
- 00b45b10 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b45b10 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b45b10 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b45b10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45b10 bytes fd7b04a9
- 00b45b24 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b45b24 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b45b24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b45b24 bytes a9831ef8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01bebb13e423fb1999260864a0a0e4b3"></a>

### [`00b45e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md) → [`00b4978c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b4978c.md) _ZN8firebase4util12class_loader15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.59% / 新版 43.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45e50"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45e54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45e54"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45e50",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45e54",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45e58",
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
      "00b4978c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b49790",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b49794",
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

- 旧版 [`00b45e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md#insn-00b45e50) · [`00b45e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md#insn-00b45e54) · [`00b45e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md#insn-00b45e58)

~~~diff
- 00b45e50 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b45e50 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b45e50 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b45e50 bytes f50f1df8
- 00b45e54 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b45e54 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b45e54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b45e54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45e54 bytes f44f01a9
- 00b45e58 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b45e58 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b45e58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b45e58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45e58 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e35e0b62a1bce8a1f3a1590ffb19e057"></a>

### [`00b45eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45eec.md) → [`00b49828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49828.md) _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45f0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b49848"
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
      "unmatched:00b45f0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49874"
      ]
    ]
  ],
  "added": [
    [
      "00b49848",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49874"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45eec.md#insn-00b45f0c) · [`00b45f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45eec.md#insn-00b45f04)
- 新版 [`00b49848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49828.md#insn-00b49848) · [`00b49840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49828.md#insn-00b49840)

~~~diff
- 00b45f0c ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00b45f0c bytes 60010054
+ 00b49848 ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
+ 00b49848 bytes 60010054
- 00b45f04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b45f04 ["INT_ADD", "register:40f0:8", ["const:b45f04:8", "const:4:8"]]
- 00b45f04 ["CALLIND", null, ["register:0:8"]]
+ 00b49840 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b49840 ["INT_ADD", "register:40f0:8", ["const:b49840:8", "const:4:8"]]
+ 00b49840 ["CALLIND", null, ["register:0:8"]]
- 00b45f04 bytes 00013fd6
+ 00b49840 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1db7a3e64d168e33b21d9ebba61182d"></a>

### [`00b462c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b462c4.md) → [`00b49c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49c00.md) _ZN8firebase4util12class_loader11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b462d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b49c14"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b462e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b462d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b462e8"
      ]
    ],
    [
      "unmatched:00b462e0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b462e4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b49c14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49c24"
      ]
    ],
    [
      "00b49c1c",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b49c20",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b462d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b462c4.md#insn-00b462d8) · [`00b462e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b462c4.md#insn-00b462e4) · [`00b462fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b462c4.md#insn-00b462fc)

~~~diff
- 00b462d8 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b462d8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b462d8 bytes 8b000054
- 00b462e4 ["INT_ADD", "register:40f0:8", ["const:b462e4:8", "const:4:8"]]
- 00b462e4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b462e4 bytes 13580494
- 00b462fc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b462fc ["RETURN", null, ["register:0:8"]]
- 00b462fc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0f00876ee6a431060f78b65965334ae"></a>

### [`00b465dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b465dc.md) → [`00b49f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49f18.md) _ZN8firebase4util12class_loader10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b465fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b49f38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46614"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b49f2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46600"
      ]
    ],
    [
      "unmatched:00b465f8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b465fc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b49f2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49f3c"
      ]
    ],
    [
      "00b49f34",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b49f38",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b465fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b465dc.md#insn-00b465fc) · [`00b46614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b465dc.md#insn-00b46614)
- 新版 [`00b49f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49f18.md#insn-00b49f38)

~~~diff
- 00b465fc ["INT_ADD", "register:40f0:8", ["const:b465fc:8", "const:4:8"]]
- 00b465fc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b465fc bytes 4d570494
- 00b46614 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b46614 ["RETURN", null, ["register:0:8"]]
- 00b46614 bytes c0035fd6
+ 00b49f38 ["INT_ADD", "register:40f0:8", ["const:b49f38:8", "const:4:8"]]
+ 00b49f38 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b49f38 bytes 46570494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1467e46a323aa34bb8c9c10fb96c6e51"></a>

### [`00b46698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md) → [`00b49fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b49/00b49fd4.md) _ZN8firebase4util17jniresultcallback10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 23.53% / 新版 23.53%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b466c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a004"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b466ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b466a8",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b466ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b466cc"
      ]
    ],
    [
      "unmatched:00b466b8",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49fe4",
      "READ",
      [
        "storage",
        "01155800",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49fe8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a008"
      ]
    ],
    [
      "00b49ff4",
      "PARAM",
      [
        "storage",
        "002b11a4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b466ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466ac) · [`00b466c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466c0) · [`00b466c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466c8)

~~~diff
- 00b466ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b466ac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b466ac bytes 080100b5
- 00b466c0 ["INT_ADD", "register:40f0:8", ["const:b466c0:8", "const:4:8"]]
- 00b466c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b466c0 bytes e0560494
- 00b466c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
- 00b466c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b466c8 bytes 60ca04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-327a98e352656882bc0b40fe4ff49d08"></a>

### [`00b46720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46720.md) → [`00b4a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a05c.md) _ZN8firebase4util17jniresultcallback8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46728"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b4a064"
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
      "unmatched:00b46724",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a060",
      "READ",
      [
        "storage",
        "01155800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46720.md#insn-00b46728) · [`00b46720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46720.md#insn-00b46720)
- 新版 [`00b4a064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a05c.md#insn-00b4a064)

~~~diff
- 00b46728 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b46728 ["RETURN", null, ["register:0:8"]]
- 00b46728 bytes c0035fd6
+ 00b4a064 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b4a064 ["RETURN", null, ["register:0:8"]]
+ 00b4a064 bytes c0035fd6
- 00b46720 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b46720 bytes 082f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71dd22f09581e5c7349fd2ab031bceef"></a>

### [`00b4672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md) → [`00b4a068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a068.md) _ZN8firebase4util17jniresultcallback15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b467b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a0f0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4676c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a07c",
      "READ",
      [
        "storage",
        "01126998",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a088",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b467b8"
      ]
    ],
    [
      "unmatched:00b46760",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a07c",
      "READ",
      [
        "storage",
        "01155808",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a088",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a0f4"
      ]
    ],
    [
      "00b4a09c",
      "READ",
      [
        "storage",
        "01155800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md#insn-00b4676c) · [`00b467b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md#insn-00b467b4) · [`00b467c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md#insn-00b467c4)

~~~diff
- 00b4676c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4676c ["INT_ADD", "register:40f0:8", ["const:b4676c:8", "const:4:8"]]
- 00b4676c ["CALLIND", null, ["register:0:8"]]
- 00b4676c bytes 00013fd6
- 00b467b4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b467b4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:998:8"]]
- 00b467b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b467b4 bytes a0622639
- 00b467c4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b467c4 ["RETURN", null, ["register:0:8"]]
- 00b467c4 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bbf305f6b59179f4711c2f2cd773bdc"></a>

### [`00b468d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b468d8.md) → [`00b4a214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a214.md) _ZN8firebase4util17jniresultcallback11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b468f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4a234"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46910"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a228",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b468fc"
      ]
    ],
    [
      "unmatched:00b468f4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b468f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4a228",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a238"
      ]
    ],
    [
      "00b4a230",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4a234",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b468f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b468d8.md#insn-00b468f8) · [`00b46910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b468d8.md#insn-00b46910)
- 新版 [`00b4a234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a214.md#insn-00b4a234)

~~~diff
- 00b468f8 ["INT_ADD", "register:40f0:8", ["const:b468f8:8", "const:4:8"]]
- 00b468f8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b468f8 bytes 8e560494
- 00b46910 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b46910 ["RETURN", null, ["register:0:8"]]
- 00b46910 bytes c0035fd6
+ 00b4a234 ["INT_ADD", "register:40f0:8", ["const:b4a234:8", "const:4:8"]]
+ 00b4a234 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4a234 bytes 87560494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e15267f35c9377954ec589f1ed62c68"></a>

### [`00b46984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46984.md) → [`00b4a2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a2c0.md) _ZN8firebase4util17jniresultcallback10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b469a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4a2e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b469bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a2d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b469a8"
      ]
    ],
    [
      "unmatched:00b469a0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b469a4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4a2d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a2e4"
      ]
    ],
    [
      "00b4a2dc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4a2e0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b469a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46984.md#insn-00b469a4) · [`00b469bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46984.md#insn-00b469bc)
- 新版 [`00b4a2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a2c0.md#insn-00b4a2e0)

~~~diff
- 00b469a4 ["INT_ADD", "register:40f0:8", ["const:b469a4:8", "const:4:8"]]
- 00b469a4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b469a4 bytes 63560494
- 00b469bc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b469bc ["RETURN", null, ["register:0:8"]]
- 00b469bc bytes c0035fd6
+ 00b4a2e0 ["INT_ADD", "register:40f0:8", ["const:b4a2e0:8", "const:4:8"]]
+ 00b4a2e0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4a2e0 bytes 5c560494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edf4fe540f644821e62759924edfe212"></a>

### [`00b46a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md) → [`00b4a33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a33c.md) _ZN8firebase4util26cppthreaddispatchercontext19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 31.25% / 新版 31.25%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a368"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a14"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a34c",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46a14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46a30"
      ]
    ],
    [
      "unmatched:00b46a1c",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a34c",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a350",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a36c"
      ]
    ],
    [
      "00b4a358",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md#insn-00b46a14) · [`00b46a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md#insn-00b46a24) · [`00b46a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md#insn-00b46a2c)

~~~diff
- 00b46a14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46a14 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46a14 bytes e80000b5
- 00b46a24 ["INT_ADD", "register:40f0:8", ["const:b46a24:8", "const:4:8"]]
- 00b46a24 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46a24 bytes 07560494
- 00b46a2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00b46a2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46a2c bytes 60de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1b0b1efe33e2fd9b79ae4af1eb6035a"></a>

### [`00b46a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md) → [`00b4a37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a37c.md) _ZN8firebase4util26cppthreaddispatchercontext10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 23.53% / 新版 23.53%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a3ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a54"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46a50",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46a54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46a74"
      ]
    ],
    [
      "unmatched:00b46a60",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a38c",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a390",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a3b0"
      ]
    ],
    [
      "00b4a39c",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md#insn-00b46a54) · [`00b46a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md#insn-00b46a68) · [`00b46a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md#insn-00b46a70)

~~~diff
- 00b46a54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46a54 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46a54 bytes 080100b5
- 00b46a68 ["INT_ADD", "register:40f0:8", ["const:b46a68:8", "const:4:8"]]
- 00b46a68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b46a68 bytes f6550494
- 00b46a70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00b46a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46a70 bytes 60de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1cf0a1d9e21e86c8f9aace2e1592a2a"></a>

### [`00b46ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ac8.md) → [`00b4a404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a404.md) _ZN8firebase4util26cppthreaddispatchercontext8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46ad0"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b4a40c"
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
      "unmatched:00b46acc",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a408",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ac8.md#insn-00b46ad0) · [`00b46ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ac8.md#insn-00b46ac8)
- 新版 [`00b4a40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a404.md#insn-00b4a40c)

~~~diff
- 00b46ad0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b46ad0 ["RETURN", null, ["register:0:8"]]
- 00b46ad0 bytes c0035fd6
+ 00b4a40c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b4a40c ["RETURN", null, ["register:0:8"]]
+ 00b4a40c bytes c0035fd6
- 00b46ac8 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b46ac8 bytes 082f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05856c2129cb68c27e0879379c15fbcc"></a>

### [`00b46c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c10.md) → [`00b4a54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a54c.md) _ZN8firebase4util26cppthreaddispatchercontext14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 5.26% / 新版 9.09%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46c50"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a58c"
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
      "unmatched:00b46c24",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46c34",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46c50",
      "WRITE",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a560",
      "READ",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a570",
      "PARAM",
      [
        "storage",
        "002bf323",
        null,
        "string"
      ]
    ],
    [
      "00b4a58c",
      "WRITE",
      [
        "storage",
        "01155828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c10.md#insn-00b46c50) · [`00b46c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c10.md#insn-00b46c1c)
- 新版 [`00b4a58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a54c.md#insn-00b4a58c) · [`00b4a558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a54c.md#insn-00b4a558)

~~~diff
- 00b46c50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
- 00b46c50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46c50 bytes 80de04f9
+ 00b4a58c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:828:8"]]
+ 00b4a58c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a58c bytes 801604f9
- 00b46c1c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4a558 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b46c1c bytes 142f0090
+ 00b4a558 bytes 543000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31cda64e407d823dbcd876d881799196"></a>

### [`00b46c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c80.md) → [`00b4a5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a5bc.md) _ZN8firebase4util26cppthreaddispatchercontext11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 26.67% / 新版 26.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46c80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46c84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46c84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46c80",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46c84",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a5d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b46ca4"
      ]
    ]
  ],
  "added": [
    [
      "00b4a5bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a5c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a5d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a5e0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c80.md#insn-00b46c80) · [`00b46c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c80.md#insn-00b46c84) · [`00b46ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c80.md#insn-00b46ca0)

~~~diff
- 00b46c80 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46c80 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46c80 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46c80 bytes f30f1ef8
- 00b46c84 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46c84 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46c84 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46c84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46c84 bytes fd7b01a9
- 00b46ca0 ["INT_ADD", "register:40f0:8", ["const:b46ca0:8", "const:4:8"]]
- 00b46ca0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b46ca0 bytes a4550494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f492b3d46a432274370093a9bc9d502"></a>

### [`00b46d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d2c.md) → [`00b4a668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a668.md) _ZN8firebase4util26cppthreaddispatchercontext10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 12.50% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46d2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46d30",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46d48",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a668",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4a66c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4a684",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d2c.md#insn-00b46d2c) · [`00b46d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d2c.md#insn-00b46d30) · [`00b46d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46d2c.md#insn-00b46d4c)

~~~diff
- 00b46d2c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46d2c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46d2c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46d2c bytes f30f1ef8
- 00b46d30 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46d30 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46d30 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46d30 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46d30 bytes fd7b01a9
- 00b46d4c ["INT_ADD", "register:40f0:8", ["const:b46d4c:8", "const:4:8"]]
- 00b46d4c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b46d4c bytes 79550494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01c4053c6ba52a0014ac5f589c876721"></a>

### [`00b46e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e70.md) → [`00b4a7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a7ac.md) _ZN8firebase4util19cppthreaddispatcher8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e78"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b4a7b4"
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
      "unmatched:00b46e74",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a7b0",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e70.md#insn-00b46e78) · [`00b46e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e70.md#insn-00b46e70)
- 新版 [`00b4a7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a7ac.md#insn-00b4a7b4)

~~~diff
- 00b46e78 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b46e78 ["RETURN", null, ["register:0:8"]]
- 00b46e78 bytes c0035fd6
+ 00b4a7b4 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b4a7b4 ["RETURN", null, ["register:0:8"]]
+ 00b4a7b4 bytes c0035fd6
- 00b46e70 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b46e70 bytes 082f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30b9c88b76aebb1b8476ff5502a60f7e"></a>

### [`00b46f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46f18.md) → [`00b4a854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a854.md) _ZN8firebase4util19cppthreaddispatcher12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 7.14% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46f54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46fa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a890"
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
      "00b4a868",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46f30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a8e4"
      ]
    ],
    [
      "00b4a874",
      "READ",
      [
        "storage",
        "011269f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a868",
      "READ",
      [
        "storage",
        "01155860",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a86c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a8e4"
      ]
    ],
    [
      "00b4a874",
      "READ",
      [
        "storage",
        "01155868",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46f18.md#insn-00b46f30) · [`00b46f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46f18.md#insn-00b46f50) · [`00b46f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46f18.md#insn-00b46f54)

~~~diff
- 00b46f30 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46f30 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00b46f30 bytes c10300b4
- 00b46f50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46f50 ["INT_ADD", "register:40f0:8", ["const:b46f50:8", "const:4:8"]]
- 00b46f50 ["CALLIND", null, ["register:0:8"]]
- 00b46f50 bytes 00013fd6
- 00b46f54 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b46f54 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b46f54 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9f8:8"]]
- 00b46f54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b46f54 bytes bfe22739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-808c4f4dd49977bab290f9188b030593"></a>

### [`00b47028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47028.md) → [`00b4a964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a964.md) _ZN8firebase4util19cppthreaddispatcher11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47048"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4a984"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47060"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a978",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4704c"
      ]
    ],
    [
      "unmatched:00b47044",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b47048",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4a978",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a988"
      ]
    ],
    [
      "00b4a980",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4a984",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47028.md#insn-00b47048) · [`00b47060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47028.md#insn-00b47060)
- 新版 [`00b4a984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4a964.md#insn-00b4a984)

~~~diff
- 00b47048 ["INT_ADD", "register:40f0:8", ["const:b47048:8", "const:4:8"]]
- 00b47048 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47048 bytes ba540494
- 00b47060 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47060 ["RETURN", null, ["register:0:8"]]
- 00b47060 bytes c0035fd6
+ 00b4a984 ["INT_ADD", "register:40f0:8", ["const:b4a984:8", "const:4:8"]]
+ 00b4a984 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4a984 bytes b3540494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5f7d6f85518f6e946110bd36a061fc5"></a>

### [`00b470d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b470d4.md) → [`00b4aa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4aa10.md) _ZN8firebase4util19cppthreaddispatcher10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 26.67% / 新版 26.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b470d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b470d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b470d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b470d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b470d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4aa24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b470f8"
      ]
    ]
  ],
  "added": [
    [
      "00b4aa10",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4aa14",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4aa24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4aa34"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b470d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b470d4.md#insn-00b470d4) · [`00b470d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b470d4.md#insn-00b470d8) · [`00b470f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b470d4.md#insn-00b470f4)

~~~diff
- 00b470d4 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b470d4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b470d4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b470d4 bytes f30f1ef8
- 00b470d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b470d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b470d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b470d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b470d8 bytes fd7b01a9
- 00b470f4 ["INT_ADD", "register:40f0:8", ["const:b470f4:8", "const:4:8"]]
- 00b470f4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b470f4 bytes 8f540494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfc01762b9a24c7027da601ef5f75fb5"></a>

### [`00b47224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47224.md) → [`00b4ab60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ab60.md) _ZN8firebase4util3log15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 43.59% / 新版 43.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b472ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4abe8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47280"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4ab74",
      "READ",
      [
        "storage",
        "01126a20",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47258",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47280",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b472a4"
      ]
    ]
  ],
  "added": [
    [
      "00b4ab74",
      "READ",
      [
        "storage",
        "01155890",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ab94",
      "READ",
      [
        "storage",
        "01155888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4abbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4abe0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47224.md#insn-00b47264) · [`00b47278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47224.md#insn-00b47278) · [`00b47280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47224.md#insn-00b47280)

~~~diff
- 00b47264 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47264 ["INT_ADD", "register:40f0:8", ["const:b47264:8", "const:4:8"]]
- 00b47264 ["CALLIND", null, ["register:0:8"]]
- 00b47264 bytes 00013fd6
- 00b47278 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47278 ["INT_ADD", "register:40f0:8", ["const:b47278:8", "const:4:8"]]
- 00b47278 ["CALLIND", null, ["register:0:8"]]
- 00b47278 bytes 00013fd6
- 00b47280 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00b47280 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f58d034ca1b32c7c2e71cec8895f175"></a>

### [`00b473d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b473d0.md) → [`00b4ad0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4ad0c.md) _ZN8firebase4util3log11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b473d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b473d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b473d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b473d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b473d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b473e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b473f4"
      ]
    ]
  ],
  "added": [
    [
      "00b4ad0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4ad10",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4ad20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ad30"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b473d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b473d0.md#insn-00b473d0) · [`00b473d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b473d0.md#insn-00b473d4) · [`00b473e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b473d0.md#insn-00b473e4)

~~~diff
- 00b473d0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b473d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b473d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b473d0 bytes f30f1ef8
- 00b473d4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b473d4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b473d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b473d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b473d4 bytes fd7b01a9
- 00b473e4 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b473e4 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b473e4 bytes 8b000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d4ad7cf4fe1758b0dbd4a2217c8f28d"></a>

### [`00b474b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474b8.md) → [`00b4adf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4a/00b4adf4.md) _ZN8firebase4util10uribuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 25.00% / 新版 25.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b474b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b474bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b474c8",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4adf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4adf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4ae04",
      "READ",
      [
        "storage",
        "011558a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b474b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474b8.md#insn-00b474b8) · [`00b474bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474b8.md#insn-00b474bc) · [`00b474cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474b8.md#insn-00b474cc)

~~~diff
- 00b474b8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b474b8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b474b8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b474b8 bytes f30f1ef8
- 00b474bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b474bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b474bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b474bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b474bc bytes fd7b01a9
- 00b474cc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b474cc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b474cc bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bc125e26a4b37ba7c246109d43f875f"></a>

### [`00b47bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md) → [`00b4b508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b508.md) _ZN8firebase4util3url10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47bec"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4b528"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47c04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4b51c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47bf0"
      ]
    ],
    [
      "unmatched:00b47be8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b47bec",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4b51c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b52c"
      ]
    ],
    [
      "00b4b524",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4b528",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md#insn-00b47bec) · [`00b47c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md#insn-00b47c04)
- 新版 [`00b4b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b508.md#insn-00b4b528)

~~~diff
- 00b47bec ["INT_ADD", "register:40f0:8", ["const:b47bec:8", "const:4:8"]]
- 00b47bec ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47bec bytes d1510494
- 00b47c04 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47c04 ["RETURN", null, ["register:0:8"]]
- 00b47c04 bytes c0035fd6
+ 00b4b528 ["INT_ADD", "register:40f0:8", ["const:b4b528:8", "const:4:8"]]
+ 00b4b528 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4b528 bytes ca510494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98e12458163a8e89e60a8a7a697db8f4"></a>

### [`00b47ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ec8.md) → [`00b4b804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4b/00b4b804.md) _ZN8firebase4util18file_output_stream11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47edc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4b818"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47ee8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47edc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47eec"
      ]
    ],
    [
      "unmatched:00b47ee4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b47ee8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4b818",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b828"
      ]
    ],
    [
      "00b4b820",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4b824",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ec8.md#insn-00b47edc) · [`00b47ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ec8.md#insn-00b47ee8) · [`00b47f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ec8.md#insn-00b47f00)

~~~diff
- 00b47edc ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b47edc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b47edc bytes 8b000054
- 00b47ee8 ["INT_ADD", "register:40f0:8", ["const:b47ee8:8", "const:4:8"]]
- 00b47ee8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b47ee8 bytes 12510494
- 00b47f00 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47f00 ["RETURN", null, ["register:0:8"]]
- 00b47f00 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c498a1f57fb52ecf550fb2c3fb61c4ae"></a>

### [`00b49238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md) → [`00b4cb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cb74.md) _ZN8firebase4util13boolean_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49264"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4cba0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4924c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49248",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4924c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4cba4"
      ]
    ],
    [
      "unmatched:00b49254",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4cb84",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cb88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4cba4"
      ]
    ],
    [
      "00b4cb90",
      "PARAM",
      [
        "storage",
        "002a90cc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4924c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b4924c) · [`00b4925c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b4925c) · [`00b49264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b49264)

~~~diff
- 00b4924c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4924c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4924c bytes e80000b5
- 00b4925c ["INT_ADD", "register:40f0:8", ["const:b4925c:8", "const:4:8"]]
- 00b4925c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4925c bytes f94b0494
- 00b49264 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
- 00b49264 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49264 bytes 60e205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71ecb91a07f4f1e94ea0a97247d4c4be"></a>

### [`00b494b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md) → [`00b4cdf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cdf4.md) _ZN8firebase4util13boolean_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5f0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5ff10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff10.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b494cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4ce08"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b494d8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b494cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b494dc"
      ]
    ],
    [
      "unmatched:00b494d4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b494d8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4ce08",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ce18"
      ]
    ],
    [
      "00b4ce10",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4ce14",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b494cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494cc) · [`00b494d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494d8) · [`00b494f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494f0)

~~~diff
- 00b494cc ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b494cc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b494cc bytes 8b000054
- 00b494d8 ["INT_ADD", "register:40f0:8", ["const:b494d8:8", "const:4:8"]]
- 00b494d8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b494d8 bytes 964b0494
- 00b494f0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b494f0 ["RETURN", null, ["register:0:8"]]
- 00b494f0 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4ac2481473116cd9cf3c828ab141be0"></a>

### [`00b496a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496a8.md) → [`00b4cfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cfe4.md) _ZN8firebase4util6bundle8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2d0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5fbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbf0.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b496b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b4cfec"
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
      "unmatched:00b496ac",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cfe8",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b496b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496a8.md#insn-00b496b0) · [`00b496a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496a8.md#insn-00b496a8)
- 新版 [`00b4cfec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cfe4.md#insn-00b4cfec)

~~~diff
- 00b496b0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b496b0 ["RETURN", null, ["register:0:8"]]
- 00b496b0 bytes c0035fd6
+ 00b4cfec ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b4cfec ["RETURN", null, ["register:0:8"]]
+ 00b4cfec bytes c0035fd6
- 00b496a8 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b496a8 bytes e82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41f9e224937f642973855390be6d318f"></a>

### [`00b496b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496b4.md) → [`00b4cff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cff0.md) _ZN8firebase4util6bundle15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 11.11% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b496b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b496b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b496b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b496b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b496b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b496bc",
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
      "00b4cff0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4cff4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4cff8",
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

- 旧版 [`00b496b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496b4.md#insn-00b496b4) · [`00b496b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496b4.md#insn-00b496b8) · [`00b496bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b496b4.md#insn-00b496bc)

~~~diff
- 00b496b4 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b496b4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b496b4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b496b4 bytes f50f1df8
- 00b496b8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b496b8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b496b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b496b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b496b8 bytes f44f01a9
- 00b496bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b496bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b496bc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b496bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b496bc bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-995750fc0a2def6de1a0d2e74657912c"></a>

### [`00b49860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49860.md) → [`00b4d19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d19c.md) _ZN8firebase4util6bundle11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2c0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbe0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49880"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4d1bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49898"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4d1b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49884"
      ]
    ],
    [
      "unmatched:00b4987c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49880",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4d1b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d1c0"
      ]
    ],
    [
      "00b4d1b8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4d1bc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49860.md#insn-00b49880) · [`00b49898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49860.md#insn-00b49898)
- 新版 [`00b4d1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d19c.md#insn-00b4d1bc)

~~~diff
- 00b49880 ["INT_ADD", "register:40f0:8", ["const:b49880:8", "const:4:8"]]
- 00b49880 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49880 bytes ac4a0494
- 00b49898 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49898 ["RETURN", null, ["register:0:8"]]
- 00b49898 bytes c0035fd6
+ 00b4d1bc ["INT_ADD", "register:40f0:8", ["const:b4d1bc:8", "const:4:8"]]
+ 00b4d1bc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d1bc bytes a54a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73ccef71bfff294c81dbc1657430b80f"></a>

### [`00b499c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b499c8.md) → [`00b4d304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d304.md) _ZN8firebase4util10byte_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 23.53% / 新版 23.53%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b499c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b499cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b499cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b499c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b499cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b499d8",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d304",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4d308",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4d314",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b499c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b499c8.md#insn-00b499c8) · [`00b499cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b499c8.md#insn-00b499cc) · [`00b499dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b499c8.md#insn-00b499dc)

~~~diff
- 00b499c8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b499c8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b499c8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b499c8 bytes f30f1ef8
- 00b499cc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b499cc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b499cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b499cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b499cc bytes fd7b01a9
- 00b499dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b499dc ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00b499dc bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c229e3c8e8ef23e17a7403956d80c87"></a>

### [`00b49d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md) → [`00b4d6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d6ac.md) _ZN8firebase4util15character_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49da0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d6dc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49d84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4d6bc",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49d84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d6e0"
      ]
    ],
    [
      "unmatched:00b49d90",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d6bc",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d6c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d6e0"
      ]
    ],
    [
      "00b4d6cc",
      "PARAM",
      [
        "storage",
        "002bcaf3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md#insn-00b49d84) · [`00b49d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md#insn-00b49d98) · [`00b49da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md#insn-00b49da0)

~~~diff
- 00b49d84 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49d84 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b49d84 bytes 080100b5
- 00b49d98 ["INT_ADD", "register:40f0:8", ["const:b49d98:8", "const:4:8"]]
- 00b49d98 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49d98 bytes 2a490494
- 00b49da0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c70:8"]]
- 00b49da0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49da0 bytes 603a06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d10c1a75e4b98b66cfc4b89017613b60"></a>

### [`00b49fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md) → [`00b4d8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d8ec.md) _ZN8firebase4util15character_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49fd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4d90c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49fe8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4d900",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49fd4"
      ]
    ],
    [
      "unmatched:00b49fcc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49fd0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4d900",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d910"
      ]
    ],
    [
      "00b4d908",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4d90c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md#insn-00b49fd0) · [`00b49fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md#insn-00b49fe8)
- 新版 [`00b4d90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d8ec.md#insn-00b4d90c)

~~~diff
- 00b49fd0 ["INT_ADD", "register:40f0:8", ["const:b49fd0:8", "const:4:8"]]
- 00b49fd0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49fd0 bytes d8480494
- 00b49fe8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49fe8 ["RETURN", null, ["register:0:8"]]
- 00b49fe8 bytes c0035fd6
+ 00b4d90c ["INT_ADD", "register:40f0:8", ["const:b4d90c:8", "const:4:8"]]
+ 00b4d90c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d90c bytes d1480494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c824520636dbe6f6d421b742bddcaf50"></a>

### [`00b4a358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a358.md) → [`00b4dc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc94.md) _ZN8firebase4util11class_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a378"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4dcb4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a390"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4dca8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4a37c"
      ]
    ],
    [
      "unmatched:00b4a374",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4a378",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4dca8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4dcb8"
      ]
    ],
    [
      "00b4dcb0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4dcb4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a358.md#insn-00b4a378) · [`00b4a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a358.md#insn-00b4a390)
- 新版 [`00b4dcb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc94.md#insn-00b4dcb4)

~~~diff
- 00b4a378 ["INT_ADD", "register:40f0:8", ["const:b4a378:8", "const:4:8"]]
- 00b4a378 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4a378 bytes ee470494
- 00b4a390 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4a390 ["RETURN", null, ["register:0:8"]]
- 00b4a390 bytes c0035fd6
+ 00b4dcb4 ["INT_ADD", "register:40f0:8", ["const:b4dcb4:8", "const:4:8"]]
+ 00b4dcb4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4dcb4 bytes e7470494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efbd4dffc1c5ed81a31caad507483a98"></a>

### [`00b4a868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a868.md) → [`00b4e1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e1a4.md) _ZN8firebase4util7context10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a898"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e1d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a87c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a878",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a87c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e1d8"
      ]
    ],
    [
      "unmatched:00b4a888",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4e1b4",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e1b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e1d8"
      ]
    ],
    [
      "00b4e1c4",
      "PARAM",
      [
        "storage",
        "002aedd6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a868.md#insn-00b4a87c) · [`00b4a890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a868.md#insn-00b4a890) · [`00b4a898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a868.md#insn-00b4a898)

~~~diff
- 00b4a87c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a87c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a87c bytes 080100b5
- 00b4a890 ["INT_ADD", "register:40f0:8", ["const:b4a890:8", "const:4:8"]]
- 00b4a890 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a890 bytes 6c460494
- 00b4a898 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00b4a898 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a898 bytes 607606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68d05d4a1c8ef7096cf0a1fcd78ede32"></a>

### [`00b4ab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab54.md) → [`00b4e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e490.md) _ZN8firebase4util7context10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 26.67% / 新版 26.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4ab54",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ab58",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4e4a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4ab78"
      ]
    ]
  ],
  "added": [
    [
      "00b4e490",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4e494",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4e4a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e4b4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab54.md#insn-00b4ab54) · [`00b4ab58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab54.md#insn-00b4ab58) · [`00b4ab74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab54.md#insn-00b4ab74)

~~~diff
- 00b4ab54 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4ab54 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4ab54 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4ab54 bytes f30f1ef8
- 00b4ab58 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4ab58 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4ab58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4ab58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4ab58 bytes fd7b01a9
- 00b4ab74 ["INT_ADD", "register:40f0:8", ["const:b4ab74:8", "const:4:8"]]
- 00b4ab74 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ab74 bytes ef450494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-940c2cccc014f11af52bd6c74313075a"></a>

### [`00b4ae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae50.md) → [`00b4e78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e78c.md) _ZN8firebase4util6cursor11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ae70"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b4e7ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ae88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4e7a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4ae74"
      ]
    ],
    [
      "unmatched:00b4ae6c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4ae70",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4e7a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e7b0"
      ]
    ],
    [
      "00b4e7a8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4e7ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ae70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae50.md#insn-00b4ae70) · [`00b4ae88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae50.md#insn-00b4ae88)
- 新版 [`00b4e7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e78c.md#insn-00b4e7ac)

~~~diff
- 00b4ae70 ["INT_ADD", "register:40f0:8", ["const:b4ae70:8", "const:4:8"]]
- 00b4ae70 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ae70 bytes 30450494
- 00b4ae88 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4ae88 ["RETURN", null, ["register:0:8"]]
- 00b4ae88 bytes c0035fd6
+ 00b4e7ac ["INT_ADD", "register:40f0:8", ["const:b4e7ac:8", "const:4:8"]]
+ 00b4e7ac ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4e7ac bytes 29450494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-893d3c936df05205d1f091d1bdbb8c2e"></a>

### [`00b4c144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c144.md) → [`00b4fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fa80.md) _ZN8firebase4util11float_class10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 33.33% / 新版 33.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c158"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4fa94"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c164"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4c158",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4c168"
      ]
    ],
    [
      "unmatched:00b4c160",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4c164",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b4fa94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4faa4"
      ]
    ],
    [
      "00b4fa9c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4faa0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c144.md#insn-00b4c158) · [`00b4c164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c144.md#insn-00b4c164) · [`00b4c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c144.md#insn-00b4c17c)

~~~diff
- 00b4c158 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 00b4c158 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4c158 bytes 8b000054
- 00b4c164 ["INT_ADD", "register:40f0:8", ["const:b4c164:8", "const:4:8"]]
- 00b4c164 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c164 bytes 73400494
- 00b4c17c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4c17c ["RETURN", null, ["register:0:8"]]
- 00b4c17c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bf4145156ba4673c2949ccd8a78d2aa"></a>

### [`00b4c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c180.md) → [`00b4fabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fabc.md) _ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.25% / 新版 56.25%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c1ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4fae8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c194"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4facc",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4c194",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4faec"
      ]
    ],
    [
      "unmatched:00b4c1a0",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4facc",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fad0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4faec"
      ]
    ],
    [
      "00b4fadc",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c180.md#insn-00b4c194) · [`00b4c1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c180.md#insn-00b4c1a4) · [`00b4c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c180.md#insn-00b4c1ac)

~~~diff
- 00b4c194 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4c194 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4c194 bytes e80000b5
- 00b4c1a4 ["INT_ADD", "register:40f0:8", ["const:b4c1a4:8", "const:4:8"]]
- 00b4c1a4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c1a4 bytes 27400494
- 00b4c1ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
- 00b4c1ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c1ac bytes 602a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f39873946e86ef4e9f6a5d237f73b80"></a>

### [`00b4d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4d0.md) → [`00b50e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50e0c.md) _ZN8firebase4util4list8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d4d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b50e14"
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
      "unmatched:00b4d4d4",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50e10",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4d0.md#insn-00b4d4d8) · [`00b4d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4d0.md#insn-00b4d4d0)
- 新版 [`00b50e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50e0c.md#insn-00b50e14)

~~~diff
- 00b4d4d8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4d4d8 ["RETURN", null, ["register:0:8"]]
- 00b4d4d8 bytes c0035fd6
+ 00b50e14 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b50e14 ["RETURN", null, ["register:0:8"]]
+ 00b50e14 bytes c0035fd6
- 00b4d4d0 ["COPY", "register:4040:8", ["const:1126000:8"]]
- 00b4d4d0 bytes c82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d21441e7f289297b0c8f57c882612937"></a>

### [`00b4d688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md) → [`00b50fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50fc4.md) _ZN8firebase4util4list11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c850.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60170.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d6a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b50fe4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d6c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b50fd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4d6ac"
      ]
    ],
    [
      "unmatched:00b4d6a4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4d6a8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b50fd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b50fe8"
      ]
    ],
    [
      "00b50fe0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b50fe4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md#insn-00b4d6a8) · [`00b4d6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md#insn-00b4d6c0)
- 新版 [`00b50fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50fc4.md#insn-00b50fe4)

~~~diff
- 00b4d6a8 ["INT_ADD", "register:40f0:8", ["const:b4d6a8:8", "const:4:8"]]
- 00b4d6a8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4d6a8 bytes 223b0494
- 00b4d6c0 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4d6c0 ["RETURN", null, ["register:0:8"]]
- 00b4d6c0 bytes c0035fd6
+ 00b50fe4 ["INT_ADD", "register:40f0:8", ["const:b50fe4:8", "const:4:8"]]
+ 00b50fe4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50fe4 bytes 1b3b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3960c349d002363f6ab0731566ab63c5"></a>

### [`00b4d770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md) → [`00b510ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b510ac.md) _ZN8firebase4util10long_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d79c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b510d8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d794"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b510bc",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d790",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4d794",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b510bc",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b510cc",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ],
    [
      "00b510d0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md#insn-00b4d794) · [`00b4d79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md#insn-00b4d79c)
- 新版 [`00b510d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b510ac.md#insn-00b510d0)

~~~diff
- 00b4d794 ["INT_ADD", "register:40f0:8", ["const:b4d794:8", "const:4:8"]]
- 00b4d794 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d794 bytes ab3a0494
- 00b4d79c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
- 00b4d79c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d79c bytes 60aa07f9
+ 00b510d0 ["INT_ADD", "register:40f0:8", ["const:b510d0:8", "const:4:8"]]
+ 00b510d0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b510d0 bytes a43a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31d8093e8970488e6a261bf2d20d47c3"></a>

### [`00b4da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md) → [`00b5136c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5136c.md) _ZN8firebase4util10long_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5a0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fec0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4da50"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b5138c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4da68"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b51380",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4da54"
      ]
    ],
    [
      "unmatched:00b4da4c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4da50",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b51380",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51390"
      ]
    ],
    [
      "00b51388",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b5138c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4da50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md#insn-00b4da50) · [`00b4da68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md#insn-00b4da68)
- 新版 [`00b5138c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5136c.md#insn-00b5138c)

~~~diff
- 00b4da50 ["INT_ADD", "register:40f0:8", ["const:b4da50:8", "const:4:8"]]
- 00b4da50 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4da50 bytes 383a0494
- 00b4da68 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4da68 ["RETURN", null, ["register:0:8"]]
- 00b4da68 bytes c0035fd6
+ 00b5138c ["INT_ADD", "register:40f0:8", ["const:b5138c:8", "const:4:8"]]
+ 00b5138c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b5138c bytes 313a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da5e4253dc20e5230f52ed845c279eb5"></a>

### [`00b4ee68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee68.md) → [`00b527a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b527a4.md) _ZN8firebase4util9throwable8GetClassEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ee70"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b527ac"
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
      "unmatched:00b4ee6c",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b527a8",
      "READ",
      [
        "storage",
        "01155ea0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee68.md#insn-00b4ee70) · [`00b4ee68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee68.md#insn-00b4ee68)
- 新版 [`00b527ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b527a4.md#insn-00b527ac)

~~~diff
- 00b4ee70 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4ee70 ["RETURN", null, ["register:0:8"]]
- 00b4ee70 bytes c0035fd6
+ 00b527ac ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b527ac ["RETURN", null, ["register:0:8"]]
+ 00b527ac bytes c0035fd6
- 00b4ee68 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4ee68 bytes c82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7dea665c811ed920e7212543b71a2618"></a>

### [`00b4f020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md) → [`00b5295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5295c.md) _ZN8firebase4util9throwable11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f040"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b5297c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f058"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b52970",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4f044"
      ]
    ],
    [
      "unmatched:00b4f03c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4f040",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b52970",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52980"
      ]
    ],
    [
      "00b52978",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b5297c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md#insn-00b4f040) · [`00b4f058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md#insn-00b4f058)
- 新版 [`00b5297c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b5295c.md#insn-00b5297c)

~~~diff
- 00b4f040 ["INT_ADD", "register:40f0:8", ["const:b4f040:8", "const:4:8"]]
- 00b4f040 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f040 bytes bc340494
- 00b4f058 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4f058 ["RETURN", null, ["register:0:8"]]
- 00b4f058 bytes c0035fd6
+ 00b5297c ["INT_ADD", "register:40f0:8", ["const:b5297c:8", "const:4:8"]]
+ 00b5297c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b5297c bytes b5340494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6f1e5108f8ec2a1e39bc8ede0fa1cfc"></a>

### [`00b4f148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md) → [`00b52a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52a84.md) _ZN8firebase4util3uri19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f174"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52ab0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f15c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f158",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f15c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52ab4"
      ]
    ],
    [
      "unmatched:00b4f164",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b52a94",
      "READ",
      [
        "storage",
        "01155ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52a98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52ab4"
      ]
    ],
    [
      "00b52aa0",
      "PARAM",
      [
        "storage",
        "002a7e24",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f15c) · [`00b4f16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f16c) · [`00b4f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f174)

~~~diff
- 00b4f15c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4f15c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4f15c bytes e80000b5
- 00b4f16c ["INT_ADD", "register:40f0:8", ["const:b4f16c:8", "const:4:8"]]
- 00b4f16c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4f16c bytes 35340494
- 00b4f174 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
- 00b4f174 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f174 bytes 603200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80ea9693a8367479ae02d3edea2703b1"></a>

### [`00b4f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md) → [`00b52f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52f00.md) _ZN8firebase4util6object15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 9.09% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f64c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52f88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f620"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b52f14",
      "READ",
      [
        "storage",
        "01127090",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4f5f8",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f620",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52f80"
      ]
    ]
  ],
  "added": [
    [
      "00b52f14",
      "READ",
      [
        "storage",
        "01155f00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b52f34",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52f5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b52f80"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md#insn-00b4f604) · [`00b4f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md#insn-00b4f620) · [`00b4f64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md#insn-00b4f64c)

~~~diff
- 00b4f604 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f604 ["INT_ADD", "register:40f0:8", ["const:b4f604:8", "const:4:8"]]
- 00b4f604 ["CALLIND", null, ["register:0:8"]]
- 00b4f604 bytes 00013fd6
- 00b4f620 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00b4f620 bytes 20010054
- 00b4f64c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4f64c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:90:8"]]
- 00b4f64c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4f64c bytes a0420239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44dfb823c7ba0b6c9ba6ab47eecf00c7"></a>

### [`00b4f660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f660.md) → [`00b52f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b52/00b52f9c.md) _ZN8firebase4util6object12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f69c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f6ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b52fd8"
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
      "00b52fb0",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f678",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4f6f0"
      ]
    ],
    [
      "00b52fbc",
      "READ",
      [
        "storage",
        "01127090",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b52fb0",
      "READ",
      [
        "storage",
        "01155ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52fb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5302c"
      ]
    ],
    [
      "00b52fbc",
      "READ",
      [
        "storage",
        "01155f00",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f660.md#insn-00b4f678) · [`00b4f69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f660.md#insn-00b4f69c) · [`00b4f6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f660.md#insn-00b4f6ac)

~~~diff
- 00b4f678 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f678 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00b4f678 bytes c10300b4
- 00b4f69c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4f69c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4f69c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:90:8"]]
- 00b4f69c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4f69c bytes bf420239
- 00b4f6ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f6ac ["INT_ADD", "register:40f0:8", ["const:b4f6ac:8", "const:4:8"]]
- 00b4f6ac ["CALLIND", null, ["register:0:8"]]
- 00b4f6ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b25b9197ddb936ad5388e4e08a617fa"></a>

### [`00b4f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md) → [`00b530ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b530ac.md) _ZN8firebase4util6object11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 46.67% / 新版 46.67%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f790"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b530cc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f7a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b530c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4f794"
      ]
    ],
    [
      "unmatched:00b4f78c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4f790",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ],
  "added": [
    [
      "00b530c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b530d0"
      ]
    ],
    [
      "00b530c8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b530cc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fc50"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md#insn-00b4f790) · [`00b4f7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md#insn-00b4f7a8)
- 新版 [`00b530cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b530ac.md#insn-00b530cc)

~~~diff
- 00b4f790 ["INT_ADD", "register:40f0:8", ["const:b4f790:8", "const:4:8"]]
- 00b4f790 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f790 bytes e8320494
- 00b4f7a8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4f7a8 ["RETURN", null, ["register:0:8"]]
- 00b4f7a8 bytes c0035fd6
+ 00b530cc ["INT_ADD", "register:40f0:8", ["const:b530cc:8", "const:4:8"]]
+ 00b530cc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b530cc bytes e1320494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5447251bdcbbfa5aba30e5d0d3d21383"></a>

### [`00b4f81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md) → [`00b53158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b53/00b53158.md) _ZN8firebase4util6object10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 40.00% / 新版 40.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f81c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f820"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f81c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4f820",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5316c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4f840"
      ]
    ]
  ],
  "added": [
    [
      "00b53158",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5315c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5316c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5317c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f81c) · [`00b4f820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f820) · [`00b4f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f83c)

~~~diff
- 00b4f81c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4f81c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4f81c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4f81c bytes f30f1ef8
- 00b4f820 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4f820 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4f820 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4f820 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4f820 bytes fd7b01a9
- 00b4f83c ["INT_ADD", "register:40f0:8", ["const:b4f83c:8", "const:4:8"]]
- 00b4f83c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4f83c bytes bd320494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b20ed5d983c194303b0fd50fc7425cef"></a>

### [`00b530ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b530ec.md) → [`00b56a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56a28.md) _ZN8firebase4util15StdMapToJavaMapEP7_JNIEnvPP8_jobjectRKNSt6__ndk13mapIPKcS9_NS6_4lessIS9_EENS6_9allocatorINS6_4pairIKS9_S9_EEEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 77.27% / 新版 70.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b531cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b531e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b56b08"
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
      "00b56a48",
      "READ",
      [
        "storage",
        "01126f88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56af4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b531d0"
      ]
    ],
    [
      "unmatched:00b531cc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b56a48",
      "READ",
      [
        "storage",
        "01155df8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56af4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b56b0c"
      ]
    ],
    [
      "00b56b08",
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

- 旧版 [`00b531cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b530ec.md#insn-00b531cc) · [`00b531e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b530ec.md#insn-00b531e0)
- 新版 [`00b56b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b56/00b56a28.md#insn-00b56b08)

~~~diff
- 00b531cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b531cc ["INT_ADD", "register:40f0:8", ["const:b531cc:8", "const:4:8"]]
- 00b531cc ["CALLIND", null, ["register:0:8"]]
- 00b531cc bytes 00013fd6
- 00b531e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b531e0 ["INT_ADD", "register:40f0:8", ["const:b531e0:8", "const:4:8"]]
- 00b531e0 ["CALLIND", null, ["register:0:8"]]
- 00b531e0 bytes 00013fd6
+ 00b56b08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b56b08 ["INT_ADD", "register:40f0:8", ["const:b56b08:8", "const:4:8"]]
+ 00b56b08 ["CALLIND", null, ["register:0:8"]]
+ 00b56b08 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e016a2bb00d28672d6a8674546017c5"></a>

### [`00b538a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b538a8.md) → [`00b571e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b571e4.md) _ZN8firebase4util15JStringToStringEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c60210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60210.md)

変更の種類 branch_condition_or_target, call, call_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 53.85% / 新版 53.85%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53960"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b53960"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5729c"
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
      "00b57278",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b53960",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b53990",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b57278",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5729c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00b572cc",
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

- 旧版 [`00b53960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b538a8.md#insn-00b53960) · [`00b53990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b538a8.md#insn-00b53990) · [`00b539b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b538a8.md#insn-00b539b8)

~~~diff
- 00b53960 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b53960 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b53960 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:8:8"]]
- 00b53960 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b53960 bytes e8df00a9
- 00b53990 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b53990 ["INT_ADD", "register:40f0:8", ["const:b53990:8", "const:4:8"]]
- 00b53990 ["CALLIND", null, ["register:0:8"]]
- 00b53990 bytes 00013fd6
- 00b539b8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b539b8 ["RETURN", null, ["register:0:8"]]
- 00b539b8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1758d559248e6bc7eecb7d8d7ab9c18"></a>

### [`00b54660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54660.md) → [`00b57f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57f9c.md) _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md) · 呼出先 1件 [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)
- 新版 呼出元 1件 [`00c5ffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ffe0.md) · 呼出先 1件 [`00c5fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb70.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54660"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54664"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b54660",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b54664",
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
      "00b57f9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b57fa0",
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

- 旧版 [`00b54660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54660.md#insn-00b54660) · [`00b54664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54660.md#insn-00b54664)
- 新版 [`00b57f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b57/00b57f9c.md#insn-00b57f9c)

~~~diff
- 00b54660 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b54660 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b54660 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b54660 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b54660 bytes f44fbea9
- 00b54664 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b54664 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b54664 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b54664 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b54664 bytes fd7b01a9
+ 00b57f9c ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00b57f9c ["COPY", "tmp:1:8", ["register:4098:8"]]
+ 00b57f9c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
+ 00b57f9c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
+ 00b57f9c bytes f44fbea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b281fab02a0df83343fa2f5971e2ab5b"></a>

### [`00b54954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md) → [`00b58290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58290.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7reserveEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c5f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f800.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 83.82% / 新版 83.82%

CFGの説明率　旧版 63.64% / 新版 60.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54984"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54998"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54a00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b54984",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5838c"
      ]
    ],
    [
      "unmatched:00b54998",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5839c"
      ]
    ],
    [
      "unmatched:00b54a00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58374"
      ]
    ]
  ],
  "added": [
    [
      "00b582c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5838c"
      ]
    ],
    [
      "00b582d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5839c"
      ]
    ],
    [
      "00b5833c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58374"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b54984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b54984) · [`00b54998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b54998) · [`00b54a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b54a00)

~~~diff
- 00b54984 ["CBRANCH", null, ["local:b14:8", "register:102:1"]]
- 00b54984 bytes 62060054
- 00b54998 ["CBRANCH", null, ["local:b15:8", "register:102:1"]]
- 00b54998 bytes 42060054
- 00b54a00 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00b54a00 bytes c0010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f39ccbee16f3effd7e0250a2ea43e94a"></a>

### [`00b54f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md) → [`00b58860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58860.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE7reserveEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c960.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60280.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 91.55% / 新版 91.55%

CFGの説明率　旧版 45.45% / 新版 58.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54f58"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b54ff0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b58894"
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
      "unmatched:00b54f58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58964"
      ]
    ],
    [
      "unmatched:00b54ff0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58948"
      ]
    ]
  ],
  "added": [
    [
      "00b58894",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58964"
      ]
    ],
    [
      "00b5892c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b58948"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b54f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md#insn-00b54f58) · [`00b54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md#insn-00b54ff0)
- 新版 [`00b58894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58860.md#insn-00b58894)

~~~diff
- 00b54f58 ["CBRANCH", null, ["local:b16:8", "register:102:1"]]
- 00b54f58 bytes 82060054
- 00b54ff0 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00b54ff0 bytes e0000054
+ 00b58894 ["CBRANCH", null, ["local:b11:8", "register:102:1"]]
+ 00b58894 bytes 82060054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d75432f49ebfca3b0fad876fc50d633f"></a>

### [`00b552f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md) → [`00b58c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b58/00b58c2c.md) _ZN7_JNIEnv14CallByteMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c530.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5fe50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe50.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 48.72% / 新版 48.72%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b552f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b552f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b552f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b552f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b552f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55300",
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
      "00b58c30",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b58c34",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b58c3c",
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

- 旧版 [`00b552f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md#insn-00b552f4) · [`00b552f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md#insn-00b552f8) · [`00b55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md#insn-00b55300)

~~~diff
- 00b552f4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b552f4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b552f4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00b552f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b552f4 bytes fc4f10a9
- 00b552f8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b552f8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b552f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00b552f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b552f8 bytes fd7b11a9
- 00b55300 ["COPY", "tmp:0:8", ["register:4018:8"]]
- 00b55300 ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00b55300 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:88:8"]]
- 00b55300 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55300 bytes e39308a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52abafe776f28b7efedef6e68d94081b"></a>

### [`00b557e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b557e0.md) → [`00b5911c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b5911c.md) _ZN8firebase4util15IsJBooleanArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.33% / 新版 43.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b557e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b557e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b557e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b557e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b557e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b557e8",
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
      "00b5911c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b59120",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b59124",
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

- 旧版 [`00b557e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b557e0.md#insn-00b557e0) · [`00b557e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b557e0.md#insn-00b557e4) · [`00b557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b557e0.md#insn-00b557e8)

~~~diff
- 00b557e0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b557e0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b557e0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b557e0 bytes f50f1df8
- 00b557e4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b557e4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b557e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b557e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b557e4 bytes f44f01a9
- 00b557e8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b557e8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b557e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b557e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b557e8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd980f0fc4ed78b1fa1e1a6ab80778e0"></a>

### [`00b55858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md) → [`00b59194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59194.md) _ZN8firebase4util12IsJByteArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 63.33% / 新版 63.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55880"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5589c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b558b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55874",
      "PARAM",
      [
        "storage",
        "002bbd9b",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55880",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00b5589c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b591b0",
      "PARAM",
      [
        "storage",
        "002bcaae",
        null,
        null
      ]
    ],
    [
      "00b591bc",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00b591d8",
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

- 旧版 [`00b55880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b55880) · [`00b5589c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b5589c) · [`00b558b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b558b8)

~~~diff
- 00b55880 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55880 ["INT_ADD", "register:40f0:8", ["const:b55880:8", "const:4:8"]]
- 00b55880 ["CALLIND", null, ["register:0:8"]]
- 00b55880 bytes 00013fd6
- 00b5589c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5589c ["INT_ADD", "register:40f0:8", ["const:b5589c:8", "const:4:8"]]
- 00b5589c ["CALLIND", null, ["register:0:8"]]
- 00b5589c bytes 00013fd6
- 00b558b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b558b8 ["INT_ADD", "register:40f0:8", ["const:b558b8:8", "const:4:8"]]
- 00b558b8 ["CALLIND", null, ["register:0:8"]]
- 00b558b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f61a734c4b531920d906a387603ca82"></a>

### [`00b558d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b558d0.md) → [`00b5920c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b5920c.md) _ZN8firebase4util12IsJCharArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.33% / 新版 63.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b558d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b558d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b558d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b558d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b558d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b558d8",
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
      "00b5920c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b59210",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b59214",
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

- 旧版 [`00b558d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b558d0.md#insn-00b558d0) · [`00b558d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b558d0.md#insn-00b558d4) · [`00b558d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b558d0.md#insn-00b558d8)

~~~diff
- 00b558d0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b558d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b558d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b558d0 bytes f50f1df8
- 00b558d4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b558d4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b558d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b558d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b558d4 bytes f44f01a9
- 00b558d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b558d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b558d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b558d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b558d8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acb4dd5d57dd6e7e1f9b3c93d105efa9"></a>

### [`00b55ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ab0.md) → [`00b593ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b593ec.md) _ZN8firebase4util13IsJFloatArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.33% / 新版 63.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ab0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ab4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55ab4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b55ab0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55ab4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55ab8",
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
      "00b593ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b593f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b593f4",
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

- 旧版 [`00b55ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ab0.md#insn-00b55ab0) · [`00b55ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ab0.md#insn-00b55ab4) · [`00b55ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ab0.md#insn-00b55ab8)

~~~diff
- 00b55ab0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b55ab0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b55ab0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b55ab0 bytes f50f1df8
- 00b55ab4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b55ab4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b55ab4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b55ab4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55ab4 bytes f44f01a9
- 00b55ab8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b55ab8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b55ab8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b55ab8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b55ab8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e26e6d683d014d924563b04460b7b749"></a>

### [`00b55b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md) → [`00b59464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59464.md) _ZN8firebase4util14IsJDoubleArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 76.67% / 新版 76.67%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55b50"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55b6c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b5948c"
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
      "unmatched:00b55b44",
      "PARAM",
      [
        "storage",
        "002a95a3",
        null,
        null
      ]
    ],
    [
      "unmatched:00b55b50",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00b55b6c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b59480",
      "PARAM",
      [
        "storage",
        "002aa202",
        null,
        null
      ]
    ],
    [
      "00b5948c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00b594a8",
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

- 旧版 [`00b55b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md#insn-00b55b50) · [`00b55b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md#insn-00b55b6c)
- 新版 [`00b5948c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59464.md#insn-00b5948c)

~~~diff
- 00b55b50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55b50 ["INT_ADD", "register:40f0:8", ["const:b55b50:8", "const:4:8"]]
- 00b55b50 ["CALLIND", null, ["register:0:8"]]
- 00b55b50 bytes 00013fd6
- 00b55b6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55b6c ["INT_ADD", "register:40f0:8", ["const:b55b6c:8", "const:4:8"]]
- 00b55b6c ["CALLIND", null, ["register:0:8"]]
- 00b55b6c bytes 00013fd6
+ 00b5948c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5948c ["INT_ADD", "register:40f0:8", ["const:b5948c:8", "const:4:8"]]
+ 00b5948c ["CALLIND", null, ["register:0:8"]]
+ 00b5948c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16d2412047678053142b881d5e04462d"></a>

### [`00b55ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md) → [`00b594dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b594dc.md) _ZN8firebase4util22JBooleanArrayToVariantEP7_JNIEnvP14_jbooleanArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60100.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 97.94% / 新版 97.94%

CFGの説明率　旧版 78.57% / 新版 68.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55c3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b59578"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b55d18"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b55c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md#insn-00b55c3c) · [`00b55d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md#insn-00b55d18)
- 新版 [`00b59578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b594dc.md#insn-00b59578)

~~~diff
- 00b55c3c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:10:8"]]
- 00b55c3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b55c3c bytes e80a00f9
- 00b55d18 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b55d18 ["RETURN", null, ["register:0:8"]]
- 00b55d18 bytes c0035fd6
+ 00b59578 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:10:8"]]
+ 00b59578 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00b59578 bytes e80a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e66f414ee9bad1c6425e62ab9a5b4ac2"></a>

### [`00b56020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md) → [`00b5995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b5995c.md) _ZN8firebase4util20JShortArrayToVariantEP7_JNIEnvP12_jshortArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c790.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c600b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600b0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 97.89% / 新版 97.89%

CFGの説明率　旧版 42.86% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56160"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b59a9c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56190"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b56160",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b59a9c",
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

- 旧版 [`00b56160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md#insn-00b56160) · [`00b56190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md#insn-00b56190)
- 新版 [`00b59a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b5995c.md#insn-00b59a9c)

~~~diff
- 00b56160 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56160 ["INT_ADD", "register:40f0:8", ["const:b56160:8", "const:4:8"]]
- 00b56160 ["CALLIND", null, ["register:0:8"]]
- 00b56160 bytes 00013fd6
- 00b56190 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b56190 ["RETURN", null, ["register:0:8"]]
- 00b56190 bytes c0035fd6
+ 00b59a9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59a9c ["INT_ADD", "register:40f0:8", ["const:b59a9c:8", "const:4:8"]]
+ 00b59a9c ["CALLIND", null, ["register:0:8"]]
+ 00b59a9c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fed58c00a04f85766eae2b02dd7e75c6"></a>

### [`00b56494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md) → [`00b59dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b59/00b59dd0.md) _ZN8firebase4util20JFloatArrayToVariantEP7_JNIEnvP12_jfloatArray

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c780.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c600a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600a0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.65% / 新版 82.65%

CFGの説明率　旧版 37.50% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b56498"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5649c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b564a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b56498",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b5649c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b564a0",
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
      "00b59dd4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00b59dd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00b59ddc",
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

- 旧版 [`00b56498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b56498) · [`00b5649c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b5649c) · [`00b564a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b564a0)

~~~diff
- 00b56498 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00b56498 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5100:8"]]
- 00b56498 bytes e81300fd
- 00b5649c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00b5649c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 00b5649c bytes fb1700f9
- 00b564a0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b564a0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00b564a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00b564a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b564a0 bytes fa6703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b8acf13a9b6a4f5364f7db5cc403598"></a>

### [`00b570ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md) → [`00b5a9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a9e8.md) _ZN8firebase4util20JniByteArrayToVectorEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7a0.md) · 呼出先 1件 [`00c5c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c990.md)
- 新版 呼出元 1件 [`00c600c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c600c0.md) · 呼出先 1件 [`00c602b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602b0.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 78.79% / 新版 78.79%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b570d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b5710c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b5aa14"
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
      "unmatched:00b57124",
      "READ",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b570d8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "unmatched:00b5710c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5aa60",
      "READ",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5aa14",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ],
    [
      "00b5aa48",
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

- 旧版 [`00b570d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md#insn-00b570d8) · [`00b5710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md#insn-00b5710c)
- 新版 [`00b5aa14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5a/00b5a9e8.md#insn-00b5aa14)

~~~diff
- 00b570d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b570d8 ["INT_ADD", "register:40f0:8", ["const:b570d8:8", "const:4:8"]]
- 00b570d8 ["CALLIND", null, ["register:0:8"]]
- 00b570d8 bytes 00013fd6
- 00b5710c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5710c ["INT_ADD", "register:40f0:8", ["const:b5710c:8", "const:4:8"]]
- 00b5710c ["CALLIND", null, ["register:0:8"]]
- 00b5710c bytes 00013fd6
+ 00b5aa14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5aa14 ["INT_ADD", "register:40f0:8", ["const:b5aa14:8", "const:4:8"]]
+ 00b5aa14 ["CALLIND", null, ["register:0:8"]]
+ 00b5aa14 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73c12fc83595185e0254db7e08934c0e"></a>

### [`00b57a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md) → [`00b5b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5b364.md) _ZN8firebase4util9FindClassEP7_JNIEnvPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8a0.md) · 呼出先 1件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md)
- 新版 呼出元 1件 [`00c601c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601c0.md) · 呼出先 1件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 41.24% / 新版 41.24%

CFGの説明率　旧版 6.06% / 新版 5.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57a28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57a28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b57a2c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b57a28",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57a2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b57a30",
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
      "00b5b364",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b5b368",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5b36c",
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

- 旧版 [`00b57a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57a28) · [`00b57a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57a2c) · [`00b57a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57a30)

~~~diff
- 00b57a28 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b57a28 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b57a28 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b57a28 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b57a28 bytes f85fbca9
- 00b57a2c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b57a2c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b57a2c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b57a2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57a2c bytes f65701a9
- 00b57a30 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b57a30 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b57a30 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b57a30 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b57a30 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bacada9540a109cc7b0b0d23e98eb432"></a>

### [`00b582ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md) → [`00b5bbe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5b/00b5bbe8.md) _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9a0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c602c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602c0.md) · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.58% / 新版 81.58%

CFGの説明率　旧版 10.71% / 新版 10.71%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b582ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b582ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b582b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b582ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b582b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b582b4",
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
      "00b5bbe8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00b5bbec",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b5bbf0",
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

- 旧版 [`00b582ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b582ac) · [`00b582b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b582b0) · [`00b582b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b582b4)

~~~diff
- 00b582ac ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00b582ac ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00b582ac ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00b582ac ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b582ac bytes f85fbca9
- 00b582b0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00b582b0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00b582b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b582b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b582b0 bytes f65701a9
- 00b582b4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b582b4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b582b4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b582b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b582b4 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f27d18b788b75c4b229988fc4a2d1f3"></a>

### [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md) → [`00b5c568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c568.md) SetupJvmDetachOnThreadDestruction

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b58c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md) · 呼出先 2件 [`00b58bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md)
- 新版 呼出元 1件 [`00b5c57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c57c.md) · 呼出先 2件 [`00b5c4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c4f0.md) [`00c5ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef50.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b58c34",
      "READ",
      [
        "storage",
        "00c9ca60",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b58c34",
      "PARAM",
      [
        "storage",
        "011272f4",
        "_ZN8firebase4util11jni_env_keyE",
        "undefined4"
      ]
    ],
    [
      "unmatched:00b58c38",
      "READ",
      [
        "storage",
        "00c9ca38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5c570",
      "READ",
      [
        "storage",
        "00ca0780",
        null,
        "pointer"
      ]
    ],
    [
      "00b5c570",
      "PARAM",
      [
        "storage",
        "01156164",
        "_ZN8firebase4util11jni_env_keyE",
        "undefined4"
      ]
    ],
    [
      "00b5c574",
      "READ",
      [
        "storage",
        "00ca0758",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md#insn-00b58c2c) · [`00b58c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md#insn-00b58c30) · [`00b58c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md#insn-00b58c34)

~~~diff
- 00b58c2c ["COPY", "register:4000:8", ["const:c9c000:8"]]
- 00b58c2c bytes 200a0090
- 00b58c30 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 00b58c30 bytes 210a0090
- 00b58c34 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:a60:8"]]
- 00b58c34 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00b58c34 bytes 003045f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8aa0b098b44dbe305cb71d445f57f57"></a>

### [`00b58cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md) → [`00b5c60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c60c.md) _ZN8firebase4util16GetJNIEnvFromAppEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c670.md) · 呼出先 3件 [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c580.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)
- 新版 呼出元 1件 [`00c5ff90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff90.md) · 呼出先 3件 [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5fea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fea0.md) [`00c5feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5feb0.md)

変更の種類 branch_condition_or_target, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 20.00% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00b58cf4"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00b5c630"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00b58cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md#insn-00b58cf4) · [`00b58cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md#insn-00b58cd8)
- 新版 [`00b5c630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c60c.md#insn-00b5c630) · [`00b5c614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5c/00b5c60c.md#insn-00b5c614)

~~~diff
- 00b58cf4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b58cf4 ["RETURN", null, ["register:0:8"]]
- 00b58cf4 bytes c0035fd6
+ 00b5c630 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00b5c630 ["RETURN", null, ["register:0:8"]]
+ 00b5c630 bytes c0035fd6
- 00b58cd8 ["INT_ADD", "register:40f0:8", ["const:b58cd8:8", "const:4:8"]]
- 00b58cd8 ["CALL", null, ["callee:00c5fea0:8"]]
+ 00b5c614 ["INT_ADD", "register:40f0:8", ["const:b5c614:8", "const:4:8"]]
+ 00b5c614 ["CALL", null, ["callee:00c5fea0:8"]]
- 00b58cd8 bytes 2a0e0494
+ 00b5c614 bytes 230e0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


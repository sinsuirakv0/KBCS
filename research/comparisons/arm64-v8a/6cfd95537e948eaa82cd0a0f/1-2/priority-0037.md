# v16.0.4 → v16.1.0 · 最優先の変更候補 (37)

[一覧の目次](README.md)

<a id="compare-75ac107944eac44d5083993776baebb3"></a>

### [`00795068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795068.md) → [`007972c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007972c0.md) FUN_007972c0

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00792e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00792/00792e08.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0079518c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079518c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00795060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00795/00795060.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`007973e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007973e4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 64.00% / 新版 64.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795140"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00797398"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "007950c0",
      "incomplete_value": true,
      "site": "007950c4",
      "value": [
        "live",
        "register:40a0:8"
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
      "unmatched:00795140",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797390"
      ]
    ]
  ],
  "added": [
    [
      "00797398",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797390"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007950c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795068.md#insn-007950c4) · [`00795140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795068.md#insn-00795140)
- 新版 [`0079731c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007972c0.md#insn-0079731c) · [`00797398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007972c0.md#insn-00797398)

~~~diff
- 007950c4 ["INT_ADD", "register:40f0:8", ["const:7950c4:8", "const:4:8"]]
- 007950c4 ["CALL", null, ["callee:007973e4:8"]]
+ 0079731c ["INT_ADD", "register:40f0:8", ["const:79731c:8", "const:4:8"]]
+ 0079731c ["CALL", null, ["callee:007973e4:8"]]
- 007950c4 bytes 32000094
+ 0079731c bytes 32000094
- 00795140 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00795140 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00795140 bytes c9ffffb5
+ 00797398 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00797398 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00797398 bytes c9ffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21ab612e90de265ed0bf134c4f65e9d7"></a>

### [`00795334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md) → [`0079758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/0079758c.md) FUN_0079758c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`007932f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/007932f4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0079554c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00795/0079554c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 86.67% / 新版 76.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007953a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953a4) · [`007953b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953b8) · [`007953c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795334.md#insn-007953c0)
- 新版 [`007975fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/0079758c.md#insn-007975fc) · [`00797610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/0079758c.md#insn-00797610) · [`00797618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/0079758c.md#insn-00797618)

~~~diff
- 007953a4 ["INT_ADD", "register:40f0:8", ["const:7953a4:8", "const:4:8"]]
- 007953a4 ["CALL", null, ["callee:00c58950:8"]]
+ 007975fc ["INT_ADD", "register:40f0:8", ["const:7975fc:8", "const:4:8"]]
+ 007975fc ["CALL", null, ["callee:00c58950:8"]]
- 007953a4 bytes 1fff1294
+ 007975fc bytes d5041394
- 007953b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 007953b8 ["INT_ADD", "register:40f0:8", ["const:7953b8:8", "const:4:8"]]
- 007953b8 ["CALLIND", null, ["register:0:8"]]
+ 00797610 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00797610 ["INT_ADD", "register:40f0:8", ["const:797610:8", "const:4:8"]]
+ 00797610 ["CALLIND", null, ["register:0:8"]]
- 007953b8 bytes 00013fd6
+ 00797610 bytes 00013fd6
- 007953c0 ["INT_ADD", "register:40f0:8", ["const:7953c0:8", "const:4:8"]]
- 007953c0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00797618 ["INT_ADD", "register:40f0:8", ["const:797618:8", "const:4:8"]]
+ 00797618 ["CALL", null, ["callee:00c5cad0:8"]]
- 007953c0 bytes 7c0f1394
+ 00797618 bytes 2e151394
~~~


<a id="compare-1a303f579511319d49a6968edc0a364a"></a>

### [`00795488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795488.md) → [`007976e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007976e0.md) FUN_007976e0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.86% / 新版 75.86%

CFGの説明率　旧版 33.33% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007954b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0079770c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007954b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007954b4",
      "DATA",
      [
        "storage",
        "00c7af98",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007954b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079772c"
      ]
    ],
    [
      "unmatched:007954c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797734"
      ]
    ]
  ],
  "added": [
    [
      "0079770c",
      "DATA",
      [
        "storage",
        "00c7e8b8",
        null,
        "undefined *"
      ]
    ],
    [
      "00797710",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079772c"
      ]
    ],
    [
      "0079771c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797734"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007954b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795488.md#insn-007954b4) · [`007954b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795488.md#insn-007954b8) · [`007954c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795488.md#insn-007954c4)

~~~diff
- 007954b4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007954b4 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 007954b4 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 007954b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007954b4 bytes 280401f8
- 007954b8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 007954b8 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 007954b8 bytes e00000b4
- 007954c4 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 007954c4 bytes c0000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f8c25ee1793318cf817bf94c3e3aa72"></a>

### [`0079560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079560c.md) → [`00797864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797864.md) FUN_00797864

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 90.91% / 新版 83.33%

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
      "site": "00797884",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0079562c",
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
      "site": "00797890",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00795638",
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
      "00797884",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00797890",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00797884",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00797890",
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

- 旧版 [`0079562c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079560c.md#insn-0079562c) · [`00795638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079560c.md#insn-00795638) · [`00795628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/0079560c.md#insn-00795628)
- 新版 [`00797884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797864.md#insn-00797884) · [`00797890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797864.md#insn-00797890) · [`00797880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797864.md#insn-00797880)

~~~diff
- 0079562c ["INT_ADD", "register:40f0:8", ["const:79562c:8", "const:4:8"]]
- 0079562c ["CALL", null, ["ram:47b064:8"]]
+ 00797884 ["INT_ADD", "register:40f0:8", ["const:797884:8", "const:4:8"]]
+ 00797884 ["CALL", null, ["ram:47d294:8"]]
- 0079562c bytes 8e96f397
+ 00797884 bytes 8496f397
- 00795638 ["INT_ADD", "register:40f0:8", ["const:795638:8", "const:4:8"]]
- 00795638 ["CALL", null, ["ram:47b064:8"]]
+ 00797890 ["INT_ADD", "register:40f0:8", ["const:797890:8", "const:4:8"]]
+ 00797890 ["CALL", null, ["ram:47d294:8"]]
- 00795638 bytes 8b96f397
+ 00797890 bytes 8196f397
- 00795628 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 00795628 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
+ 00797880 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 00797880 ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00795628 bytes e8010035
+ 00797880 bytes e8010035
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa669ffa25c8a7cbb4a38f9e5acd03c0"></a>

### [`00795698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md) → [`007978f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007978f0.md) FUN_007978f0

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00794614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794614.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00795894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795894.md) [`00795ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ab4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0079686c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00796/0079686c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00797aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797aec.md) [`00797d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797d0c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 94.92% / 新版 94.92%

CFGの説明率　旧版 44.19% / 新版 48.72%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795708"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795774"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00795800"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00795774",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007979e0"
      ]
    ],
    [
      "007979d0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00795804"
      ]
    ],
    [
      "007979dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00795804"
      ]
    ]
  ],
  "added": [
    [
      "007979cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007979e0"
      ]
    ],
    [
      "007979d0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00797a5c"
      ]
    ],
    [
      "007979dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00797a5c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00795708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md#insn-00795708) · [`00795774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md#insn-00795774) · [`007957c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md#insn-007957c8)
- 新版 [`00797a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007978f0.md#insn-00797a20)

~~~diff
- 00795708 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00795708 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00795708 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00795708 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 00795708 bytes 1731899a
- 00795774 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00795774 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 00795774 bytes a1000054
- 007957c8 ["INT_ADD", "register:40f0:8", ["const:7957c8:8", "const:4:8"]]
- 007957c8 ["CALL", null, ["callee:00c58950:8"]]
+ 00797a20 ["INT_ADD", "register:40f0:8", ["const:797a20:8", "const:4:8"]]
+ 00797a20 ["CALL", null, ["callee:00c58950:8"]]
- 007957c8 bytes 16fe1294
+ 00797a20 bytes cc031394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-278671757213a89ae60df11af53f0bf4"></a>

### [`00795ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ab4.md) → [`00797d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797d0c.md) FUN_00797d0c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00795698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795698.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`007978f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/007978f0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00797d18",
      "incomplete_value": false,
      "site": "00797d1c",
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
      "definition_site": "00795ac0",
      "incomplete_value": false,
      "site": "00795ac4",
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
      "00797d18",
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
      "00797d18",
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

- 旧版 [`00795ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ab4.md#insn-00795ac4) · [`00795abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ab4.md#insn-00795abc) · [`00795ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ab4.md#insn-00795ac0)
- 新版 [`00797d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797d0c.md#insn-00797d1c) · [`00797d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797d0c.md#insn-00797d14) · [`00797d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00797/00797d0c.md#insn-00797d18)

~~~diff
- 00795ac4 ["INT_ADD", "register:40f0:8", ["const:795ac4:8", "const:4:8"]]
- 00795ac4 ["CALL", null, ["callee:0043dd18:8"]]
+ 00797d1c ["INT_ADD", "register:40f0:8", ["const:797d1c:8", "const:4:8"]]
+ 00797d1c ["CALL", null, ["callee:0043dd18:8"]]
- 00795ac4 bytes 0998f297
+ 00797d1c bytes ff97f297
- 00795abc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00797d14 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00795abc bytes 00d9ffd0
+ 00797d14 bytes 00d9ffb0
- 00795ac0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00795ac0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00795ac0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00795ac0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00797d18 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00797d18 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00797d18 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00797d18 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00795ac0 bytes 001c3f91
+ 00797d18 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0907fce5a05d338900300401514a83d0"></a>

### [`00795ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ed4.md) → [`0079812c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/0079812c.md) _INIT_138

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 79.66% / 新版 79.66%

CFGの説明率　旧版 68.57% / 新版 70.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00795f04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00795f18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00795f1c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00795f04",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00795f10",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00795f18",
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
      "0079815c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00798168",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00798170",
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

- 旧版 [`00795f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ed4.md#insn-00795f04) · [`00795f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ed4.md#insn-00795f18) · [`00795f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00795/00795ed4.md#insn-00795f1c)

~~~diff
- 00795f04 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00795f04 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00795f04 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00795f04 bytes a9831ff8
- 00795f18 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00795f18 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00795f18 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00795f18 bytes ea130278
- 00795f1c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00795f1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00795f1c bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f094d897a31b78f6f19b3872a0507b1"></a>

### [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) → [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md) FUN_007984bc

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 22件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 22件 [`0059cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md) [`0059d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md) [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "007984e4",
      "incomplete_value": true,
      "site": "007984e4",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079628c",
      "incomplete_value": true,
      "site": "0079628c",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "007984d0",
      "incomplete_value": true,
      "site": "007984d0",
      "value": [
        "INT_NOTEQUAL",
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
      "definition_site": "00796278",
      "incomplete_value": true,
      "site": "00796278",
      "value": [
        "INT_NOTEQUAL",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00796278"
      ],
      [
        "FALL_THROUGH",
        "007984d0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "007984d0",
      "incomplete_value": true,
      "site": "007984dc",
      "value": [
        "INT_NOTEQUAL",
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
      "definition_site": "00796278",
      "incomplete_value": true,
      "site": "00796284",
      "value": [
        "INT_NOTEQUAL",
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
      "007984cc",
      "READ",
      [
        "storage",
        "00ca9210",
        null,
        "undefined8"
      ]
    ],
    [
      "007984e4",
      "WRITE",
      [
        "storage",
        "00ca9210",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "007984cc",
      "READ",
      [
        "storage",
        "00cacf50",
        null,
        "undefined8"
      ]
    ],
    [
      "007984e4",
      "WRITE",
      [
        "storage",
        "00cacf50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079628c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md#insn-0079628c) · [`00796270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md#insn-00796270) · [`00796274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md#insn-00796274)
- 新版 [`007984e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md#insn-007984e4) · [`007984c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md#insn-007984c8) · [`007984cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md#insn-007984cc)

~~~diff
- 0079628c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:210:8"]]
- 0079628c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 007984e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 007984e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 0079628c bytes 600a01f9
+ 007984e4 bytes 60aa07f9
- 00796270 ["COPY", "register:4098:8", ["const:ca9000:8"]]
+ 007984c8 ["COPY", "register:4098:8", ["const:cac000:8"]]
- 00796270 bytes 932800f0
+ 007984c8 bytes b3280090
- 00796274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:210:8"]]
- 00796274 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 007984cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 007984cc ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00796274 bytes 600a41f9
+ 007984cc bytes 60aa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89c1374a523d96491b8f983d47853c28"></a>

### [`007966a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966a0.md) → [`007988f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007988f8.md) FUN_007988f8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00796544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796544.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0079879c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/0079879c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00798904",
      "incomplete_value": false,
      "site": "00798908",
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
      "definition_site": "007966ac",
      "incomplete_value": false,
      "site": "007966b0",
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
      "00798904",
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
      "00798904",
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

- 旧版 [`007966b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966a0.md#insn-007966b0) · [`007966a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966a0.md#insn-007966a8) · [`007966ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966a0.md#insn-007966ac)
- 新版 [`00798908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007988f8.md#insn-00798908) · [`00798900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007988f8.md#insn-00798900) · [`00798904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007988f8.md#insn-00798904)

~~~diff
- 007966b0 ["INT_ADD", "register:40f0:8", ["const:7966b0:8", "const:4:8"]]
- 007966b0 ["CALL", null, ["callee:0043dd18:8"]]
+ 00798908 ["INT_ADD", "register:40f0:8", ["const:798908:8", "const:4:8"]]
+ 00798908 ["CALL", null, ["callee:0043dd18:8"]]
- 007966b0 bytes 0e95f297
+ 00798908 bytes 0495f297
- 007966a8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00798900 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 007966a8 bytes 00d9ffb0
+ 00798900 bytes 00d9ff90
- 007966ac ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 007966ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 007966ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 007966ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00798904 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00798904 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00798904 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00798904 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 007966ac bytes 001c3f91
+ 00798904 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baeaa8f7fb254e852115d37d776a07f7"></a>

### [`007966b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966b4.md) → [`0079890c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/0079890c.md) _INIT_139

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_return_alignment

命令の説明率　旧版 81.92% / 新版 81.92%

CFGの説明率　旧版 96.67% / 新版 93.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00798948",
      "incomplete_value": true,
      "site": "00798964",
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
      "definition_site": "007966f0",
      "incomplete_value": true,
      "site": "0079670c",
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
      "definition_site": "0079896c",
      "incomplete_value": true,
      "site": "00798988",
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
      "definition_site": "00796714",
      "incomplete_value": true,
      "site": "00796730",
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
      "definition_site": "0079898c",
      "incomplete_value": true,
      "site": "007989a8",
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
      "definition_site": "00796734",
      "incomplete_value": true,
      "site": "00796750",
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
      "00798948",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0079896c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0079898c",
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
      "00798948",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0079896c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0079898c",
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

- 旧版 [`00796814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966b4.md#insn-00796814) · [`007968e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966b4.md#insn-007968e8) · [`0079690c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/007966b4.md#insn-0079690c)
- 新版 [`00798a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/0079890c.md#insn-00798a6c) · [`00798b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/0079890c.md#insn-00798b40)

~~~diff
- 00796814 ["INT_ADD", "register:40f0:8", ["const:796814:8", "const:4:8"]]
- 00796814 ["CALL", null, ["callee:0043dd98:8"]]
+ 00798a6c ["INT_ADD", "register:40f0:8", ["const:798a6c:8", "const:4:8"]]
+ 00798a6c ["CALL", null, ["callee:0043dd98:8"]]
- 00796814 bytes d594f297
+ 00798a6c bytes cb94f297
- 007968e8 ["INT_ADD", "register:40f0:8", ["const:7968e8:8", "const:4:8"]]
- 007968e8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00798b40 ["INT_ADD", "register:40f0:8", ["const:798b40:8", "const:4:8"]]
+ 00798b40 ["CALL", null, ["callee:00c5ca80:8"]]
- 007968e8 bytes 1e0a1394
+ 00798b40 bytes d00f1394
- 0079690c ["COPY", "register:0:8", ["register:40f0:8"]]
- 0079690c ["RETURN", null, ["register:0:8"]]
- 0079690c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bca1a1a897b99822e4f37434687c81c"></a>

### [`00796a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md) → [`00798ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md) FUN_00798ccc

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00796a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`0079740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md)
- 新版 呼出元 1件 [`00798c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798c9c.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md) [`00799664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799664.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 95.49% / 新版 95.49%

CFGの説明率　旧版 75.00% / 新版 77.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00796e08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00799060"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00796d94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00798e74",
      "PARAM",
      [
        "storage",
        "002a01b0",
        null,
        "string"
      ]
    ],
    [
      "00798eb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ],
    [
      "00798ec4",
      "PARAM",
      [
        "storage",
        "00ca9248",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00798e74",
      "PARAM",
      [
        "storage",
        "002a0e30",
        null,
        "string"
      ]
    ],
    [
      "00798eb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00766870"
      ]
    ],
    [
      "00798ec4",
      "PARAM",
      [
        "storage",
        "00cacf88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00796c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md#insn-00796c20) · [`00796c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md#insn-00796c58) · [`00796c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md#insn-00796c80)
- 新版 [`00798e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md#insn-00798e78) · [`00798eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md#insn-00798eb0) · [`00798ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md#insn-00798ed8)

~~~diff
- 00796c20 ["INT_ADD", "register:40f0:8", ["const:796c20:8", "const:4:8"]]
- 00796c20 ["CALL", null, ["callee:00444ed0:8"]]
+ 00798e78 ["INT_ADD", "register:40f0:8", ["const:798e78:8", "const:4:8"]]
+ 00798e78 ["CALL", null, ["callee:00444ed0:8"]]
- 00796c20 bytes 20b0f297
+ 00798e78 bytes 16b0f297
- 00796c58 ["INT_ADD", "register:40f0:8", ["const:796c58:8", "const:4:8"]]
- 00796c58 ["CALL", null, ["ram:7647c4:8"]]
+ 00798eb0 ["INT_ADD", "register:40f0:8", ["const:798eb0:8", "const:4:8"]]
+ 00798eb0 ["CALL", null, ["ram:766870:8"]]
- 00796c58 bytes db36ff97
+ 00798eb0 bytes 7036ff97
- 00796c80 ["INT_ADD", "register:40f0:8", ["const:796c80:8", "const:4:8"]]
- 00796c80 ["CALL", null, ["callee:00ab25a4:8"]]
+ 00798ed8 ["INT_ADD", "register:40f0:8", ["const:798ed8:8", "const:4:8"]]
+ 00798ed8 ["CALL", null, ["callee:00ab25a4:8"]]
- 00796c80 bytes 78610c94
+ 00798ed8 bytes b3650c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d4f3e8d3b459e1029a7434bc73d39ce"></a>

### [`00796f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md) → [`00799190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799190.md) FUN_00799190

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00796a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a44.md) · 呼出先 7件 [`007846c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md) [`0087975c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/0087975c.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md)
- 新版 呼出元 1件 [`00798c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798c9c.md) · 呼出先 7件 [`00786918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786918.md) [`0087bf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087bf44.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.78% / 新版 75.78%

CFGの説明率　旧版 53.33% / 新版 36.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00796f64"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00796f7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00796fa4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00796f64",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00796f6c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00786918"
      ]
    ],
    [
      "unmatched:00796f7c",
      "DATA",
      [
        "storage",
        "002b937f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "007991bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "007991c4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00786918"
      ]
    ],
    [
      "007991d4",
      "DATA",
      [
        "storage",
        "002ba092",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00796f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md#insn-00796f64) · [`00796f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md#insn-00796f6c) · [`00796f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796f38.md#insn-00796f7c)

~~~diff
- 00796f64 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00796f64 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00796f64 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00796f64 bytes a8831ff8
- 00796f6c ["INT_ADD", "register:40f0:8", ["const:796f6c:8", "const:4:8"]]
- 00796f6c ["CALL", null, ["callee:00786918:8"]]
- 00796f6c bytes d5b5ff97
- 00796f7c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:78:8"]]
- 00796f7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00796f7c bytes e83f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-991edfd8c20bd8a4b63d3c3d962bd4e1"></a>

### [`0079740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md) → [`00799664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799664.md) FUN_00799664

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00796a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796a74.md) · 呼出先 14件 [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 1件 [`00798ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/00798ccc.md) · 呼出先 14件 [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 90.84% / 新版 90.84%

CFGの説明率　旧版 54.55% / 新版 63.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797448"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079757c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007997f4",
      "incomplete_value": true,
      "site": "007997f8",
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
      "definition_site": "0079759c",
      "incomplete_value": true,
      "site": "007975a0",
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
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00797448",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00797448",
      "WRITE",
      [
        "storage",
        "Stack[-0x1a0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00797470",
      "PARAM",
      [
        "storage",
        "00ca9230",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007996a0",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "007996a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1a0]",
        null,
        null
      ]
    ],
    [
      "007996c8",
      "PARAM",
      [
        "storage",
        "00cacf70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00797438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md#insn-00797438) · [`00797448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md#insn-00797448) · [`0079747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md#insn-0079747c)
- 新版 [`00799690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799664.md#insn-00799690) · [`007996d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799664.md#insn-007996d4)

~~~diff
- 00797438 ["INT_ADD", "register:40f0:8", ["const:797438:8", "const:4:8"]]
- 00797438 ["CALL", null, ["callee:0048a3c0:8"]]
+ 00799690 ["INT_ADD", "register:40f0:8", ["const:799690:8", "const:4:8"]]
+ 00799690 ["CALL", null, ["callee:0048a3c0:8"]]
- 00797438 bytes 56c3f397
+ 00799690 bytes 4cc3f397
- 00797448 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:70:8"]]
- 00797448 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00797448 bytes e83b00f9
- 0079747c ["INT_ADD", "register:40f0:8", ["const:79747c:8", "const:4:8"]]
- 0079747c ["CALL", null, ["callee:004953a8:8"]]
+ 007996d4 ["INT_ADD", "register:40f0:8", ["const:7996d4:8", "const:4:8"]]
+ 007996d4 ["CALL", null, ["callee:004953a8:8"]]
- 0079747c bytes 3feff397
+ 007996d4 bytes 35eff397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1a9de5fed56c8cf00a1445491e2a29c"></a>

### [`007976d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/007976d4.md) → [`0079992c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/0079992c.md) _INIT_140

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 54.81% / 新版 54.81%

CFGの説明率　旧版 60.00% / 新版 51.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797704"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797718"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079771c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00797704",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00797710",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00797718",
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
      "0079995c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00799968",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00799970",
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

- 旧版 [`00797704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/007976d4.md#insn-00797704) · [`00797718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/007976d4.md#insn-00797718) · [`0079771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/007976d4.md#insn-0079771c)

~~~diff
- 00797704 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00797704 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00797704 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00797704 bytes a9831ff8
- 00797718 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00797718 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00797718 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00797718 bytes ea130278
- 0079771c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 0079771c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0079771c bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65dbe7e9d37160ffa7090e1477d0de26"></a>

### [`00797ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797ae0.md) → [`00799d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799d38.md) _INIT_141

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 53.11% / 新版 53.11%

CFGの説明率　旧版 40.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797b10"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797b24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797b28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00797b10",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00797b1c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00797b24",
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
      "00799d68",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00799d74",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00799d7c",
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

- 旧版 [`00797b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797ae0.md#insn-00797b10) · [`00797b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797ae0.md#insn-00797b24) · [`00797b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797ae0.md#insn-00797b28)

~~~diff
- 00797b10 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00797b10 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00797b10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00797b10 bytes a9831ff8
- 00797b24 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00797b24 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00797b24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00797b24 bytes ea130278
- 00797b28 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00797b28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00797b28 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-480f0e97da76748fc4fa5936b75d42f7"></a>

### [`00797e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797e70.md) → [`0079a0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a0c8.md) FUN_0079a0c8

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 2件 [`007a03a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) · 呼出先 2件 [`007a25fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a25fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797e9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797ea0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797ea4"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00797e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797e70.md#insn-00797e9c) · [`00797ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797e70.md#insn-00797ea0) · [`00797ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797e70.md#insn-00797ea4)

~~~diff
- 00797e9c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00797e9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00797e9c bytes 090000f9
- 00797ea0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00797ea0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00797ea0 ["INT_ADD", "register:40b0:8", ["register:40b0:8", "const:20:8"]]
- 00797ea0 ["STORE", null, ["const:1b1:8", "register:40b0:8", "tmp:1:8"]]
- 00797ea0 bytes df0e02f8
- 00797ea4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00797ea4 ["INT_ADD", "register:40a0:8", ["register:40a0:8", "const:18:8"]]
- 00797ea4 ["STORE", null, ["const:1b1:8", "register:40a0:8", "tmp:0:8"]]
- 00797ea4 bytes 968e01f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d211826dcffbd5ad88bd60c8b5e6a5e1"></a>

### [`00797f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md) → [`0079a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md) FUN_0079a174

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084970c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084970c.md) [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 4件 [`0079d628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d628.md) [`0079d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d6c8.md) [`0079d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`0084be54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0084b/0084be54.md) [`00854dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854dc0.md) · 呼出先 4件 [`0079f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f880.md) [`0079f920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f920.md) [`0079f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f990.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 38.89% / 新版 41.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00797f44"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0079a19c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0079a1dc",
      "incomplete_value": true,
      "site": "0079a1e0",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00797f44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a1b0"
      ]
    ]
  ],
  "added": [
    [
      "0079a19c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a1b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00797f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md#insn-00797f44) · [`00797f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797f1c.md#insn-00797f88)
- 新版 [`0079a1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md#insn-0079a1e0) · [`0079a19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a174.md#insn-0079a19c)

~~~diff
- 00797f44 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00797f44 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00797f44 bytes a1000054
- 00797f88 ["INT_ADD", "register:40f0:8", ["const:797f88:8", "const:4:8"]]
- 00797f88 ["CALL", null, ["callee:0079f880:8"]]
+ 0079a1e0 ["INT_ADD", "register:40f0:8", ["const:79a1e0:8", "const:4:8"]]
+ 0079a1e0 ["CALL", null, ["callee:0079f880:8"]]
- 00797f88 bytes a8150094
+ 0079a1e0 bytes a8150094
+ 0079a19c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0079a19c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 0079a19c bytes a1000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3db510d2100e06881d992a4c205b3378"></a>

### [`00797fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc8.md) → [`0079a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a220.md) FUN_0079a220

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0079d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d7a8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0088fc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088fc74.md) [`00a8ea7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8e/00a8ea7c.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`0079fa00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fa00.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 91.61% / 新版 91.61%

CFGの説明率　旧版 46.67% / 新版 47.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00797ff8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007980b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0079a250"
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
      "unmatched:00797ff8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00798018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a2b8"
      ]
    ],
    [
      "unmatched:00798078",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a2c8"
      ]
    ]
  ],
  "added": [
    [
      "0079a250",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "0079a270",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a2b8"
      ]
    ],
    [
      "0079a2d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079a2c8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00797ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc8.md#insn-00797ff8) · [`00798018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc8.md#insn-00798018) · [`00798078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc8.md#insn-00798078)

~~~diff
- 00797ff8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00797ff8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00797ff8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00797ff8 bytes a8831ff8
- 00798018 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00798018 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00798018 bytes 400200b4
- 00798078 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00798078 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 00798078 bytes c9ffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a9f9c1cf273065c7a30e0f43aca08fd"></a>

### [`007984cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/007984cc.md) → [`0079a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a724.md) FUN_0079a724

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 10件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0079d948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d948.md) [`0079d94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d94c.md) [`007a0cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cc0.md) [`007a0cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md)
- 新版 呼出元 1件 [`00a92c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92c14.md) · 呼出先 10件 [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0079fba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba0.md) [`0079fba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba4.md) [`007a2f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2f18.md) [`007a2f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2f50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.42% / 新版 86.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0079a788",
      "incomplete_value": true,
      "site": "0079a79c",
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
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00798530",
      "incomplete_value": true,
      "site": "00798544",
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
                "const:330:8"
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
      "definition_site": "0079a794",
      "incomplete_value": true,
      "site": "0079a7a4",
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
                "const:8c5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079853c",
      "incomplete_value": true,
      "site": "0079854c",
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
                "const:c0e:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0079a794",
      "incomplete_value": true,
      "site": "0079a7a4",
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
      "definition_site": "0079853c",
      "incomplete_value": true,
      "site": "0079854c",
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
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0079a788",
      "READ",
      [
        "storage",
        "002c3330",
        null,
        null
      ]
    ],
    [
      "0079a794",
      "READ",
      [
        "storage",
        "002aec0e",
        null,
        "string"
      ]
    ],
    [
      "0079a794",
      "READ",
      [
        "storage",
        "002aec1e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0079a788",
      "READ",
      [
        "storage",
        "002c3fe0",
        null,
        null
      ]
    ],
    [
      "0079a794",
      "READ",
      [
        "storage",
        "002af8c5",
        null,
        "string"
      ]
    ],
    [
      "0079a794",
      "READ",
      [
        "storage",
        "002af8d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079859c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/007984cc.md#insn-0079859c) · [`007984f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/007984cc.md#insn-007984f8) · [`00798508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/007984cc.md#insn-00798508)
- 新版 [`0079a7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a724.md#insn-0079a7f4) · [`0079a750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a724.md#insn-0079a750) · [`0079a760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a724.md#insn-0079a760)

~~~diff
- 0079859c ["INT_ADD", "register:40f0:8", ["const:79859c:8", "const:4:8"]]
- 0079859c ["CALL", null, ["callee:008be814:8"]]
+ 0079a7f4 ["INT_ADD", "register:40f0:8", ["const:79a7f4:8", "const:4:8"]]
+ 0079a7f4 ["CALL", null, ["callee:008be814:8"]]
- 0079859c bytes a68e0494
+ 0079a7f4 bytes 08900494
- 007984f8 ["INT_ADD", "register:40f0:8", ["const:7984f8:8", "const:4:8"]]
- 007984f8 ["CALL", null, ["callee:007a2f18:8"]]
+ 0079a750 ["INT_ADD", "register:40f0:8", ["const:79a750:8", "const:4:8"]]
+ 0079a750 ["CALL", null, ["callee:007a2f18:8"]]
- 007984f8 bytes f2210094
+ 0079a750 bytes f2210094
- 00798508 ["INT_ADD", "register:40f0:8", ["const:798508:8", "const:4:8"]]
- 00798508 ["CALL", null, ["callee:007a2f50:8"]]
+ 0079a760 ["INT_ADD", "register:40f0:8", ["const:79a760:8", "const:4:8"]]
+ 0079a760 ["CALL", null, ["callee:007a2f50:8"]]
- 00798508 bytes fc210094
+ 0079a760 bytes fc210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b51f20ec3e7f5442758502738a48c3e"></a>

### [`00798680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/00798680.md) → [`0079a8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a8d8.md) FUN_0079a8d8

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00898bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00898/00898bf8.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`007a0cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cc0.md) [`007a0cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0cf8.md)
- 新版 呼出元 1件 [`0089b3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089b/0089b3d4.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`007a2f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2f18.md) [`007a2f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2f50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 39.84% / 新版 39.84%

CFGの説明率　旧版 26.79% / 新版 26.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件, `unresolved_branch_alignment` 51件, `unresolved_call_alignment` 40件, `unresolved_store_alignment` 46件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0079a94c",
      "incomplete_value": true,
      "site": "0079a95c",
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
                "const:dfb:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007986f4",
      "incomplete_value": true,
      "site": "00798704",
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
                "const:5d:8"
              ]
            ]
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
      "definition_site": "0079a960",
      "incomplete_value": true,
      "site": "0079a960",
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
      "definition_site": "00798708",
      "incomplete_value": true,
      "site": "00798708",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0079a954",
      "incomplete_value": true,
      "site": "0079a964",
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
      "definition_site": "007986fc",
      "incomplete_value": true,
      "site": "0079870c",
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
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0079a94c",
      "READ",
      [
        "storage",
        "002b405d",
        null,
        "string"
      ]
    ],
    [
      "0079a950",
      "READ",
      [
        "storage",
        "002b406c",
        null,
        "string"
      ]
    ],
    [
      "0079a954",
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
      "0079a94c",
      "READ",
      [
        "storage",
        "002b4dfb",
        null,
        "string"
      ]
    ],
    [
      "0079a950",
      "READ",
      [
        "storage",
        "002b4e0a",
        null,
        "string"
      ]
    ],
    [
      "0079a954",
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

- 旧版 [`007987f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/00798680.md#insn-007987f0) · [`007987f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/00798680.md#insn-007987f4) · [`007987f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00798/00798680.md#insn-007987f8)

~~~diff
- 007987f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
- 007987f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007987f0 bytes 880a00f9
- 007987f4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007987f4 ["INT_ADD", "register:40a0:8", ["register:40a0:8", "const:18:8"]]
- 007987f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007987f4 bytes 8086813c
- 007987f8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007987f8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffb8:8"]]
- 007987f8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007987f8 bytes b4831bf8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e0744bc1bc41a516b26f727825831cb"></a>

### [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) → [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) FUN_0079b564

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00898bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00898/00898bf8.md) · 呼出先 31件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`00459760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md)
- 新版 呼出元 1件 [`0089b3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089b/0089b3d4.md) · 呼出先 31件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`0045b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 82.80% / 新版 82.80%

CFGの説明率　旧版 39.39% / 新版 38.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_value` 9件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 7件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00799354"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079935c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00799394"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079935c",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00799388",
      "READ",
      [
        "storage",
        "002a6a94",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00799388",
      "READ",
      [
        "storage",
        "002a6aa4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0079b5b4",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "0079b5e0",
      "READ",
      [
        "storage",
        "002a775f",
        null,
        "string"
      ]
    ],
    [
      "0079b5e0",
      "READ",
      [
        "storage",
        "002a776f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00799354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md#insn-00799354) · [`0079935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md#insn-0079935c) · [`00799394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md#insn-00799394)

~~~diff
- 00799354 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 00799354 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00799354 bytes 080800b9
- 0079935c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0079935c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0079935c bytes 090000f9
- 00799394 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:90:8"]]
- 00799394 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00799394 bytes e04b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd3116dd2454722945d72af2aadad93a"></a>

### [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) → [`0079c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079c358.md) FUN_0079c358

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md)
- 新版 呼出元 1件 [`0079e134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e134.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.91% / 新版 75.91%

CFGの説明率　旧版 37.59% / 新版 36.93%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `call_target` 2件, `store_condition` 1件, `unresolved_branch_alignment` 22件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 32件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079a104"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079a104"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079a108"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079a104",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079a108",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079a10c",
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
      "0079c35c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "0079c360",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0079c364",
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

- 旧版 [`0079a104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md#insn-0079a104) · [`0079a108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md#insn-0079a108) · [`0079a10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md#insn-0079a10c)

~~~diff
- 0079a104 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079a104 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079a104 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 0079a104 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079a104 bytes fd7b09a9
- 0079a108 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 0079a108 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 0079a108 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 0079a108 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079a108 bytes fc6f0aa9
- 0079a10c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 0079a10c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 0079a10c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 0079a10c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079a10c bytes fa670ba9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-350a9d4b3938fe3ab44ed773509f530d"></a>

### [`0079aa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md) → [`0079cccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079cccc.md) FUN_0079cccc

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 6件 [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`0079db1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079db1c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0079eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md) · 呼出先 6件 [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) [`0079fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fd74.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 75.86% / 新版 81.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079aa84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079aa84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079aa88"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079aa84",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079aa88",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079aaa8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0079ccdc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0079cce0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0079cd00",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079aa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md#insn-0079aa84) · [`0079aa88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md#insn-0079aa88) · [`0079aaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md#insn-0079aaa8)

~~~diff
- 0079aa84 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0079aa84 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0079aa84 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 0079aa84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079aa84 bytes f6570da9
- 0079aa88 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079aa88 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079aa88 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 0079aa88 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079aa88 bytes f44f0ea9
- 0079aaa8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079aaa8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0079aaa8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079aaa8 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fabe1e048c04d149a7247df7a240db85"></a>

### [`0079ae94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079ae94.md) → [`0079d0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d0ec.md) FUN_0079d0ec

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079acac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079acac.md) · 呼出先 14件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)
- 新版 呼出元 1件 [`0079cf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079cf04.md) · 呼出先 14件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md) [`007984f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984f4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.29% / 新版 80.29%

CFGの説明率　旧版 42.11% / 新版 40.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ae98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ae98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ae9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079ae98",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079ae9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079aea0",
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
      "0079d0f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0079d0f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0079d0f8",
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

- 旧版 [`0079ae98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079ae94.md#insn-0079ae98) · [`0079ae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079ae94.md#insn-0079ae9c) · [`0079aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079ae94.md#insn-0079aea0)

~~~diff
- 0079ae98 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079ae98 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079ae98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 0079ae98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079ae98 bytes fd7b10a9
- 0079ae9c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:110:8"]]
- 0079ae9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 0079ae9c bytes fc8b00f9
- 0079aea0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0079aea0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0079aea0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 0079aea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079aea0 bytes f85f12a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eae0fb7e1062a2802df3e38015b06d08"></a>

### [`0079b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b48c.md) → [`0079d6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d6e4.md) FUN_0079d6e4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079ddb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079ddb4.md) · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0079b628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007a000c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a000c.md) · 呼出先 4件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0079d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d880.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 69.77% / 新版 76.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b4a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0079d700"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b4ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079b4a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b4c0",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b4ec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079d74c"
      ]
    ]
  ],
  "added": [
    [
      "0079d700",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0079d718",
      "READ",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0079d744",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079d74c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079b4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b48c.md#insn-0079b4a8) · [`0079b4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b48c.md#insn-0079b4ec) · [`0079b584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b48c.md#insn-0079b584)

~~~diff
- 0079b4a8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079b4a8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0079b4a8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079b4a8 bytes a8831ff8
- 0079b4ec ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0079b4ec ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 0079b4ec bytes 41000054
- 0079b584 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079b584 ["INT_ADD", "register:40f0:8", ["const:79b584:8", "const:4:8"]]
- 0079b584 ["CALLIND", null, ["register:0:8"]]
- 0079b584 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44beabcf821f7f3f3789b25bf4316387"></a>

### [`0079b628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md) → [`0079d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d880.md) FUN_0079d880

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b48c.md) · 呼出先 9件 [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`007689e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/007689e4.md) [`0079df38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df38.md)
- 新版 呼出元 1件 [`0079d6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d6e4.md) · 呼出先 9件 [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md) [`0076aa90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076aa90.md) [`007a0190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0190.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 66.67% / 新版 52.63%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b644"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b66c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b66c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079b644",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b648",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "unmatched:0079b650",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ]
  ],
  "added": [
    [
      "0079d89c",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "0079d8a0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0079d8a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00766870"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079b644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md#insn-0079b644) · [`0079b648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md#insn-0079b648) · [`0079b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b628.md#insn-0079b650)

~~~diff
- 0079b644 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079b644 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0079b644 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079b644 bytes a8831ff8
- 0079b648 ["INT_ADD", "register:40f0:8", ["const:79b648:8", "const:4:8"]]
- 0079b648 ["CALL", null, ["callee:00854db4:8"]]
- 0079b648 bytes 03dc0294
- 0079b650 ["INT_ADD", "register:40f0:8", ["const:79b650:8", "const:4:8"]]
- 0079b650 ["CALL", null, ["ram:7647c4:8"]]
- 0079b650 bytes 5d24ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c636d7f7726517ca668624ec189c4a5"></a>

### [`0079b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md) → [`0079d9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d9f0.md) FUN_0079d9f0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df40.md) · 呼出先 6件 [`0079b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md) [`0079e068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e068.md) [`0079e06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e06c.md) [`0079e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e0ec.md) [`0079e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e0f0.md)
- 新版 呼出元 1件 [`007a0198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0198.md) · 呼出先 6件 [`0079db3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079db3c.md) [`007a02c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02c0.md) [`007a02c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02c4.md) [`007a0344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0344.md) [`007a0348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0348.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 59.62% / 新版 59.62%

CFGの説明率　旧版 27.78% / 新版 26.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b7b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b7c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b7c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079b7b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b7c0",
      "DATA",
      [
        "storage",
        "00c7b218",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0079b7c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0079da0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "0079da18",
      "DATA",
      [
        "storage",
        "00c7eb38",
        null,
        "undefined *"
      ]
    ],
    [
      "0079da18",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079b7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md#insn-0079b7b4) · [`0079b7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md#insn-0079b7c0) · [`0079b7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md#insn-0079b7c8)

~~~diff
- 0079b7b4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079b7b4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0079b7b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079b7b4 bytes a8831ff8
- 0079b7c0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079b7c0 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 0079b7c0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 0079b7c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079b7c0 bytes e80303a9
- 0079b7c8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:50:8"]]
- 0079b7c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0079b7c8 bytes e82b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-862ca4d91eebb004c3cd93f2c9bfc7c8"></a>

### [`0079b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md) → [`0079db3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079db3c.md) FUN_0079db3c

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md) · 呼出先 14件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)
- 新版 呼出元 1件 [`0079d9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d9f0.md) · 呼出先 14件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md) [`007984f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.23% / 新版 87.23%

CFGの説明率　旧版 46.90% / 新版 47.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 1件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b8e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b8e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079b8ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079b8e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b8ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079b8f0",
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
      "0079db40",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0079db44",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0079db48",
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

- 旧版 [`0079b8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md#insn-0079b8e8) · [`0079b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md#insn-0079b8ec) · [`0079b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md#insn-0079b8f0)

~~~diff
- 0079b8e8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079b8e8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079b8e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 0079b8e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079b8e8 bytes fd7b10a9
- 0079b8ec ["INT_ADD", "tmp:0:8", ["register:8:8", "const:110:8"]]
- 0079b8ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 0079b8ec bytes fc8b00f9
- 0079b8f0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0079b8f0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0079b8f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 0079b8f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079b8f0 bytes f85f12a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f21481d6c18acfae1dd94437403b7eb7"></a>

### [`0079bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md) → [`0079e134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e134.md) FUN_0079e134

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e070.md) · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) [`0079c1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007a02c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02c8.md) · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0079c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079c358.md) [`0079e44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e44c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.92% / 新版 80.92%

CFGの説明率　旧版 51.65% / 新版 52.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079bfc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0079e218"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079bf5c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079bf5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e1e8"
      ]
    ],
    [
      "unmatched:0079bf78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0079bf64"
      ]
    ],
    [
      "unmatched:0079bf80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e1e8"
      ]
    ]
  ],
  "added": [
    [
      "0079e1b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e1e8"
      ]
    ],
    [
      "0079e1d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e1bc"
      ]
    ],
    [
      "0079e1d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e1e8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079bf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md#insn-0079bf5c) · [`0079bf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md#insn-0079bf70) · [`0079bf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md#insn-0079bf78)

~~~diff
- 0079bf5c ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 0079bf5c ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 0079bf5c bytes ab0100b4
- 0079bf70 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 0079bf70 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 0079bf70 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 0079bf70 ["COPY", "tmp:1:8", ["register:4058:8"]]
- 0079bf70 bytes 29b18b9a
- 0079bf78 ["INT_NOTEQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 0079bf78 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 0079bf78 bytes 6bffffb5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b172321cfb6eee0eb245ad28631546d1"></a>

### [`0079c1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md) → [`0079e44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e44c.md) FUN_0079e44c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079bedc.md) · 呼出先 6件 [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) [`0079e1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1f0.md) [`0079e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1f4.md) [`0079e274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e274.md) [`0079e278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e278.md)
- 新版 呼出元 1件 [`0079e134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e134.md) · 呼出先 6件 [`0079e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md) [`007a0448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0448.md) [`007a044c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a044c.md) [`007a04cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a04cc.md) [`007a04d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a04d0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 56.25% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079c1f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079c1f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079c1fc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079c1f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079c1fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079c210",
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
      "0079e450",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0079e454",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0079e468",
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

- 旧版 [`0079c1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md#insn-0079c1f8) · [`0079c1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md#insn-0079c1fc) · [`0079c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md#insn-0079c210)

~~~diff
- 0079c1f8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079c1f8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079c1f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 0079c1f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079c1f8 bytes fd7b07a9
- 0079c1fc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079c1fc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079c1fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 0079c1fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079c1fc bytes f44f08a9
- 0079c210 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079c210 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0079c210 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079c210 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5440e02e98ef89eeecff6aeb5baa57b4"></a>

### [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) → [`0079e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md) FUN_0079e598

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079c1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c1f4.md) · 呼出先 15件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a1a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)
- 新版 呼出元 1件 [`0079e44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e44c.md) · 呼出先 15件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005a3cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md) [`007984f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984f4.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 96.46% / 新版 96.46%

CFGの説明率　旧版 79.38% / 新版 81.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0079e6a8",
      "incomplete_value": false,
      "site": "0079e6a8",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079c450",
      "incomplete_value": false,
      "site": "0079c450",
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
            "const:438:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0079e828",
      "incomplete_value": false,
      "site": "0079e828",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079c5d0",
      "incomplete_value": false,
      "site": "0079c5d0",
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
            "const:4b8:8"
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0079c48c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0079e6a8",
      "DATA",
      [
        "storage",
        "00c7b438",
        null,
        "undefined *"
      ]
    ],
    [
      "0079e740",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0079c4f8"
      ]
    ],
    [
      "0079e75c",
      "READ",
      [
        "storage",
        "00c7b460",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079e6a8",
      "DATA",
      [
        "storage",
        "00c7ed58",
        null,
        "undefined *"
      ]
    ],
    [
      "0079e740",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079e750"
      ]
    ],
    [
      "0079e75c",
      "READ",
      [
        "storage",
        "00c7ed80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md#insn-0079c48c) · [`0079c378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md#insn-0079c378)
- 新版 [`0079e6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md#insn-0079e6e4) · [`0079e5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md#insn-0079e5d0)

~~~diff
- 0079c48c ["COPY", "register:0:8", ["register:4040:8"]]
- 0079c48c ["INT_ADD", "register:40f0:8", ["const:79c48c:8", "const:4:8"]]
- 0079c48c ["CALLIND", null, ["register:0:8"]]
- 0079c48c bytes 00013fd6
+ 0079e6e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0079e6e4 ["INT_ADD", "register:40f0:8", ["const:79e6e4:8", "const:4:8"]]
+ 0079e6e4 ["CALLIND", null, ["register:0:8"]]
+ 0079e6e4 bytes 00013fd6
- 0079c378 ["INT_ADD", "register:40f0:8", ["const:79c378:8", "const:4:8"]]
- 0079c378 ["CALL", null, ["callee:0079f014:8"]]
+ 0079e5d0 ["INT_ADD", "register:40f0:8", ["const:79e5d0:8", "const:4:8"]]
+ 0079e5d0 ["CALL", null, ["callee:0079f014:8"]]
- 0079c378 bytes 91020094
+ 0079e5d0 bytes 91020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57743715f4ddfc954f9a203281d823c7"></a>

### [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) → [`0079eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md) FUN_0079eb30

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079e1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1f8.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md)
- 新版 呼出元 1件 [`007a0450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0450.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 94.91% / 新版 94.91%

CFGの説明率　旧版 72.06% / 新版 73.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ca9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079caa0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079cad4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079ca0c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ecb4"
      ]
    ],
    [
      "unmatched:0079ca74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ee04"
      ]
    ],
    [
      "unmatched:0079ca88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ec4c"
      ]
    ]
  ],
  "added": [
    [
      "0079ec64",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ecb4"
      ]
    ],
    [
      "0079eccc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ee04"
      ]
    ],
    [
      "0079ece0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0079ec4c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079c984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md#insn-0079c984) · [`0079ca0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md#insn-0079ca0c) · [`0079ca74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md#insn-0079ca74)
- 新版 [`0079ebdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md#insn-0079ebdc)

~~~diff
- 0079c984 ["INT_ADD", "register:40f0:8", ["const:79c984:8", "const:4:8"]]
- 0079c984 ["CALL", null, ["callee:00495f38:8"]]
+ 0079ebdc ["INT_ADD", "register:40f0:8", ["const:79ebdc:8", "const:4:8"]]
+ 0079ebdc ["CALL", null, ["callee:00495f38:8"]]
- 0079c984 bytes e1dcf397
+ 0079ebdc bytes d7dcf397
- 0079ca0c ["INT_EQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 0079ca0c ["CBRANCH", null, ["local:b22:8", "tmp:0:1"]]
- 0079ca0c bytes 8b0200b4
- 0079ca74 ["CBRANCH", null, ["local:b56:8", "register:101:1"]]
- 0079ca74 bytes c0090054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fdc8956dd3ebe6f683014d91a3a6921"></a>

### [`0079ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079ced0.md) → [`0079f128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f128.md) FUN_0079f128

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a1a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a3cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079cee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079ced0.md#insn-0079cee4) · [`0079ceec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079ced0.md#insn-0079ceec)
- 新版 [`0079f13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f128.md#insn-0079f13c) · [`0079f144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f128.md#insn-0079f144)

~~~diff
- 0079cee4 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 0079cee4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 0079f13c ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
+ 0079f13c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 0079cee4 bytes f30000b4
+ 0079f13c bytes f30000b4
- 0079ceec ["INT_ADD", "register:40f0:8", ["const:79ceec:8", "const:4:8"]]
- 0079ceec ["CALL", null, ["callee:005a3cc8:8"]]
+ 0079f144 ["INT_ADD", "register:40f0:8", ["const:79f144:8", "const:4:8"]]
+ 0079f144 ["CALL", null, ["callee:005a3cc8:8"]]
- 0079ceec bytes eb12f897
+ 0079f144 bytes e112f897
~~~


<a id="compare-9e7b1c24511cec351a8e2e5899505343"></a>

### [`0079cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079cf90.md) → [`0079f1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f1e8.md) FUN_0079f1e8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0079f20c",
      "incomplete_value": false,
      "site": "0079f210",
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
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "0079cfb4",
      "incomplete_value": false,
      "site": "0079cfb8",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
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
      "0079f210",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079f210",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079cfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079cf90.md#insn-0079cfa8) · [`0079cfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079cf90.md#insn-0079cfac) · [`0079cfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079cf90.md#insn-0079cfc4)
- 新版 [`0079f200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f1e8.md#insn-0079f200) · [`0079f204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f1e8.md#insn-0079f204) · [`0079f21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f1e8.md#insn-0079f21c)

~~~diff
- 0079cfa8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0079f200 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0079cfa8 bytes 882600d0
+ 0079f200 bytes 882600f0
- 0079cfac ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0079cfac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079cfac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079cfac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0079f204 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 0079f204 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0079f204 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0079f204 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079cfac bytes 08013591
+ 0079f204 bytes 08811991
- 0079cfc4 ["INT_ADD", "register:40f0:8", ["const:79cfc4:8", "const:4:8"]]
- 0079cfc4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f21c ["INT_ADD", "register:40f0:8", ["const:79f21c:8", "const:4:8"]]
+ 0079f21c ["CALL", null, ["callee:00c5cb00:8"]]
- 0079cfc4 bytes 87f01294
+ 0079f21c bytes 39f61294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0267b7e075c9ce8b1e4aaebe3493651"></a>

### [`0079d078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d078.md) → [`0079f2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f2d0.md) FUN_0079f2d0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0079f2f4",
      "incomplete_value": false,
      "site": "0079f2f8",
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
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "0079d09c",
      "incomplete_value": false,
      "site": "0079d0a0",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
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
      "0079f2f8",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079f2f8",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079d090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d078.md#insn-0079d090) · [`0079d094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d078.md#insn-0079d094) · [`0079d0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d078.md#insn-0079d0ac)
- 新版 [`0079f2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f2d0.md#insn-0079f2e8) · [`0079f2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f2d0.md#insn-0079f2ec) · [`0079f304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f2d0.md#insn-0079f304)

~~~diff
- 0079d090 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0079f2e8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0079d090 bytes 882600b0
+ 0079f2e8 bytes 882600f0
- 0079d094 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0079d094 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079d094 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079d094 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0079f2ec ["COPY", "tmp:0:8", ["const:660:8"]]
+ 0079f2ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0079f2ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0079f2ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079d094 bytes 08013591
+ 0079f2ec bytes 08811991
- 0079d0ac ["INT_ADD", "register:40f0:8", ["const:79d0ac:8", "const:4:8"]]
- 0079d0ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 0079f304 ["INT_ADD", "register:40f0:8", ["const:79f304:8", "const:4:8"]]
+ 0079f304 ["CALL", null, ["callee:00c5cb00:8"]]
- 0079d0ac bytes 4df01294
+ 0079f304 bytes fff51294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61f91f072d82941c17caad848e4b4b5a"></a>

### [`0079d914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d914.md) → [`0079fb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb6c.md) FUN_0079fb6c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0079fb80",
      "incomplete_value": false,
      "site": "0079fb84",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079d928",
      "incomplete_value": false,
      "site": "0079d92c",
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
            "const:18:8"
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
      "0079fb84",
      "DATA",
      [
        "storage",
        "00c7b018",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079fb84",
      "DATA",
      [
        "storage",
        "00c7e938",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079d920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d914.md#insn-0079d920) · [`0079d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d914.md#insn-0079d924) · [`0079d928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d914.md#insn-0079d928)
- 新版 [`0079fb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb6c.md#insn-0079fb78) · [`0079fb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb6c.md#insn-0079fb7c) · [`0079fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb6c.md#insn-0079fb80)

~~~diff
- 0079d920 ["INT_ADD", "register:40f0:8", ["const:79d920:8", "const:4:8"]]
- 0079d920 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0079fb78 ["INT_ADD", "register:40f0:8", ["const:79fb78:8", "const:4:8"]]
+ 0079fb78 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079d920 bytes 28ee1294
+ 0079fb78 bytes daf31294
- 0079d924 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 0079fb7c ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079d924 bytes e82600d0
+ 0079fb7c bytes e82600f0
- 0079d928 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0079d928 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079d928 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079d928 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0079fb80 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0079fb80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0079fb80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0079fb80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079d928 bytes 08610091
+ 0079fb80 bytes 08e12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab7a43fc34514aa70106a35035b8ad73"></a>

### [`0079d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d938.md) → [`0079fb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb90.md) FUN_0079fb90

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0079fb94",
      "incomplete_value": false,
      "site": "0079fb98",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079d93c",
      "incomplete_value": false,
      "site": "0079d940",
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
            "const:18:8"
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
      "0079fb98",
      "DATA",
      [
        "storage",
        "00c7b018",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079fb98",
      "DATA",
      [
        "storage",
        "00c7e938",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d938.md#insn-0079d938) · [`0079d93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d938.md#insn-0079d93c)
- 新版 [`0079fb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb90.md#insn-0079fb90) · [`0079fb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fb90.md#insn-0079fb94)

~~~diff
- 0079d938 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 0079fb90 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079d938 bytes e82600d0
+ 0079fb90 bytes e82600f0
- 0079d93c ["COPY", "tmp:0:8", ["const:18:8"]]
- 0079d93c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079d93c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079d93c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0079fb94 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0079fb94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0079fb94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0079fb94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079d93c bytes 08610091
+ 0079fb94 bytes 08e12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47559fac1ebb9c4d01e4a7ac523057ae"></a>

### [`0079d950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d950.md) → [`0079fba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba8.md) FUN_0079fba8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 50.00% / 新版 40.00%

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
      "site": "0079fbcc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0079d974",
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
      "0079fbcc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "0079fbcc",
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

- 旧版 [`0079d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d950.md#insn-0079d974) · [`0079d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d950.md#insn-0079d958) · [`0079d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d950.md#insn-0079d960)
- 新版 [`0079fbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba8.md#insn-0079fbcc) · [`0079fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba8.md#insn-0079fbb0) · [`0079fbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079fba8.md#insn-0079fbb8)

~~~diff
- 0079d974 ["INT_ADD", "register:40f0:8", ["const:79d974:8", "const:4:8"]]
- 0079d974 ["CALL", null, ["ram:47b064:8"]]
+ 0079fbcc ["INT_ADD", "register:40f0:8", ["const:79fbcc:8", "const:4:8"]]
+ 0079fbcc ["CALL", null, ["ram:47d294:8"]]
- 0079d974 bytes bc75f397
+ 0079fbcc bytes b275f397
- 0079d958 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0079d958 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 0079fbb0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0079fbb0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0079d958 bytes e1010054
+ 0079fbb0 bytes e1010054
- 0079d960 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
- 0079d960 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 0079fbb8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:4", "const:0:4"]]
+ 0079fbb8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0079d960 bytes a8010035
+ 0079fbb8 bytes a8010035
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68cd8be0bb61183a64e27c07e1cbb9e7"></a>

### [`0079dd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079dd64.md) → [`0079ffbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079ffbc.md) FUN_0079ffbc

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0079ffe0",
      "incomplete_value": false,
      "site": "0079ffe0",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079dd88",
      "incomplete_value": false,
      "site": "0079dd88",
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
            "const:98:8"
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
      "0079ffe0",
      "DATA",
      [
        "storage",
        "00c7b098",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0079ffe0",
      "DATA",
      [
        "storage",
        "00c7e9b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079dd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079dd64.md#insn-0079dd78) · [`0079dd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079dd64.md#insn-0079dd80) · [`0079dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079dd64.md#insn-0079dd84)
- 新版 [`0079ffd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079ffbc.md#insn-0079ffd0) · [`0079ffd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079ffbc.md#insn-0079ffd8) · [`0079ffdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079ffbc.md#insn-0079ffdc)

~~~diff
- 0079dd78 ["INT_ADD", "register:40f0:8", ["const:79dd78:8", "const:4:8"]]
- 0079dd78 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0079ffd0 ["INT_ADD", "register:40f0:8", ["const:79ffd0:8", "const:4:8"]]
+ 0079ffd0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079dd78 bytes 12ed1294
+ 0079ffd0 bytes c4f21294
- 0079dd80 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 0079ffd8 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079dd80 bytes e82600d0
+ 0079ffd8 bytes e82600f0
- 0079dd84 ["COPY", "tmp:0:8", ["const:98:8"]]
- 0079dd84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079dd84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079dd84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0079ffdc ["COPY", "tmp:0:8", ["const:9b8:8"]]
+ 0079ffdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0079ffdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0079ffdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079dd84 bytes 08610291
+ 0079ffdc bytes 08e12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ce0126a346f80ee94e28fb1f1bc6c14"></a>

### [`0079ddec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079ddec.md) → [`007a0044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0044.md) FUN_007a0044

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a0068",
      "incomplete_value": false,
      "site": "007a0068",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079de10",
      "incomplete_value": false,
      "site": "0079de10",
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
            "const:118:8"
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
      "007a0068",
      "DATA",
      [
        "storage",
        "00c7b118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0068",
      "DATA",
      [
        "storage",
        "00c7ea38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079de00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079ddec.md#insn-0079de00) · [`0079de08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079ddec.md#insn-0079de08) · [`0079de0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079ddec.md#insn-0079de0c)
- 新版 [`007a0058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0044.md#insn-007a0058) · [`007a0060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0044.md#insn-007a0060) · [`007a0064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0044.md#insn-007a0064)

~~~diff
- 0079de00 ["INT_ADD", "register:40f0:8", ["const:79de00:8", "const:4:8"]]
- 0079de00 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a0058 ["INT_ADD", "register:40f0:8", ["const:7a0058:8", "const:4:8"]]
+ 007a0058 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079de00 bytes f0ec1294
+ 007a0058 bytes a2f21294
- 0079de08 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 007a0060 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079de08 bytes e82600d0
+ 007a0060 bytes e82600d0
- 0079de0c ["COPY", "tmp:0:8", ["const:118:8"]]
- 0079de0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079de0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079de0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007a0064 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 007a0064 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0064 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0064 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079de0c bytes 08610491
+ 007a0064 bytes 08e12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c058b464077c2647ff2b0b3dc4faefd1"></a>

### [`0079de20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079de20.md) → [`007a0078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0078.md) FUN_007a0078

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a0084",
      "incomplete_value": false,
      "site": "007a0084",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079de2c",
      "incomplete_value": false,
      "site": "0079de2c",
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
            "const:118:8"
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
      "007a0084",
      "DATA",
      [
        "storage",
        "00c7b118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0084",
      "DATA",
      [
        "storage",
        "00c7ea38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079de24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079de20.md#insn-0079de24) · [`0079de28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079de20.md#insn-0079de28)
- 新版 [`007a007c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0078.md#insn-007a007c) · [`007a0080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0078.md#insn-007a0080)

~~~diff
- 0079de24 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a007c ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079de24 bytes e92600d0
+ 007a007c bytes e92600d0
- 0079de28 ["COPY", "tmp:0:8", ["const:118:8"]]
- 0079de28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079de28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079de28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a0080 ["COPY", "tmp:0:8", ["const:a38:8"]]
+ 007a0080 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0080 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0080 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079de28 bytes 29610491
+ 007a0080 bytes 29e12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-474dfc433de657e8b0fa444a4b9cad1a"></a>

### [`0079def0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079def0.md) → [`007a0148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0148.md) FUN_007a0148

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a016c",
      "incomplete_value": false,
      "site": "007a016c",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079df14",
      "incomplete_value": false,
      "site": "0079df14",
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
            "const:198:8"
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
      "007a016c",
      "DATA",
      [
        "storage",
        "00c7b198",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a016c",
      "DATA",
      [
        "storage",
        "00c7eab8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079def0.md#insn-0079df04) · [`0079df0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079def0.md#insn-0079df0c) · [`0079df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079def0.md#insn-0079df10)
- 新版 [`007a015c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0148.md#insn-007a015c) · [`007a0164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0148.md#insn-007a0164) · [`007a0168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0148.md#insn-007a0168)

~~~diff
- 0079df04 ["INT_ADD", "register:40f0:8", ["const:79df04:8", "const:4:8"]]
- 0079df04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a015c ["INT_ADD", "register:40f0:8", ["const:7a015c:8", "const:4:8"]]
+ 007a015c ["CALL", null, ["callee:00c5cae0:8"]]
- 0079df04 bytes afec1294
+ 007a015c bytes 61f21294
- 0079df0c ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 007a0164 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079df0c bytes e82600d0
+ 007a0164 bytes e82600d0
- 0079df10 ["COPY", "tmp:0:8", ["const:198:8"]]
- 0079df10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079df10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079df10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007a0168 ["COPY", "tmp:0:8", ["const:ab8:8"]]
+ 007a0168 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0168 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0168 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079df10 bytes 08610691
+ 007a0168 bytes 08e12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cfe12a1eedb7aa1136fa9afdc2e3cda"></a>

### [`0079df24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df24.md) → [`007a017c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a017c.md) FUN_007a017c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a0188",
      "incomplete_value": false,
      "site": "007a0188",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079df30",
      "incomplete_value": false,
      "site": "0079df30",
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
            "const:198:8"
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
      "007a0188",
      "DATA",
      [
        "storage",
        "00c7b198",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0188",
      "DATA",
      [
        "storage",
        "00c7eab8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df24.md#insn-0079df28) · [`0079df2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df24.md#insn-0079df2c)
- 新版 [`007a0180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a017c.md#insn-007a0180) · [`007a0184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a017c.md#insn-007a0184)

~~~diff
- 0079df28 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a0180 ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079df28 bytes e92600d0
+ 007a0180 bytes e92600d0
- 0079df2c ["COPY", "tmp:0:8", ["const:198:8"]]
- 0079df2c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079df2c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079df2c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a0184 ["COPY", "tmp:0:8", ["const:ab8:8"]]
+ 007a0184 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0184 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0184 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079df2c bytes 29610691
+ 007a0184 bytes 29e12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1816bffd3399bcfdbea1b2527f42f787"></a>

### [`0079df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df40.md) → [`007a0198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0198.md) FUN_007a0198

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md) [`0079b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b798.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0076b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b37c.md) [`0079d9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d9f0.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 77.78% / 新版 82.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079dfc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007a021c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007a01c0",
      "value": [
        "leaf",
        "ram:76b37c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0079df68",
      "value": [
        "leaf",
        "ram:7692d0:8"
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
      "007a01c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007692d0"
      ]
    ],
    [
      "unmatched:0079dfc4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a0234"
      ]
    ]
  ],
  "added": [
    [
      "007a01c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b37c"
      ]
    ],
    [
      "007a021c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a0234"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df40.md#insn-0079df68) · [`0079dfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079df40.md#insn-0079dfc4)
- 新版 [`007a01c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0198.md#insn-007a01c0) · [`007a021c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0198.md#insn-007a021c)

~~~diff
- 0079df68 ["INT_ADD", "register:40f0:8", ["const:79df68:8", "const:4:8"]]
- 0079df68 ["CALL", null, ["ram:7692d0:8"]]
+ 007a01c0 ["INT_ADD", "register:40f0:8", ["const:7a01c0:8", "const:4:8"]]
+ 007a01c0 ["CALL", null, ["ram:76b37c:8"]]
- 0079df68 bytes da2cff97
+ 007a01c0 bytes 6f2cff97
- 0079dfc4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0079dfc4 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 0079dfc4 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 0079dfc4 ["CBRANCH", null, ["local:b12:8", "tmp:2:1"]]
- 0079dfc4 bytes cc000054
+ 007a021c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 007a021c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
+ 007a021c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
+ 007a021c ["CBRANCH", null, ["local:b11:8", "tmp:2:1"]]
+ 007a021c bytes cc000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aad2efdf4bf54f13097b0daf7607674e"></a>

### [`0079e020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e020.md) → [`007a0278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0278.md) FUN_007a0278

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a029c",
      "incomplete_value": false,
      "site": "007a029c",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e044",
      "incomplete_value": false,
      "site": "0079e044",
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
            "const:218:8"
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
      "007a029c",
      "DATA",
      [
        "storage",
        "00c7b218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a029c",
      "DATA",
      [
        "storage",
        "00c7eb38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e020.md#insn-0079e034) · [`0079e03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e020.md#insn-0079e03c) · [`0079e040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e020.md#insn-0079e040)
- 新版 [`007a028c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0278.md#insn-007a028c) · [`007a0294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0278.md#insn-007a0294) · [`007a0298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0278.md#insn-007a0298)

~~~diff
- 0079e034 ["INT_ADD", "register:40f0:8", ["const:79e034:8", "const:4:8"]]
- 0079e034 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a028c ["INT_ADD", "register:40f0:8", ["const:7a028c:8", "const:4:8"]]
+ 007a028c ["CALL", null, ["callee:00c5cae0:8"]]
- 0079e034 bytes 63ec1294
+ 007a028c bytes 15f21294
- 0079e03c ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 007a0294 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079e03c bytes e82600b0
+ 007a0294 bytes e82600d0
- 0079e040 ["COPY", "tmp:0:8", ["const:218:8"]]
- 0079e040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079e040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079e040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007a0298 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 007a0298 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0298 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0298 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079e040 bytes 08610891
+ 007a0298 bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38fc979115f342d3de2998e768cdc38a"></a>

### [`0079e054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e054.md) → [`007a02ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02ac.md) FUN_007a02ac

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a02b8",
      "incomplete_value": false,
      "site": "007a02b8",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e060",
      "incomplete_value": false,
      "site": "0079e060",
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
            "const:218:8"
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
      "007a02b8",
      "DATA",
      [
        "storage",
        "00c7b218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a02b8",
      "DATA",
      [
        "storage",
        "00c7eb38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e054.md#insn-0079e058) · [`0079e05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e054.md#insn-0079e05c)
- 新版 [`007a02b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02ac.md#insn-007a02b0) · [`007a02b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a02ac.md#insn-007a02b4)

~~~diff
- 0079e058 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a02b0 ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079e058 bytes e92600b0
+ 007a02b0 bytes e92600d0
- 0079e05c ["COPY", "tmp:0:8", ["const:218:8"]]
- 0079e05c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079e05c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079e05c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a02b4 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 007a02b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a02b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a02b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079e05c bytes 29610891
+ 007a02b4 bytes 29e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-939eabc011b409f00d2589bdbfdb58a0"></a>

### [`0079e0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e0d8.md) → [`007a0330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0330.md) FUN_007a0330

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a033c",
      "incomplete_value": false,
      "site": "007a033c",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e0e4",
      "incomplete_value": false,
      "site": "0079e0e4",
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
            "const:2a8:8"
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
      "007a033c",
      "DATA",
      [
        "storage",
        "00c7b2a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a033c",
      "DATA",
      [
        "storage",
        "00c7ebc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e0d8.md#insn-0079e0dc) · [`0079e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e0d8.md#insn-0079e0e0)
- 新版 [`007a0334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0330.md#insn-007a0334) · [`007a0338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0330.md#insn-007a0338)

~~~diff
- 0079e0dc ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a0334 ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079e0dc bytes e92600b0
+ 007a0334 bytes e92600d0
- 0079e0e0 ["COPY", "tmp:0:8", ["const:2a8:8"]]
- 0079e0e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079e0e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079e0e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a0338 ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 007a0338 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0338 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0338 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079e0e0 bytes 29a10a91
+ 007a0338 bytes 29212f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e538ad3b7e657ffddf3b015d53c2a89b"></a>

### [`0079e1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1a8.md) → [`007a0400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0400.md) FUN_007a0400

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a0424",
      "incomplete_value": false,
      "site": "007a0424",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e1cc",
      "incomplete_value": false,
      "site": "0079e1cc",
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
            "const:328:8"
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
      "007a0424",
      "DATA",
      [
        "storage",
        "00c7b328",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0424",
      "DATA",
      [
        "storage",
        "00c7ec48",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1a8.md#insn-0079e1bc) · [`0079e1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1a8.md#insn-0079e1c4) · [`0079e1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1a8.md#insn-0079e1c8)
- 新版 [`007a0414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0400.md#insn-007a0414) · [`007a041c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0400.md#insn-007a041c) · [`007a0420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0400.md#insn-007a0420)

~~~diff
- 0079e1bc ["INT_ADD", "register:40f0:8", ["const:79e1bc:8", "const:4:8"]]
- 0079e1bc ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a0414 ["INT_ADD", "register:40f0:8", ["const:7a0414:8", "const:4:8"]]
+ 007a0414 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079e1bc bytes 01ec1294
+ 007a0414 bytes b3f11294
- 0079e1c4 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 007a041c ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079e1c4 bytes e82600b0
+ 007a041c bytes e82600d0
- 0079e1c8 ["COPY", "tmp:0:8", ["const:328:8"]]
- 0079e1c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079e1c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079e1c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007a0420 ["COPY", "tmp:0:8", ["const:c48:8"]]
+ 007a0420 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0420 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0420 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079e1c8 bytes 08a10c91
+ 007a0420 bytes 08213191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57541c688a2d726c55bc507136505191"></a>

### [`0079e1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1dc.md) → [`007a0434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0434.md) FUN_007a0434

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a0440",
      "incomplete_value": false,
      "site": "007a0440",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e1e8",
      "incomplete_value": false,
      "site": "0079e1e8",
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
            "const:328:8"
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
      "007a0440",
      "DATA",
      [
        "storage",
        "00c7b328",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0440",
      "DATA",
      [
        "storage",
        "00c7ec48",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1dc.md#insn-0079e1e0) · [`0079e1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e1dc.md#insn-0079e1e4)
- 新版 [`007a0438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0434.md#insn-007a0438) · [`007a043c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0434.md#insn-007a043c)

~~~diff
- 0079e1e0 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a0438 ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079e1e0 bytes e92600b0
+ 007a0438 bytes e92600d0
- 0079e1e4 ["COPY", "tmp:0:8", ["const:328:8"]]
- 0079e1e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079e1e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079e1e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a043c ["COPY", "tmp:0:8", ["const:c48:8"]]
+ 007a043c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a043c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a043c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079e1e4 bytes 29a10c91
+ 007a043c bytes 29213191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c30e78a0ab746a93b6f82203f07dcf65"></a>

### [`0079e260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e260.md) → [`007a04b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a04b8.md) FUN_007a04b8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "007a04c4",
      "incomplete_value": false,
      "site": "007a04c4",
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
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079e26c",
      "incomplete_value": false,
      "site": "0079e26c",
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
      "007a04c4",
      "DATA",
      [
        "storage",
        "00c7b3b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a04c4",
      "DATA",
      [
        "storage",
        "00c7ecd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e260.md#insn-0079e264) · [`0079e268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e260.md#insn-0079e268)
- 新版 [`007a04bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a04b8.md#insn-007a04bc) · [`007a04c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a04b8.md#insn-007a04c0)

~~~diff
- 0079e264 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a04bc ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079e264 bytes e92600b0
+ 007a04bc bytes e92600d0
- 0079e268 ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 0079e268 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079e268 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079e268 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a04c0 ["COPY", "tmp:0:8", ["const:cd8:8"]]
+ 007a04c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a04c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a04c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079e268 bytes 29e10e91
+ 007a04c0 bytes 29613391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6efeeedf051470c672f94c16b0bd29e2"></a>

### [`0079e328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e328.md) → [`007a0580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0580.md) FUN_007a0580

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0079e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 4.76% / 新版 4.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e354"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e368"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e398"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079e354",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079e358",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:0079e368",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "007a05ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "007a05b0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "007a05c0",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e328.md#insn-0079e354) · [`0079e358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e328.md#insn-0079e358) · [`0079e368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e328.md#insn-0079e368)

~~~diff
- 0079e354 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 0079e354 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0079e354 bytes e80700f9
- 0079e358 ["INT_ADD", "register:40f0:8", ["const:79e358:8", "const:4:8"]]
- 0079e358 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079e358 bytes 9aeb1294
- 0079e368 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0079e368 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0079e368 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4516ac136894c6ccfdc124cb3bbd7a7e"></a>

### [`0079e5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e5bc.md) → [`007a0814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0814.md) FUN_007a0814

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change` · `reordered`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 65.96% / 新版 65.96%

CFGの説明率　旧版 5.26% / 新版 2.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e5bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e5bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e5c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079e5bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079e5c0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079e5c4",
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
      "007a0814",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a0818",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a081c",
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

- 旧版 [`0079e5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e5bc.md#insn-0079e5bc) · [`0079e5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e5bc.md#insn-0079e5c0) · [`0079e5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e5bc.md#insn-0079e5c4)

~~~diff
- 0079e5bc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079e5bc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079e5bc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 0079e5bc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0079e5bc bytes fd7bbda9
- 0079e5c0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 0079e5c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 0079e5c0 bytes f50b00f9
- 0079e5c4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079e5c4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079e5c4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079e5c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079e5c4 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-063a12815b5578f0a73c6e4c391616f9"></a>

### [`0079e8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e8d4.md) → [`007a0b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0b2c.md) FUN_007a0b2c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 59.68% / 新版 59.68%

CFGの説明率　旧版 2.27% / 新版 4.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e8d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e8d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079e8dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079e8d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079e8dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079e8e0",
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
      "007a0b30",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a0b34",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a0b38",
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

- 旧版 [`0079e8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e8d4.md#insn-0079e8d8) · [`0079e8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e8d4.md#insn-0079e8dc) · [`0079e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079e8d4.md#insn-0079e8e0)

~~~diff
- 0079e8d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079e8d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079e8d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079e8d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079e8d8 bytes fd7b02a9
- 0079e8dc ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0079e8dc ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0079e8dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 0079e8dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079e8dc bytes f65703a9
- 0079e8e0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079e8e0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079e8e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 0079e8e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079e8e0 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32b29f3560017a03d9b18bc085556bf3"></a>

### [`0079eb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb08.md) → [`007a0d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0d60.md) FUN_007a0d60

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007a0d8c",
      "incomplete_value": false,
      "site": "007a0d8c",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079eb34",
      "incomplete_value": false,
      "site": "0079eb34",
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
            "const:4b8:8"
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
      "007a0d8c",
      "DATA",
      [
        "storage",
        "00c7b4b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0d8c",
      "DATA",
      [
        "storage",
        "00c7edd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079eb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb08.md#insn-0079eb1c) · [`0079eb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb08.md#insn-0079eb28) · [`0079eb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb08.md#insn-0079eb2c)
- 新版 [`007a0d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0d60.md#insn-007a0d74) · [`007a0d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0d60.md#insn-007a0d80) · [`007a0d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0d60.md#insn-007a0d84)

~~~diff
- 0079eb1c ["INT_ADD", "register:40f0:8", ["const:79eb1c:8", "const:4:8"]]
- 0079eb1c ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a0d74 ["INT_ADD", "register:40f0:8", ["const:7a0d74:8", "const:4:8"]]
+ 007a0d74 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079eb1c bytes a9e91294
+ 007a0d74 bytes 5bef1294
- 0079eb28 ["COPY", "register:4040:8", ["const:c7b000:8"]]
+ 007a0d80 ["COPY", "register:4040:8", ["const:c7e000:8"]]
- 0079eb28 bytes e82600b0
+ 007a0d80 bytes e82600d0
- 0079eb2c ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 0079eb2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0079eb2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0079eb2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007a0d84 ["COPY", "tmp:0:8", ["const:dd8:8"]]
+ 007a0d84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0d84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007a0d84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0079eb2c bytes 08e11291
+ 007a0d84 bytes 08613791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-086e79e65690585d5129fa16e9ccd2a0"></a>

### [`0079eb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb90.md) → [`007a0de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0de8.md) FUN_007a0de8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007a0e04",
      "incomplete_value": false,
      "site": "007a0e04",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079ebac",
      "incomplete_value": false,
      "site": "0079ebac",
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
            "const:4b8:8"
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
      "007a0e04",
      "DATA",
      [
        "storage",
        "00c7b4b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a0e04",
      "DATA",
      [
        "storage",
        "00c7edd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb90.md#insn-0079eba4) · [`0079eba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb90.md#insn-0079eba8) · [`0079ebcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079eb90.md#insn-0079ebcc)
- 新版 [`007a0dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0de8.md#insn-007a0dfc) · [`007a0e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0de8.md#insn-007a0e00) · [`007a0e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0de8.md#insn-007a0e24)

~~~diff
- 0079eba4 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a0dfc ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079eba4 bytes e92600b0
+ 007a0dfc bytes e92600d0
- 0079eba8 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 0079eba8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0079eba8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0079eba8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007a0e00 ["COPY", "tmp:0:8", ["const:dd8:8"]]
+ 007a0e00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0e00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007a0e00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0079eba8 bytes 29e11291
+ 007a0e00 bytes 29613791
- 0079ebcc ["COPY", "register:0:8", ["register:4048:8"]]
- 0079ebcc ["INT_ADD", "register:40f0:8", ["const:79ebcc:8", "const:4:8"]]
- 0079ebcc ["CALLIND", null, ["register:0:8"]]
+ 007a0e24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 007a0e24 ["INT_ADD", "register:40f0:8", ["const:7a0e24:8", "const:4:8"]]
+ 007a0e24 ["CALLIND", null, ["register:0:8"]]
- 0079ebcc bytes 20013fd6
+ 007a0e24 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41087cf06de4198cb4c58d8d21122dbf"></a>

### [`0079ec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ec3c.md) → [`007a0e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0e94.md) FUN_007a0e94

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`0079c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c340.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0079e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079e598.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079ec78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ec3c.md#insn-0079ec78)
- 新版 [`007a0ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0e94.md#insn-007a0ed0)

~~~diff
- 0079ec78 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079ec78 ["INT_ADD", "register:40f0:8", ["const:79ec78:8", "const:4:8"]]
- 0079ec78 ["CALLIND", null, ["register:0:8"]]
+ 007a0ed0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007a0ed0 ["INT_ADD", "register:40f0:8", ["const:7a0ed0:8", "const:4:8"]]
+ 007a0ed0 ["CALLIND", null, ["register:0:8"]]
- 0079ec78 bytes 00013fd6
+ 007a0ed0 bytes 00013fd6
~~~


<a id="compare-dd063020527832f60a5853d724ad51f6"></a>

### [`0079ecd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ecd4.md) → [`007a0f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a0/007a0f2c.md) FUN_007a0f2c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079ae94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079ae94.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0079d0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079d0ec.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.22% / 新版 79.22%

CFGの説明率　旧版 43.75% / 新版 38.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ecd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ecd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079ecdc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079ecd8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079ecdc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079ece0",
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
      "007a0f30",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "007a0f34",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a0f38",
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

- 旧版 [`0079ecd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ecd4.md#insn-0079ecd8) · [`0079ecdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ecd4.md#insn-0079ecdc) · [`0079ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079e/0079ecd4.md#insn-0079ece0)

~~~diff
- 0079ecd8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079ecd8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079ecd8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0079ecd8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079ecd8 bytes fd7b01a9
- 0079ecdc ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0079ecdc ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0079ecdc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079ecdc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079ecdc bytes f85f02a9
- 0079ece0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0079ece0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0079ece0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 0079ece0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079ece0 bytes f65703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7a264195c3adf589b7691f204913492"></a>

### [`0079f070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f070.md) → [`007a12c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a12c8.md) FUN_007a12c8

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 73.08% / 新版 73.08%

CFGの説明率　旧版 33.33% / 新版 31.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f070"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f070"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f074"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079f070",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079f074",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079f078",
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
      "007a12c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a12cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a12d0",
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

- 旧版 [`0079f070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f070.md#insn-0079f070) · [`0079f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f070.md#insn-0079f074) · [`0079f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f070.md#insn-0079f078)

~~~diff
- 0079f070 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079f070 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079f070 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 0079f070 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0079f070 bytes fd7bbda9
- 0079f074 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 0079f074 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 0079f074 bytes f50b00f9
- 0079f078 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079f078 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079f078 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079f078 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079f078 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74fc0a8f793e81179a13cc8dcf72adf6"></a>

### [`0079f49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f49c.md) → [`007a16f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a16f4.md) FUN_007a16f4

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 50.00% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f4c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007a1720"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007a1704",
      "incomplete_value": false,
      "site": "007a1708",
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
      "unmatched:0079f4c8",
      "DATA",
      [
        "storage",
        "00c7b5b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a1720",
      "DATA",
      [
        "storage",
        "00c7eed8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f49c.md#insn-0079f4b0) · [`0079f4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f49c.md#insn-0079f4c8)
- 新版 [`007a1708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a16f4.md#insn-007a1708) · [`007a1720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a16f4.md#insn-007a1720)

~~~diff
- 0079f4b0 ["INT_ADD", "register:40f0:8", ["const:79f4b0:8", "const:4:8"]]
- 0079f4b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007a1708 ["INT_ADD", "register:40f0:8", ["const:7a1708:8", "const:4:8"]]
+ 007a1708 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079f4b0 bytes 44e71294
+ 007a1708 bytes f6ec1294
- 0079f4c8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0079f4c8 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 0079f4c8 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 0079f4c8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079f4c8 bytes 280401f8
+ 007a1720 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 007a1720 ["COPY", "tmp:1:8", ["register:4008:8"]]
+ 007a1720 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
+ 007a1720 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
+ 007a1720 bytes 280401f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d36bb4d77c941c8c245f19eeaa64c45f"></a>

### [`0079f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f524.md) → [`007a177c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a177c.md) FUN_007a177c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment

命令の説明率　旧版 65.52% / 新版 65.52%

CFGの説明率　旧版 42.86% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `store_value` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007a1798",
      "incomplete_value": false,
      "site": "007a1798",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079f540",
      "incomplete_value": false,
      "site": "0079f540",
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
            "const:5b8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f550"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007a17a8"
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
      "007a1798",
      "DATA",
      [
        "storage",
        "00c7b5b8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0079f550",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a17d4"
      ]
    ],
    [
      "unmatched:0079f58c",
      "READ",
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
      "007a1798",
      "DATA",
      [
        "storage",
        "00c7eed8",
        null,
        "undefined *"
      ]
    ],
    [
      "007a17a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a17d4"
      ]
    ],
    [
      "007a17e4",
      "READ",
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

- 旧版 [`0079f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f524.md#insn-0079f550) · [`0079f538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f524.md#insn-0079f538)
- 新版 [`007a17a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a177c.md#insn-007a17a8) · [`007a1790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a177c.md#insn-007a1790)

~~~diff
- 0079f550 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 0079f550 bytes 60010054
+ 007a17a8 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
+ 007a17a8 bytes 60010054
- 0079f538 ["COPY", "register:4048:8", ["const:c7b000:8"]]
+ 007a1790 ["COPY", "register:4048:8", ["const:c7e000:8"]]
- 0079f538 bytes e9260090
+ 007a1790 bytes e92600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e53be4aefc3e5617b3ac4e5a6105cee"></a>

### [`0079f668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f668.md) → [`007a18c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a18c0.md) FUN_007a18c0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0079b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079b/0079b8e4.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0079db3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079d/0079db3c.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.61% / 新版 89.61%

CFGの説明率　旧版 31.25% / 新版 26.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f694"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f6a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007a18ec"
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
      "unmatched:0079f694",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079f698",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:0079f6a8",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "007a18ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "007a18f0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "007a1900",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079f694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f668.md#insn-0079f694) · [`0079f698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f668.md#insn-0079f698) · [`0079f6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f668.md#insn-0079f6a8)

~~~diff
- 0079f694 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 0079f694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0079f694 bytes e80700f9
- 0079f698 ["INT_ADD", "register:40f0:8", ["const:79f698:8", "const:4:8"]]
- 0079f698 ["CALL", null, ["callee:00c5cae0:8"]]
- 0079f698 bytes cae61294
- 0079f6a8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0079f6a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0079f6a8 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b71d9f3070c4d9107bb8a3c36adcca10"></a>

### [`0079f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f8fc.md) → [`007a1b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a1b54.md) FUN_007a1b54

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.47% / 新版 74.47%

CFGの説明率　旧版 23.53% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f8fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f8fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079f900"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079f8fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079f900",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079f904",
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
      "007a1b54",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a1b58",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a1b5c",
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

- 旧版 [`0079f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f8fc.md#insn-0079f8fc) · [`0079f900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f8fc.md#insn-0079f900) · [`0079f904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079f8fc.md#insn-0079f904)

~~~diff
- 0079f8fc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079f8fc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079f8fc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 0079f8fc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0079f8fc bytes fd7bbda9
- 0079f900 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 0079f900 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 0079f900 bytes f50b00f9
- 0079f904 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079f904 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079f904 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079f904 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079f904 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25137ad96954dce200bec5359dcb7a9f"></a>

### [`0079fa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fa04.md) → [`007a1c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a1/007a1c5c.md) FUN_007a1c5c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 65.38% / 新版 65.38%

CFGの説明率　旧版 22.73% / 新版 23.81%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fa04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fa04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fa08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079fa04",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079fa08",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0079fa0c",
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
      "007a1c5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a1c60",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a1c64",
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

- 旧版 [`0079fa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fa04.md#insn-0079fa04) · [`0079fa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fa04.md#insn-0079fa08) · [`0079fa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fa04.md#insn-0079fa0c)

~~~diff
- 0079fa04 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0079fa04 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0079fa04 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 0079fa04 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0079fa04 bytes fd7bbda9
- 0079fa08 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 0079fa08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 0079fa08 bytes f50b00f9
- 0079fa0c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0079fa0c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0079fa0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0079fa0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0079fa0c bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-013ca14aac6443a97604b142c3e16f3c"></a>

### [`0079fda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fda8.md) → [`007a2000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2000.md) FUN_007a2000

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 66.67% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007a200c",
      "incomplete_value": false,
      "site": "007a2018",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0079fdb4",
      "incomplete_value": false,
      "site": "0079fdc0",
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
            "const:6b8:8"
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
      "007a2018",
      "DATA",
      [
        "storage",
        "00c7b6b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007a2018",
      "DATA",
      [
        "storage",
        "00c7efd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079fdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fda8.md#insn-0079fdb0) · [`0079fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fda8.md#insn-0079fdb4) · [`0079fdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fda8.md#insn-0079fdc4)
- 新版 [`007a2008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2000.md#insn-007a2008) · [`007a200c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2000.md#insn-007a200c) · [`007a201c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2000.md#insn-007a201c)

~~~diff
- 0079fdb0 ["COPY", "register:4050:8", ["const:c7b000:8"]]
+ 007a2008 ["COPY", "register:4050:8", ["const:c7e000:8"]]
- 0079fdb0 bytes ea260090
+ 007a2008 bytes ea260090
- 0079fdb4 ["COPY", "tmp:0:8", ["const:6b8:8"]]
- 0079fdb4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0079fdb4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0079fdb4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 007a200c ["COPY", "tmp:0:8", ["const:fd8:8"]]
+ 007a200c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 007a200c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 007a200c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0079fdb4 bytes 4ae11a91
+ 007a200c bytes 4a613f91
- 0079fdc4 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
+ 007a201c ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
- 0079fdc4 bytes 80000054
+ 007a201c bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e774f5279c8c7806c7a7061a525aaff"></a>

### [`0079fe48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fe48.md) → [`007a20a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a20a0.md) FUN_007a20a0

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 86.21% / 新版 86.21%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fe84"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007a20dc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fea8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007a20cc",
      "DATA",
      [
        "storage",
        "00c7b6b8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0079fe84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a20f4"
      ]
    ],
    [
      "unmatched:0079fea8",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "007a20cc",
      "DATA",
      [
        "storage",
        "00c7efd8",
        null,
        "undefined *"
      ]
    ],
    [
      "007a20dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a20f4"
      ]
    ],
    [
      "007a2100",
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

- 旧版 [`0079fe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fe48.md#insn-0079fe84) · [`0079fea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fe48.md#insn-0079fea8)
- 新版 [`007a20dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a20a0.md#insn-007a20dc)

~~~diff
- 0079fe84 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 0079fe84 bytes c0000054
- 0079fea8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0079fea8 ["INT_ADD", "register:40f0:8", ["const:79fea8:8", "const:4:8"]]
- 0079fea8 ["CALLIND", null, ["register:0:8"]]
- 0079fea8 bytes 00013fd6
+ 007a20dc ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
+ 007a20dc bytes c0000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bee2accff05907321706cb09cdd4a22"></a>

### [`0079fed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fed0.md) → [`007a2128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2128.md) FUN_007a2128

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.86% / 新版 75.86%

CFGの説明率　旧版 28.57% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 3件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0079feec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007a2144"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0079fef0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0079feec",
      "DATA",
      [
        "storage",
        "00c7b6b8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0079fef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2170"
      ]
    ],
    [
      "unmatched:0079fefc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2180"
      ]
    ]
  ],
  "added": [
    [
      "007a2144",
      "DATA",
      [
        "storage",
        "00c7efd8",
        null,
        "undefined *"
      ]
    ],
    [
      "007a2148",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2170"
      ]
    ],
    [
      "007a2154",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2180"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0079feec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fed0.md#insn-0079feec) · [`0079fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fed0.md#insn-0079fef0) · [`0079fefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079fed0.md#insn-0079fefc)

~~~diff
- 0079feec ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0079feec ["COPY", "tmp:1:8", ["register:4008:8"]]
- 0079feec ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 0079feec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0079feec bytes 290401f8
- 0079fef0 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 0079fef0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0079fef0 bytes 480100b4
- 0079fefc ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 0079fefc bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4c1917d38acbb645c72ef7d0917c8de"></a>

### [`0079ffcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079ffcc.md) → [`007a2224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2224.md) FUN_007a2224

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0079ffe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079f/0079ffcc.md#insn-0079ffe8)
- 新版 [`007a2240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2224.md#insn-007a2240)

~~~diff
- 0079ffe8 ["INT_ADD", "register:40f0:8", ["const:79ffe8:8", "const:4:8"]]
- 0079ffe8 ["CALL", null, ["callee:0045c314:8"]]
+ 007a2240 ["INT_ADD", "register:40f0:8", ["const:7a2240:8", "const:4:8"]]
+ 007a2240 ["CALL", null, ["callee:0045c314:8"]]
- 0079ffe8 bytes 3fe8f297
+ 007a2240 bytes 35e8f297
~~~


<a id="compare-8e5553c3413a6c8259d38f92e3946b45"></a>

### [`007a0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0014.md) → [`007a226c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a226c.md) _INIT_142

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 80.79% / 新版 80.79%

CFGの説明率　旧版 42.22% / 新版 51.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a0018"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a0018"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a001c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a0018",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a001c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a0020",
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
      "007a2270",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "007a2274",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007a2278",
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

- 旧版 [`007a0018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0014.md#insn-007a0018) · [`007a001c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0014.md#insn-007a001c) · [`007a0020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0014.md#insn-007a0020)

~~~diff
- 007a0018 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007a0018 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007a0018 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 007a0018 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a0018 bytes fd7b0fa9
- 007a001c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 007a001c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007a001c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 007a001c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a001c bytes fc5710a9
- 007a0020 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007a0020 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007a0020 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 007a0020 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a0020 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fe9c570bb6a9499eae11a5116922db9"></a>

### [`007a03a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03a4.md) → [`007a25fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a25fc.md) FUN_007a25fc

採用 · 移動量 `+0x2258` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `compiler_shape_candidate`

- 旧版 呼出元 2件 [`00797e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797e70.md) [`00799290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/00799290.md) · 呼出先 0件 
- 新版 呼出元 2件 [`0079a0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a0c8.md) [`0079b4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b4e8.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-d6a187d4f60551d4c11ec181c1a8748c"></a>

### [`007a03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md) → [`007a2614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2614.md) FUN_007a2614

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00797fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fb8.md) · 呼出先 5件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md) [`004815b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004815b0.md)
- 新版 呼出元 1件 [`0079a210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a210.md) · 呼出先 5件 [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) [`004836c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004836c8.md) [`004837e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004837e0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 28.00% / 新版 29.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007a048c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007a2660"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "007a0434",
      "incomplete_value": true,
      "site": "007a0438",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007a26e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a271c"
      ]
    ],
    [
      "unmatched:007a048c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2670"
      ]
    ]
  ],
  "added": [
    [
      "007a2660",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a271c"
      ]
    ],
    [
      "007a26e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a2670"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a0438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md#insn-007a0438) · [`007a048c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md#insn-007a048c) · [`007a04a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a03bc.md#insn-007a04a4)
- 新版 [`007a2690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2614.md#insn-007a2690) · [`007a26fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2614.md#insn-007a26fc)

~~~diff
- 007a0438 ["INT_ADD", "register:40f0:8", ["const:7a0438:8", "const:4:8"]]
- 007a0438 ["CALL", null, ["callee:004833c8:8"]]
+ 007a2690 ["INT_ADD", "register:40f0:8", ["const:7a2690:8", "const:4:8"]]
+ 007a2690 ["CALL", null, ["callee:004833c8:8"]]
- 007a0438 bytes 5883f397
+ 007a2690 bytes 4e83f397
- 007a048c ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 007a048c bytes 60fcff54
- 007a04a4 ["INT_ADD", "register:40f0:8", ["const:7a04a4:8", "const:4:8"]]
- 007a04a4 ["CALL", null, ["callee:004833c8:8"]]
+ 007a26fc ["INT_ADD", "register:40f0:8", ["const:7a26fc:8", "const:4:8"]]
+ 007a26fc ["CALL", null, ["callee:004833c8:8"]]
- 007a04a4 bytes 3d83f397
+ 007a26fc bytes 3383f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51fb1f0256b0bc27498e74a4e28b4773"></a>

### [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) → [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) FUN_007a2800

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00797fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/00797fc0.md) · 呼出先 17件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md)
- 新版 呼出元 1件 [`0079a218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079a/0079a218.md) · 呼出先 17件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482d6c.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 94.09% / 新版 94.09%

CFGの説明率　旧版 79.31% / 新版 82.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a05ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a05ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a05b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a05ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a05b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a05b4",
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
      "007a2804",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "007a2808",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "007a280c",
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

- 旧版 [`007a05ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md#insn-007a05ac) · [`007a05b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md#insn-007a05b0) · [`007a05b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md#insn-007a05b4)

~~~diff
- 007a05ac ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007a05ac ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007a05ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 007a05ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a05ac bytes fd7b0fa9
- 007a05b0 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 007a05b0 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 007a05b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 007a05b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a05b0 bytes fc6f10a9
- 007a05b4 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 007a05b4 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 007a05b4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 007a05b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a05b4 bytes fa6711a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7753317fcb2b6142b98a9d8be615ffc"></a>

### [`007a2024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md) → [`007a427c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md) FUN_007a427c

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`007a1e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1e44.md) [`007a21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a21b8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`007a409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a409c.md) [`007a4410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a4410.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "007a4288",
      "incomplete_value": false,
      "site": "007a428c",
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
      "definition_site": "007a2030",
      "incomplete_value": false,
      "site": "007a2034",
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
      "007a4288",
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
      "007a4288",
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

- 旧版 [`007a2034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md#insn-007a2034) · [`007a202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md#insn-007a202c) · [`007a2030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2024.md#insn-007a2030)
- 新版 [`007a428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md#insn-007a428c) · [`007a4284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md#insn-007a4284) · [`007a4288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a427c.md#insn-007a4288)

~~~diff
- 007a2034 ["INT_ADD", "register:40f0:8", ["const:7a2034:8", "const:4:8"]]
- 007a2034 ["CALL", null, ["callee:0043dd18:8"]]
+ 007a428c ["INT_ADD", "register:40f0:8", ["const:7a428c:8", "const:4:8"]]
+ 007a428c ["CALL", null, ["callee:0043dd18:8"]]
- 007a2034 bytes ad66f297
+ 007a428c bytes a366f297
- 007a202c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 007a4284 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 007a202c bytes a0d8ffb0
+ 007a4284 bytes a0d8ff90
- 007a2030 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 007a2030 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 007a2030 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 007a2030 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 007a4288 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 007a4288 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 007a4288 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 007a4288 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 007a2030 bytes 001c3f91
+ 007a4288 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d10aa276778dd8770862af8c1ceb39bc"></a>

### [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) → [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) FUN_007a47d0

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 19件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md)
- 新版 呼出元 2件 [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 19件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.19% / 新版 88.19%

CFGの説明率　旧版 50.91% / 新版 49.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `store_condition` 9件, `unresolved_branch_alignment` 20件, `unresolved_call_alignment` 19件, `unresolved_store_alignment` 54件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a2c1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a2c3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a2c8c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007a4de8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007a37d8"
      ]
    ],
    [
      "007a4e70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007a2c24"
      ]
    ],
    [
      "unmatched:007a2c1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x108]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007a4de8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a5a30"
      ]
    ],
    [
      "007a4e70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a4e7c"
      ]
    ],
    [
      "007a4e74",
      "WRITE",
      [
        "storage",
        "Stack[-0x108]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a2c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md#insn-007a2c1c) · [`007a2c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md#insn-007a2c3c) · [`007a2c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md#insn-007a2c8c)

~~~diff
- 007a2c1c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:418:8"]]
- 007a2c1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 007a2c1c bytes e00f02f9
- 007a2c3c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 007a2c3c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 007a2c3c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a2c3c bytes a0831df8
- 007a2c8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:48:8"]]
- 007a2c8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a2c8c bytes 2081843c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b45562ed6a20a4de1238a42845dcb153"></a>

### [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md) → [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md) FUN_007a5d44

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 8件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a3c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md) [`007a4750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md) [`007a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md) [`007a669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 8件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) [`007a5ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5ed4.md) [`007a69a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a6/007a69a8.md) [`007a7a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a7/007a7a0c.md) [`007a88f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a8/007a88f4.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 42.86% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3b00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3b00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3b10"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a3b00",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a3b10",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a3b54",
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
      "007a5d58",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007a5d68",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "007a5dac",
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

- 旧版 [`007a3b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md#insn-007a3b00) · [`007a3b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md#insn-007a3b10) · [`007a3b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md#insn-007a3b54)

~~~diff
- 007a3b00 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007a3b00 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007a3b00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 007a3b00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a3b00 bytes f44f0ba9
- 007a3b10 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007a3b10 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007a3b10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a3b10 bytes a8831ff8
- 007a3b54 ["COPY", "tmp:0:8", ["register:8:8"]]
- 007a3b54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a3b54 bytes e003803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d413dab06bc678b4f603a7628ec29e08"></a>

### [`007a3c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md) → [`007a5ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5ed4.md) FUN_007a5ed4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a88a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 2件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) [`007aab00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007aa/007aab00.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.22% / 新版 82.22%

CFGの説明率　旧版 51.05% / 新版 51.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 9件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 42件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3c8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3c8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a3ca8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a3c8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a3ca8",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a3cac",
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
      "007a5ee4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007a5f00",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "007a5f04",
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

- 旧版 [`007a3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md#insn-007a3c8c) · [`007a3ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md#insn-007a3ca8) · [`007a3cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md#insn-007a3cac)

~~~diff
- 007a3c8c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007a3c8c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007a3c8c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 007a3c8c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a3c8c bytes f44f04a9
- 007a3ca8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007a3ca8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007a3ca8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a3ca8 bytes a8831ff8
- 007a3cac ["COPY", "tmp:0:8", ["register:4008:8"]]
- 007a3cac ["COPY", "tmp:1:8", ["register:4000:8"]]
- 007a3cac ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 007a3cac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a3cac bytes a1833ea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-245035331763e6c307b894c5730789df"></a>

### [`007a4750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md) → [`007a69a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a6/007a69a8.md) FUN_007a69a8

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 1件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 94.15% / 新版 94.15%

CFGの説明率　旧版 77.15% / 新版 76.30%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 19件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a4a24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a4a5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a4a6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a4a24",
      "WRITE",
      [
        "storage",
        "Stack[-0x490]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a4a30",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007a6ca0"
      ]
    ],
    [
      "unmatched:007a4a34",
      "READ",
      [
        "storage",
        "Stack[-0x488]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007a6c7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x490]",
        null,
        null
      ]
    ],
    [
      "007a6c88",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007a6ca0"
      ]
    ],
    [
      "007a6c9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007a7704"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a4a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md#insn-007a4a24) · [`007a4a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md#insn-007a4a5c) · [`007a4a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a4/007a4750.md#insn-007a4a6c)

~~~diff
- 007a4a24 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 007a4a24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 007a4a24 bytes fb0b00f9
- 007a4a5c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:130:8"]]
- 007a4a5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a4a5c bytes e04f803d
- 007a4a6c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:170:8"]]
- 007a4a6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007a4a6c bytes e8bb00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e7f7de9b63c695403ffd32bb1072480"></a>

### [`007a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md) → [`007a7a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a7/007a7a0c.md) FUN_007a7a0c

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a88a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md) [`007a93e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a9/007a93e0.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 3件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) [`007aab00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007aa/007aab00.md) [`007ab638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ab/007ab638.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.67% / 新版 90.67%

CFGの説明率　旧版 59.75% / 新版 60.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 15件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 21件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a58c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a58c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a5a00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a58c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x108]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a58c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a58cc",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007a7b34"
      ]
    ]
  ],
  "added": [
    [
      "007a7b1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x108]",
        null,
        null
      ]
    ],
    [
      "007a7b20",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ],
    [
      "007a7b24",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007a7b34"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a58c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md#insn-007a58c4) · [`007a58c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md#insn-007a58c8) · [`007a5a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a5/007a57b4.md#insn-007a5a00)

~~~diff
- 007a58c4 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 007a58c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:58:8"]]
- 007a58c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a58c4 bytes 2a8105f8
- 007a58c8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:48:8"]]
- 007a58c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a58c8 bytes 2081843c
- 007a5a00 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007a5a00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:58:8"]]
- 007a5a00 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a5a00 bytes 098105f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b25d82918b3fe5461798bb38c7a62ab"></a>

### [`007a650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a650c.md) → [`007a8764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a8/007a8764.md) FUN_007a8764

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 33.33% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 5件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 20件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a657c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a6580"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a6594"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a657c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a6594",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a65a8",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007a87d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "007a87ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "007a8800",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a650c.md#insn-007a657c) · [`007a6580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a650c.md#insn-007a6580) · [`007a6594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a650c.md#insn-007a6594)

~~~diff
- 007a657c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007a657c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 007a657c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a657c bytes a9831ef8
- 007a6580 ["COPY", "tmp:0:8", ["register:40c8:8"]]
- 007a6580 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a6580 bytes 2003803d
- 007a6594 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:50:8"]]
- 007a6594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:8"]]
- 007a6594 bytes eb2b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60b0556c9ee25da403fe45443a2de3eb"></a>

### [`007a669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md) → [`007a88f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a8/007a88f4.md) FUN_007a88f4

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 1件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.00% / 新版 89.00%

CFGの説明率　旧版 67.10% / 新版 67.76%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 5件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 50件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a66e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a66f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a66f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a66e4",
      "WRITE",
      [
        "storage",
        "Stack[-0xc0]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a66f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x738]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a66f4",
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
      "007a893c",
      "WRITE",
      [
        "storage",
        "Stack[-0xc0]",
        null,
        null
      ]
    ],
    [
      "007a8948",
      "WRITE",
      [
        "storage",
        "Stack[-0x738]",
        null,
        null
      ]
    ],
    [
      "007a894c",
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

- 旧版 [`007a66e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md#insn-007a66e4) · [`007a66f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md#insn-007a66f0) · [`007a66f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a6/007a669c.md#insn-007a66f4)

~~~diff
- 007a66e4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007a66e4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffa0:8"]]
- 007a66e4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a66e4 bytes a8031af8
- 007a66f0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 007a66f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007a66f0 bytes e80700f9
- 007a66f4 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffff80:8"]]
- 007a66f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a66f4 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 007a66f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5040:16"]]
- 007a66f4 bytes a00b3cad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9a2ad8909e3375ac1f79337b3f8d3f2"></a>

### [`007a7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a7/007a7904.md) → [`007a9b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a9/007a9b5c.md) FUN_007a9b5c

採用 · 移動量 `+0x2258` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 1件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.91% / 新版 83.91%

CFGの説明率　旧版 58.17% / 新版 57.30%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 14件, `store_destination` 2件, `unresolved_branch_alignment` 14件, `unresolved_call_alignment` 11件, `unresolved_store_alignment` 43件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a7a58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a7a74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a7a78"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a7a58",
      "WRITE",
      [
        "storage",
        "Stack[-0x110]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a7a74",
      "WRITE",
      [
        "storage",
        "Stack[-0x1e0]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a7a78",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007a9cb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x110]",
        null,
        null
      ]
    ],
    [
      "007a9ccc",
      "WRITE",
      [
        "storage",
        "Stack[-0x1e0]",
        null,
        null
      ]
    ],
    [
      "007a9cd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a7a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a7/007a7904.md#insn-007a7a58) · [`007a7a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a7/007a7904.md#insn-007a7a74) · [`007a7a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a7/007a7904.md#insn-007a7a78)

~~~diff
- 007a7a58 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:530:8"]]
- 007a7a58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d0:8"]]
- 007a7a58 bytes fa9b02f9
- 007a7a74 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:460:8"]]
- 007a7a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a7a74 bytes e01b813d
- 007a7a78 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:470:8"]]
- 007a7a78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 007a7a78 bytes e11f813d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26e68e33b02a55fcb2ece89d4312668d"></a>

### [`007a88a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md) → [`007aab00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007aa/007aab00.md) FUN_007aab00

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 1件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) · 呼出先 13件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 96.95% / 新版 96.95%

CFGの説明率　旧版 73.16% / 新版 74.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a88a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a88a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a88ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a88a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a88ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a88b0",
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
      "007aab00",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "007aab04",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "007aab08",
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

- 旧版 [`007a88a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md#insn-007a88a8) · [`007a88ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md#insn-007a88ac) · [`007a88b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md#insn-007a88b0)

~~~diff
- 007a88a8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007a88a8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007a88a8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 007a88a8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 007a88a8 bytes fd7bbaa9
- 007a88ac ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 007a88ac ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 007a88ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 007a88ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a88ac bytes fc6f01a9
- 007a88b0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 007a88b0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 007a88b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 007a88b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007a88b0 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-796b29514e29f516b95b2bb257d4fd9c"></a>

### [`007a93e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a9/007a93e0.md) → [`007ab638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ab/007ab638.md) FUN_007ab638

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`007a2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a2/007a2578.md) [`007a3c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3c7c.md) [`007a88a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a8/007a88a8.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`007a0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a0c7c.md) [`007a3aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a3/007a3aec.md)
- 新版 呼出元 3件 [`007a47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a4/007a47d0.md) [`007a5ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5ed4.md) [`007aab00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007aa/007aab00.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`007a2ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2ed4.md) [`007a5d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a5/007a5d44.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 73.42% / 新版 73.42%

CFGの説明率　旧版 39.16% / 新版 38.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 19件, `store_condition` 8件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 35件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a942c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a942c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007a9434"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007a942c",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a9434",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ],
    [
      "unmatched:007a94f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007ab684",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ],
    [
      "007ab68c",
      "WRITE",
      [
        "storage",
        "Stack[-0xb0]",
        null,
        null
      ]
    ],
    [
      "007ab750",
      "WRITE",
      [
        "storage",
        "Stack[-0x118]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007a942c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a9/007a93e0.md#insn-007a942c) · [`007a9434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a9/007a93e0.md#insn-007a9434) · [`007a94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a9/007a93e0.md#insn-007a94f8)

~~~diff
- 007a942c ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffff80:8"]]
- 007a942c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007a942c ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 007a942c ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5020:16"]]
- 007a942c bytes a0073cad
- 007a9434 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007a9434 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffa0:8"]]
- 007a9434 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a9434 bytes a8031af8
- 007a94f8 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 007a94f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:58:8"]]
- 007a94f8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007a94f8 bytes 2a8105f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52f464afed6306f7c926f3a0ed3e1366"></a>

### [`007aa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aa95c.md) → [`007acbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acbb4.md) _INIT_143

採用 · 移動量 `+0x2258` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "007acbf0",
      "incomplete_value": true,
      "site": "007acc0c",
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
      "definition_site": "007aa998",
      "incomplete_value": true,
      "site": "007aa9b4",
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
      "definition_site": "007acc14",
      "incomplete_value": true,
      "site": "007acc30",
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
      "definition_site": "007aa9bc",
      "incomplete_value": true,
      "site": "007aa9d8",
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
      "definition_site": "007acc34",
      "incomplete_value": true,
      "site": "007acc50",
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
      "definition_site": "007aa9dc",
      "incomplete_value": true,
      "site": "007aa9f8",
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
      "007acbf0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "007acc14",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "007acc34",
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
      "007acbf0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "007acc14",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "007acc34",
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

- 旧版 [`007aaabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aa95c.md#insn-007aaabc) · [`007aab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aa95c.md#insn-007aab90) · [`007aa984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aa95c.md#insn-007aa984)
- 新版 [`007acd14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acbb4.md#insn-007acd14) · [`007acde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acbb4.md#insn-007acde8) · [`007acbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acbb4.md#insn-007acbdc)

~~~diff
- 007aaabc ["INT_ADD", "register:40f0:8", ["const:7aaabc:8", "const:4:8"]]
- 007aaabc ["CALL", null, ["callee:0043dd98:8"]]
+ 007acd14 ["INT_ADD", "register:40f0:8", ["const:7acd14:8", "const:4:8"]]
+ 007acd14 ["CALL", null, ["callee:0043dd98:8"]]
- 007aaabc bytes 2b44f297
+ 007acd14 bytes 2144f297
- 007aab90 ["INT_ADD", "register:40f0:8", ["const:7aab90:8", "const:4:8"]]
- 007aab90 ["CALL", null, ["callee:00c5ca80:8"]]
+ 007acde8 ["INT_ADD", "register:40f0:8", ["const:7acde8:8", "const:4:8"]]
+ 007acde8 ["CALL", null, ["callee:00c5ca80:8"]]
- 007aab90 bytes 74b91294
+ 007acde8 bytes 26bf1294
- 007aa984 ["COPY", "register:4098:8", ["const:ca9000:8"]]
+ 007acbdc ["COPY", "register:4098:8", ["const:cac000:8"]]
- 007aa984 bytes f32700f0
+ 007acbdc bytes 13280090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d074caac22b9c82433069055fa7fbe20"></a>

### [`007aacec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md) → [`007acf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acf44.md) FUN_007acf44

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) · 呼出先 3件 [`00aa4748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4748.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007ae5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007ae5f0.md) · 呼出先 3件 [`00aa7a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7a8c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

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
      "site": "007acf70",
      "value": [
        "leaf",
        "ram:aa7a8c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "007aad18",
      "value": [
        "leaf",
        "ram:aa4748:8"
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
      "007acf70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00aa4748"
      ]
    ]
  ],
  "added": [
    [
      "007acf70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00aa7a8c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007aad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad18) · [`007aad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad28) · [`007aad78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aacec.md#insn-007aad78)
- 新版 [`007acf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acf44.md#insn-007acf70) · [`007acf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acf44.md#insn-007acf80) · [`007acfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acf44.md#insn-007acfd0)

~~~diff
- 007aad18 ["INT_ADD", "register:40f0:8", ["const:7aad18:8", "const:4:8"]]
- 007aad18 ["CALL", null, ["ram:aa4748:8"]]
+ 007acf70 ["INT_ADD", "register:40f0:8", ["const:7acf70:8", "const:4:8"]]
+ 007acf70 ["CALL", null, ["ram:aa7a8c:8"]]
- 007aad18 bytes 8ce60b94
+ 007acf70 bytes c7ea0b94
- 007aad28 ["INT_ADD", "register:40f0:8", ["const:7aad28:8", "const:4:8"]]
- 007aad28 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007acf80 ["INT_ADD", "register:40f0:8", ["const:7acf80:8", "const:4:8"]]
+ 007acf80 ["CALL", null, ["callee:00c5cb00:8"]]
- 007aad28 bytes 2eb91294
+ 007acf80 bytes e0be1294
- 007aad78 ["INT_ADD", "register:40f0:8", ["const:7aad78:8", "const:4:8"]]
- 007aad78 ["CALL", null, ["callee:00c5cb30:8"]]
+ 007acfd0 ["INT_ADD", "register:40f0:8", ["const:7acfd0:8", "const:4:8"]]
+ 007acfd0 ["CALL", null, ["callee:00c5cb30:8"]]
- 007aad78 bytes 26b91294
+ 007acfd0 bytes d8be1294
~~~


<a id="compare-84e50059d7dc2118d620c61e1eff8a5f"></a>

### [`007aad7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md) → [`007acfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acfd4.md) FUN_007acfd4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007ade04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`007aaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md) [`00aaf274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf274.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`007b043c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b043c.md) · 呼出先 6件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`007ad1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md) [`00ab25b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab25b8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 89.68% / 新版 89.68%

CFGの説明率　旧版 50.00% / 新版 44.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007aadec"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007aadf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007aae28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007aaddc",
      "READ",
      [
        "storage",
        "00ca92c0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:007aade0",
      "READ",
      [
        "storage",
        "00ca92c8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:007aade0",
      "READ",
      [
        "storage",
        "00ca92d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "007ad034",
      "READ",
      [
        "storage",
        "00cad000",
        null,
        "undefined1"
      ]
    ],
    [
      "007ad038",
      "READ",
      [
        "storage",
        "00cad008",
        null,
        "undefined8"
      ]
    ],
    [
      "007ad038",
      "READ",
      [
        "storage",
        "00cad010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007aadec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md#insn-007aadec) · [`007aadf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md#insn-007aadf0) · [`007aae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md#insn-007aae28)

~~~diff
- 007aadec ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007aadec ["COPY", "tmp:1:8", ["register:4060:8"]]
- 007aadec ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 007aadec ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:1:8"]]
- 007aadec bytes 9515889a
- 007aadf0 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 007aadf0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 007aadf0 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 007aadf0 ["COPY", "register:40c8:8", ["tmp:0:8"]]
- 007aadf0 bytes 59018b9a
- 007aae28 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 007aae28 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 007aae28 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 007aae28 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 007aae28 bytes 7733999a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f0349937a4dd60d01afcd9265396139"></a>

### [`007aaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md) → [`007ad1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md) FUN_007ad1f4

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`007aad7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md) [`007ab278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab278.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 2件 [`007acfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acfd4.md) [`007ad4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad4d0.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 88.81% / 新版 88.81%

CFGの説明率　旧版 43.59% / 新版 44.74%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 4件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007ad228",
      "incomplete_value": false,
      "site": "007ad22c",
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
      "definition_site": "007aafd0",
      "incomplete_value": false,
      "site": "007aafd4",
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
      "definition_site": "007ad36c",
      "incomplete_value": true,
      "site": "007ad370",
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
      "definition_site": "007ab114",
      "incomplete_value": true,
      "site": "007ab118",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007ad368",
      "incomplete_value": true,
      "site": "007ad374",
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
      "definition_site": "007ab110",
      "incomplete_value": true,
      "site": "007ab11c",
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
      "007ad22c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "007ad234",
      "PARAM",
      [
        "storage",
        "00ca92f8",
        null,
        "undefined1"
      ]
    ],
    [
      "007ad26c",
      "PARAM",
      [
        "storage",
        "00ca92e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "007ad22c",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "007ad234",
      "PARAM",
      [
        "storage",
        "00cad038",
        null,
        "undefined1"
      ]
    ],
    [
      "007ad26c",
      "PARAM",
      [
        "storage",
        "00cad020",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007aafe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md#insn-007aafe4) · [`007ab020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md#insn-007ab020) · [`007ab044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md#insn-007ab044)
- 新版 [`007ad23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md#insn-007ad23c) · [`007ad278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md#insn-007ad278) · [`007ad29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md#insn-007ad29c)

~~~diff
- 007aafe4 ["INT_ADD", "register:40f0:8", ["const:7aafe4:8", "const:4:8"]]
- 007aafe4 ["CALL", null, ["callee:0048f3f4:8"]]
+ 007ad23c ["INT_ADD", "register:40f0:8", ["const:7ad23c:8", "const:4:8"]]
+ 007ad23c ["CALL", null, ["callee:0048f3f4:8"]]
- 007aafe4 bytes 7888f397
+ 007ad23c bytes 6e88f397
- 007ab020 ["INT_ADD", "register:40f0:8", ["const:7ab020:8", "const:4:8"]]
- 007ab020 ["CALL", null, ["callee:004953a8:8"]]
+ 007ad278 ["INT_ADD", "register:40f0:8", ["const:7ad278:8", "const:4:8"]]
+ 007ad278 ["CALL", null, ["callee:004953a8:8"]]
- 007ab020 bytes 56a0f397
+ 007ad278 bytes 4ca0f397
- 007ab044 ["INT_ADD", "register:40f0:8", ["const:7ab044:8", "const:4:8"]]
- 007ab044 ["CALL", null, ["callee:00b15d1c:8"]]
+ 007ad29c ["INT_ADD", "register:40f0:8", ["const:7ad29c:8", "const:4:8"]]
+ 007ad29c ["CALL", null, ["callee:00b15d1c:8"]]
- 007ab044 bytes ef9c0d94
+ 007ad29c bytes a0a20d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a9fd38785b19a8dccf00e08886a62ea"></a>

### [`007ab278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab278.md) → [`007ad4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad4d0.md) FUN_007ad4d0

採用 · 移動量 `+0x2258` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007af974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af974.md) · 呼出先 8件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`007aaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md) [`00aaf274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf274.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`007b2814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2814.md) · 呼出先 8件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`007ad1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md) [`00ab25b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab25b8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.52% / 新版 93.52%

CFGの説明率　旧版 67.74% / 新版 65.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007ab2e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007ad538"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "007ad620",
      "incomplete_value": false,
      "site": "007ad624",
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
      "definition_site": "007ab3c8",
      "incomplete_value": false,
      "site": "007ab3cc",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007ad530",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007ab2f0"
      ]
    ],
    [
      "unmatched:007ab2e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ad644"
      ]
    ],
    [
      "unmatched:007ab2e8",
      "PARAM",
      [
        "storage",
        "002bb7ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "007ad530",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ad548"
      ]
    ],
    [
      "007ad538",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ad644"
      ]
    ],
    [
      "007ad540",
      "PARAM",
      [
        "storage",
        "002bc4be",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ab2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab278.md#insn-007ab2e0) · [`007ab3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab278.md#insn-007ab3cc)
- 新版 [`007ad624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad4d0.md#insn-007ad624) · [`007ad538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad4d0.md#insn-007ad538)

~~~diff
- 007ab2e0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 007ab2e0 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 007ab2e0 bytes 61080054
- 007ab3cc ["INT_ADD", "register:40f0:8", ["const:7ab3cc:8", "const:4:8"]]
- 007ab3cc ["CALL", null, ["callee:00444ed0:8"]]
+ 007ad624 ["INT_ADD", "register:40f0:8", ["const:7ad624:8", "const:4:8"]]
+ 007ad624 ["CALL", null, ["callee:00444ed0:8"]]
- 007ab3cc bytes 355ef297
+ 007ad624 bytes 2b5ef297
+ 007ad538 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 007ad538 ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
+ 007ad538 bytes 61080054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-384863f16793edb0a0106264c10b2fb3"></a>

### [`007ab468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab468.md) → [`007ad6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad6c0.md) _INIT_144

採用 · 移動量 `+0x2258` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.06% / 新版 63.06%

CFGの説明率　旧版 25.71% / 新版 24.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ab498"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ab4c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ab4e4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ab498",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:007ab4a4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007ab4c0",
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
      "007ad6f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "007ad6fc",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "007ad718",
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

- 旧版 [`007ab498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab468.md#insn-007ab498) · [`007ab4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab468.md#insn-007ab4c0) · [`007ab4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab468.md#insn-007ab4e4)

~~~diff
- 007ab498 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 007ab498 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007ab498 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007ab498 bytes a9831ff8
- 007ab4c0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 007ab4c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007ab4c0 bytes e013813c
- 007ab4e4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 007ab4e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 007ab4e4 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9786105b524c7fd0325315544a8da954"></a>

### [`007ab968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab968.md) → [`007adbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adbc4.md) FUN_007adbc4

採用 · 移動量 `+0x225c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`007b1538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007b1/007b1538.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`007b43d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b4/007b43d8.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ab96c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "007b43d8"
      ]
    ]
  ],
  "added": [
    [
      "007adbc8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "007b43d8"
      ]
    ]
  ]
}
~~~


<a id="compare-4a8fc2de871e4e75f16c718a70f433de"></a>

### [`007abcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md) → [`007ae120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007ae120.md) FUN_007ae120

採用 · 移動量 `+0x2424` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007ab9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007ab9ac.md) · 呼出先 14件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)
- 新版 呼出元 1件 [`007adc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007adc08.md) · 呼出先 14件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md) [`007984f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984f4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 38.89% / 新版 38.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007abd4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007abd54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007abd84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007abd4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:007abd54",
      "DATA",
      [
        "storage",
        "00c6ffc8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007abd70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ae1d0"
      ]
    ]
  ],
  "added": [
    [
      "007ae170",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "007ae178",
      "DATA",
      [
        "storage",
        "00c738e8",
        null,
        "undefined *"
      ]
    ],
    [
      "007ae194",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ae1d0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007abd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md#insn-007abd4c) · [`007abd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md#insn-007abd54) · [`007abd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ab/007abcfc.md#insn-007abd70)

~~~diff
- 007abd4c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007abd4c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
- 007abd4c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007abd4c bytes b4031cf8
- 007abd54 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007abd54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007abd54 bytes 880200f9
- 007abd70 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 007abd70 ["CBRANCH", null, ["local:b9:8", "tmp:0:1"]]
- 007abd70 bytes f40100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-019031bd04c2cd4efb2bb0f70e066493"></a>

### [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) → [`007ae5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007ae5f0.md) FUN_007ae5f0

採用 · 移動量 `+0x2424` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007af140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af140.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 1件 [`007b1778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b1778.md) · 呼出先 13件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 42.82% / 新版 42.82%

CFGの説明率　旧版 7.09% / 新版 6.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 10件, `store_value` 1件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 26件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 64件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ac204"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007ae650",
      "incomplete_value": false,
      "site": "007ae660",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ac22c",
      "incomplete_value": false,
      "site": "007ac23c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ac27c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ac204",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "007ae660",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "007ae674",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007ac268"
      ]
    ]
  ],
  "added": [
    [
      "007ae628",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "007ae660",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "007ae674",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007ae68c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ac204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md#insn-007ac204) · [`007ac27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md#insn-007ac27c) · [`007ac288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md#insn-007ac288)

~~~diff
- 007ac204 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007ac204 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 007ac204 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007ac204 bytes a8831ef8
- 007ac27c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 007ac27c ["COPY", "tmp:1:8", ["register:8:8"]]
- 007ac27c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 007ac27c bytes e8030039
- 007ac288 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 007ac288 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:9:8"]]
- 007ac288 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 007ac288 bytes e9930078
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab6679bc68210ee83b506a0ee6b66d4b"></a>

### [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) → [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) FUN_007aefa4

採用 · 移動量 `+0x2628` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) · 呼出先 15件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047cdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00492f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md)
- 新版 呼出元 1件 [`00897904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/00897904.md) · 呼出先 15件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f02c.md) [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`004951a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004951a0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 54.97% / 新版 54.97%

CFGの説明率　旧版 24.53% / 新版 34.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 11件, `unresolved_store_alignment` 24件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ac98c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ac98c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ac990"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ac98c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:007ac990",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:007ac9a8",
      "READ",
      [
        "storage",
        "002afb78",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "007aefb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "007aefb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "007aefd0",
      "READ",
      [
        "storage",
        "002b082f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ac98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md#insn-007ac98c) · [`007ac990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md#insn-007ac990) · [`007ac9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md#insn-007ac9bc)

~~~diff
- 007ac98c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 007ac98c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 007ac98c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 007ac98c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007ac98c bytes f65707a9
- 007ac990 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 007ac990 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 007ac990 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 007ac990 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007ac990 bytes f44f08a9
- 007ac9bc ["COPY", "tmp:0:8", ["register:4040:8"]]
- 007ac9bc ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 007ac9bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 007ac9bc bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0316ff615e78e1d634af59be95c559f"></a>

### [`007acde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007acde8.md) → [`007af420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af420.md) FUN_007af420

採用 · 移動量 `+0x2638` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) [`005979c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c8.md)
- 新版 呼出元 1件 [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004450d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00445/004450d8.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`004953a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004953a8.md) [`00599bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bf8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007af440",
      "incomplete_value": true,
      "site": "007af458",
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
                "const:e13:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ace08",
      "incomplete_value": true,
      "site": "007ace20",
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
                "const:75:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "007af45c",
      "incomplete_value": true,
      "site": "007af45c",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ace24",
      "incomplete_value": true,
      "site": "007ace24",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007af440",
      "READ",
      [
        "storage",
        "002b4075",
        null,
        "string"
      ]
    ],
    [
      "007af450",
      "READ",
      [
        "storage",
        "002b4083",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "007af440",
      "READ",
      [
        "storage",
        "002b4e13",
        null,
        "string"
      ]
    ],
    [
      "007af450",
      "READ",
      [
        "storage",
        "002b4e21",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ace00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007acde8.md#insn-007ace00) · [`007ace34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007acde8.md#insn-007ace34) · [`007ace5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007acde8.md#insn-007ace5c)
- 新版 [`007af438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af420.md#insn-007af438) · [`007af46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af420.md#insn-007af46c) · [`007af494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af420.md#insn-007af494)

~~~diff
- 007ace00 ["COPY", "tmp:0:8", ["const:75:8"]]
- 007ace00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 007ace00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 007ace00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 007af438 ["COPY", "tmp:0:8", ["const:e13:8"]]
+ 007af438 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 007af438 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 007af438 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 007ace00 bytes 29d50191
+ 007af438 bytes 294d3891
- 007ace34 ["INT_ADD", "register:40f0:8", ["const:7ace34:8", "const:4:8"]]
- 007ace34 ["CALL", null, ["callee:0048f3f4:8"]]
+ 007af46c ["INT_ADD", "register:40f0:8", ["const:7af46c:8", "const:4:8"]]
+ 007af46c ["CALL", null, ["callee:0048f3f4:8"]]
- 007ace34 bytes e480f397
+ 007af46c bytes e27ff397
- 007ace5c ["INT_ADD", "register:40f0:8", ["const:7ace5c:8", "const:4:8"]]
- 007ace5c ["CALL", null, ["callee:0043e0c0:8"]]
+ 007af494 ["INT_ADD", "register:40f0:8", ["const:7af494:8", "const:4:8"]]
+ 007af494 ["CALL", null, ["callee:0043e0c0:8"]]
- 007ace5c bytes 0d3cf297
+ 007af494 bytes 0b3bf297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dfe162738474be0af04b09f89935757"></a>

### [`007ad088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md) → [`007af6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af6c0.md) FUN_007af6c0

採用 · 移動量 `+0x2638` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) · 呼出先 17件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md)
- 新版 呼出元 1件 [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) · 呼出先 17件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`0045e398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 94.30% / 新版 94.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 7件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007af70c",
      "incomplete_value": false,
      "site": "007af710",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ad0d4",
      "incomplete_value": false,
      "site": "007ad0d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "007af75c",
      "incomplete_value": true,
      "site": "007af770",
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
                "const:c5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ad124",
      "incomplete_value": true,
      "site": "007ad138",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:3d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007af774",
      "incomplete_value": true,
      "site": "007af774",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ad13c",
      "incomplete_value": true,
      "site": "007ad13c",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007af710",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "007af75c",
      "READ",
      [
        "storage",
        "002c03d8",
        null,
        "string"
      ]
    ],
    [
      "007af76c",
      "READ",
      [
        "storage",
        "002c03e6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "007af710",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "007af75c",
      "READ",
      [
        "storage",
        "002c10c5",
        null,
        "string"
      ]
    ],
    [
      "007af76c",
      "READ",
      [
        "storage",
        "002c10d3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ad0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md#insn-007ad0bc) · [`007ad0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md#insn-007ad0d0) · [`007ad0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md#insn-007ad0d4)
- 新版 [`007af6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af6c0.md#insn-007af6f4) · [`007af708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af6c0.md#insn-007af708) · [`007af70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af6c0.md#insn-007af70c)

~~~diff
- 007ad0bc ["INT_ADD", "register:40f0:8", ["const:7ad0bc:8", "const:4:8"]]
- 007ad0bc ["CALL", null, ["callee:00c5cae0:8"]]
+ 007af6f4 ["INT_ADD", "register:40f0:8", ["const:7af6f4:8", "const:4:8"]]
+ 007af6f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 007ad0bc bytes 41b01294
+ 007af6f4 bytes fbb41294
- 007ad0d0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 007af708 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 007ad0d0 bytes a82500f0
+ 007af708 bytes c82500b0
- 007ad0d4 ["COPY", "tmp:0:8", ["const:e10:8"]]
- 007ad0d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 007ad0d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 007ad0d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 007af70c ["COPY", "tmp:0:8", ["const:730:8"]]
+ 007af70c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 007af70c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 007af70c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 007ad0d4 bytes 08413891
+ 007af70c bytes 08c11c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c80cc7237573d3b4f8bb066a1eaa659c"></a>

### [`007ad6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad6c0.md) → [`007afcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007afcf8.md) FUN_007afcf8

採用 · 移動量 `+0x2638` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00898bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00898/00898bf8.md) · 呼出先 10件 [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`00b0fc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0f/00b0fc48.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)
- 新版 呼出元 1件 [`0089b3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089b/0089b3d4.md) · 呼出先 10件 [`00453f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453f78.md) [`00b13564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b13/00b13564.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 89.62% / 新版 89.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "007afd48",
      "incomplete_value": true,
      "site": "007afd4c",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ad710",
      "incomplete_value": true,
      "site": "007ad714",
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
            "const:40:8"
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
      "definition_site": "007afd44",
      "incomplete_value": true,
      "site": "007afd50",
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
              "LOAD",
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ad70c",
      "incomplete_value": true,
      "site": "007ad718",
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
              "LOAD",
              [
                "leaf",
                "const:8:8"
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
    "kind": "store_destination",
    "new": {
      "definition_site": "007afd58",
      "incomplete_value": true,
      "site": "007afd58",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:30:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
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
      "definition_site": "007ad720",
      "incomplete_value": true,
      "site": "007ad720",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:30:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007afd34",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "007afd38",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "007afd44",
      "READ",
      [
        "storage",
        "00c94538",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "007afd34",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "007afd38",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "007afd44",
      "READ",
      [
        "storage",
        "00c98258",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ad6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad6c0.md#insn-007ad6f0) · [`007ad6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad6c0.md#insn-007ad6f4) · [`007ad6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad6c0.md#insn-007ad6fc)
- 新版 [`007afd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007afcf8.md#insn-007afd28) · [`007afd2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007afcf8.md#insn-007afd2c) · [`007afd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007afcf8.md#insn-007afd34)

~~~diff
- 007ad6f0 ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 007afd28 ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 007ad6f0 bytes 782700d0
+ 007afd28 bytes 98270090
- 007ad6f4 ["COPY", "register:40b8:8", ["const:c9b000:8"]]
+ 007afd2c ["COPY", "register:40b8:8", ["const:c9f000:8"]]
- 007ad6f4 bytes 772700d0
+ 007afd2c bytes 97270090
- 007ad6fc ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:fb8:8"]]
- 007ad6fc ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
+ 007afd34 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:cd8:8"]]
+ 007afd34 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
- 007ad6fc bytes 18df47f9
+ 007afd34 bytes 186f46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfa8d571222b33f8b4c894eaffaf3eb2"></a>

### [`007ad8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md) → [`007aff18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007aff18.md) FUN_007aff18

採用 · 移動量 `+0x2638` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007acc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007acc9c.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a5d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)
- 新版 呼出元 1件 [`007af2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af2c4.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005a7f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a7f5c.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.08% / 新版 97.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007affd4",
      "incomplete_value": false,
      "site": "007affd8",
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
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "007ad99c",
      "incomplete_value": false,
      "site": "007ad9a0",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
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
      "definition_site": "007b0064",
      "incomplete_value": false,
      "site": "007b0064",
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
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ada2c",
      "incomplete_value": false,
      "site": "007ada2c",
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
            "const:cc8:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007b0174",
      "incomplete_value": false,
      "site": "007b0174",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007adb3c",
      "incomplete_value": false,
      "site": "007adb3c",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "007affd8",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "007b0064",
      "DATA",
      [
        "storage",
        "00c7bcc8",
        null,
        "undefined *"
      ]
    ],
    [
      "007b00d8",
      "READ",
      [
        "storage",
        "00c7bcf0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007affd8",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ],
    [
      "007b0064",
      "DATA",
      [
        "storage",
        "00c7f668",
        null,
        "undefined *"
      ]
    ],
    [
      "007b00d8",
      "READ",
      [
        "storage",
        "00c7f690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ad914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md#insn-007ad914) · [`007ad940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md#insn-007ad940) · [`007ad94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md#insn-007ad94c)
- 新版 [`007aff4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007aff18.md#insn-007aff4c) · [`007aff78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007aff18.md#insn-007aff78) · [`007aff84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007aff18.md#insn-007aff84)

~~~diff
- 007ad914 ["INT_ADD", "register:40f0:8", ["const:7ad914:8", "const:4:8"]]
- 007ad914 ["CALL", null, ["callee:00c5cae0:8"]]
+ 007aff4c ["INT_ADD", "register:40f0:8", ["const:7aff4c:8", "const:4:8"]]
+ 007aff4c ["CALL", null, ["callee:00c5cae0:8"]]
- 007ad914 bytes 2bae1294
+ 007aff4c bytes e5b21294
- 007ad940 ["INT_ADD", "register:40f0:8", ["const:7ad940:8", "const:4:8"]]
- 007ad940 ["CALL", null, ["callee:0043e0c0:8"]]
+ 007aff78 ["INT_ADD", "register:40f0:8", ["const:7aff78:8", "const:4:8"]]
+ 007aff78 ["CALL", null, ["callee:0043e0c0:8"]]
- 007ad940 bytes 5439f297
+ 007aff78 bytes 5238f297
- 007ad94c ["INT_ADD", "register:40f0:8", ["const:7ad94c:8", "const:4:8"]]
- 007ad94c ["CALL", null, ["callee:005a7f5c:8"]]
+ 007aff84 ["INT_ADD", "register:40f0:8", ["const:7aff84:8", "const:4:8"]]
+ 007aff84 ["CALL", null, ["callee:005a7f5c:8"]]
- 007ad94c bytes f8e0f797
+ 007aff84 bytes f6dff797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6349325f985220f4b06fa2572b9eab03"></a>

### [`007ade04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md) → [`007b043c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b043c.md) FUN_007b043c

採用 · 移動量 `+0x2638` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007af5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af5c0.md) · 呼出先 10件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`00493c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`007aad7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aad7c.md) [`007af6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af6ac.md)
- 新版 呼出元 1件 [`007b2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2420.md) · 呼出先 10件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00495e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md) [`007acfd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ac/007acfd4.md) [`007b254c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b254c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 74.07% / 新版 74.07%

CFGの説明率　旧版 25.00% / 新版 18.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007b04a8",
      "incomplete_value": false,
      "site": "007b04b0",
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
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "007ade70",
      "incomplete_value": false,
      "site": "007ade78",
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
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007adec4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "007b04fc"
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
      "unmatched:007ade4c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ],
    [
      "007b04a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "007b04b0",
      "DATA",
      [
        "storage",
        "00c7b9c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "007b0484",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00766870"
      ]
    ],
    [
      "007b04a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "007b04b0",
      "DATA",
      [
        "storage",
        "00c7f368",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ade4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md#insn-007ade4c) · [`007ade64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md#insn-007ade64) · [`007ade68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md#insn-007ade68)
- 新版 [`007b049c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b043c.md#insn-007b049c) · [`007b04a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b043c.md#insn-007b04a0)

~~~diff
- 007ade4c ["INT_ADD", "register:40f0:8", ["const:7ade4c:8", "const:4:8"]]
- 007ade4c ["CALL", null, ["ram:7647c4:8"]]
- 007ade4c bytes 5edafe97
- 007ade64 ["INT_ADD", "register:40f0:8", ["const:7ade64:8", "const:4:8"]]
- 007ade64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007b049c ["INT_ADD", "register:40f0:8", ["const:7b049c:8", "const:4:8"]]
+ 007b049c ["CALL", null, ["callee:00c5cb00:8"]]
- 007ade64 bytes dfac1294
+ 007b049c bytes 99b11294
- 007ade68 ["INT_ADD", "register:40f0:8", ["const:7ade68:8", "const:4:8"]]
- 007ade68 ["CALL", null, ["ram:48d068:8"]]
+ 007b04a0 ["INT_ADD", "register:40f0:8", ["const:7b04a0:8", "const:4:8"]]
+ 007b04a0 ["CALL", null, ["ram:48f298:8"]]
- 007ade68 bytes 807cf397
+ 007b04a0 bytes 7e7bf397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-120c5a1aa93111f672cd5699cd91b067"></a>

### [`007adf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md) → [`007b0578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0578.md) FUN_007b0578

採用 · 移動量 `+0x2638` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007af644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af644.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ea8.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md)
- 新版 呼出元 1件 [`007b24c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b24c4.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004450d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00445/004450d8.md) [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00495e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.26% / 新版 92.26%

CFGの説明率　旧版 68.12% / 新版 63.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ae11c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "007b0754"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "007ae1a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007adf88",
      "PARAM",
      [
        "storage",
        "002b93bb",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007adfac",
      "PARAM",
      [
        "storage",
        "002b8571",
        null,
        "string"
      ]
    ],
    [
      "unmatched:007adfb0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007b0618"
      ]
    ]
  ],
  "added": [
    [
      "007b05c0",
      "PARAM",
      [
        "storage",
        "002ba0ce",
        null,
        "string"
      ]
    ],
    [
      "007b05e4",
      "PARAM",
      [
        "storage",
        "002b92c6",
        null,
        "string"
      ]
    ],
    [
      "007b05e8",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007b0618"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ae0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md#insn-007ae0a0) · [`007ae11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md#insn-007ae11c) · [`007ae148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md#insn-007ae148)
- 新版 [`007b06d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0578.md#insn-007b06d8) · [`007b0780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0578.md#insn-007b0780)

~~~diff
- 007ae0a0 ["INT_ADD", "register:40f0:8", ["const:7ae0a0:8", "const:4:8"]]
- 007ae0a0 ["CALL", null, ["ram:48d068:8"]]
+ 007b06d8 ["INT_ADD", "register:40f0:8", ["const:7b06d8:8", "const:4:8"]]
+ 007b06d8 ["CALL", null, ["ram:48f298:8"]]
- 007ae0a0 bytes f27bf397
+ 007b06d8 bytes f07af397
- 007ae11c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 007ae11c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 007ae11c bytes 080000f9
- 007ae148 ["INT_ADD", "register:40f0:8", ["const:7ae148:8", "const:4:8"]]
- 007ae148 ["CALL", null, ["callee:00495e74:8"]]
+ 007b0780 ["INT_ADD", "register:40f0:8", ["const:7b0780:8", "const:4:8"]]
+ 007b0780 ["CALL", null, ["callee:00495e74:8"]]
- 007ae148 bytes bf96f397
+ 007b0780 bytes bd95f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0e6fe15341dbe1fbb10ba5183c20f5c"></a>

### [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) → [`007b0b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md) FUN_007b0b14

採用 · 移動量 `+0x2638` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007ae314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae314.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a5388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)
- 新版 呼出元 1件 [`007b094c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b094c.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005a75b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a7/005a75b8.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.08% / 新版 87.08%

CFGの説明率　旧版 48.94% / 新版 45.10%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "007b0bd0",
      "incomplete_value": false,
      "site": "007b0bd4",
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
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "007ae598",
      "incomplete_value": false,
      "site": "007ae59c",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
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
      "site": "007ae608"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007ae628"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007ae578",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007b0bfc"
      ]
    ],
    [
      "007b0bd4",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:007ae5e8",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:007ae608"
      ]
    ]
  ],
  "added": [
    [
      "007b0bb0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "007b0bfc"
      ]
    ],
    [
      "007b0bd4",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ],
    [
      "007b0c20",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "007b0c40"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`007ae56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md#insn-007ae56c) · [`007ae578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md#insn-007ae578) · [`007ae588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md#insn-007ae588)
- 新版 [`007b0ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md#insn-007b0ba4) · [`007b0bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0b14.md#insn-007b0bc0)

~~~diff
- 007ae56c ["INT_ADD", "register:40f0:8", ["const:7ae56c:8", "const:4:8"]]
- 007ae56c ["CALL", null, ["callee:007b3998:8"]]
+ 007b0ba4 ["INT_ADD", "register:40f0:8", ["const:7b0ba4:8", "const:4:8"]]
+ 007b0ba4 ["CALL", null, ["callee:007b3998:8"]]
- 007ae56c bytes 63090094
+ 007b0ba4 bytes 7d0b0094
- 007ae578 ["INT_EQUAL", "tmp:0:1", ["register:40a8:8", "const:0:8"]]
- 007ae578 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 007ae578 bytes 750200b4
- 007ae588 ["INT_ADD", "register:40f0:8", ["const:7ae588:8", "const:4:8"]]
- 007ae588 ["CALL", null, ["callee:00c5cb00:8"]]
+ 007b0bc0 ["INT_ADD", "register:40f0:8", ["const:7b0bc0:8", "const:4:8"]]
+ 007b0bc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 007ae588 bytes 16ab1294
+ 007b0bc0 bytes d0af1294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb9c2bd762a49db09eb6f5cba4f8f4c1"></a>

### [`007aea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md) → [`007b1038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b1038.md) FUN_007b1038

採用 · 移動量 `+0x2638` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 10件 [`007ae314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae314.md) [`007aec8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aec8c.md) [`007aeef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aeef4.md) [`007afca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afca8.md) [`00817c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00817/00817c2c.md)
- 新版 呼出元 1件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 10件 [`007b094c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b094c.md) [`007b12c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b12c4.md) [`007b152c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b1/007b152c.md) [`007b2b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b2b48.md) [`0081a2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081a/0081a2f4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.33% / 新版 67.33%

CFGの説明率　旧版 32.84% / 新版 30.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007aea04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007aea04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "007aea08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:007aea04",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:007aea08",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:007aea0c",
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
      "007b103c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "007b1040",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "007b1044",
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

- 旧版 [`007aea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md#insn-007aea04) · [`007aea08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md#insn-007aea08) · [`007aea0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007aea00.md#insn-007aea0c)

~~~diff
- 007aea04 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 007aea04 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 007aea04 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 007aea04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007aea04 bytes fd7b04a9
- 007aea08 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 007aea08 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 007aea08 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 007aea08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007aea08 bytes fc6f05a9
- 007aea0c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 007aea0c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 007aea0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 007aea0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 007aea0c bytes fa6706a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


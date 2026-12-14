# v16.0.4 → v16.1.0 · 最優先の変更候補 (48)

[一覧の目次](README.md)

<a id="compare-ae6ba628068f9c9301095862da857f68"></a>

### [`008cd7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd7f0.md) → [`008cffd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cffd4.md) FUN_008cffd4

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008cffe4",
      "incomplete_value": false,
      "site": "008cffec",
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
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008cd800",
      "incomplete_value": false,
      "site": "008cd808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:298:8"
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
      "008cffec",
      "DATA",
      [
        "storage",
        "00c85298",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008cffec",
      "DATA",
      [
        "storage",
        "00c88c38",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008cd7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd7f0.md#insn-008cd7fc) · [`008cd800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd7f0.md#insn-008cd800) · [`008cd80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd7f0.md#insn-008cd80c)
- 新版 [`008cffe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cffd4.md#insn-008cffe0) · [`008cffe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cffd4.md#insn-008cffe4) · [`008cfff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cf/008cffd4.md#insn-008cfff0)

~~~diff
- 008cd7fc ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008cffe0 ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008cd7fc bytes c81d0090
+ 008cffe0 bytes c81d00b0
- 008cd800 ["COPY", "tmp:0:8", ["const:298:8"]]
- 008cd800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008cd800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008cd800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008cffe4 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 008cffe4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008cffe4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008cffe4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008cd800 bytes 08610a91
+ 008cffe4 bytes 08e13091
- 008cd80c ["INT_ADD", "register:40f0:8", ["const:8cd80c:8", "const:4:8"]]
- 008cd80c ["CALL", null, ["callee:00c5caf0:8"]]
+ 008cfff0 ["INT_ADD", "register:40f0:8", ["const:8cfff0:8", "const:4:8"]]
+ 008cfff0 ["CALL", null, ["callee:00c5caf0:8"]]
- 008cd80c bytes 712e0e94
+ 008cfff0 bytes c0320e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fedbe07bfc31dc778ee3689fe7028d29"></a>

### [`008cd828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd828.md) → [`008d000c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d000c.md) FUN_008d000c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008c4bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4bc8.md) [`008c6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c6/008c6570.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008cd968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd968.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`008c73a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c7/008c73a8.md) [`008c8d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c8/008c8d50.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`008d014c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d014c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 62.07% / 新版 64.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008cd858"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008cd880"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "008d003c"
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
      "unmatched:008cd858",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0140"
      ]
    ]
  ],
  "added": [
    [
      "008d003c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0140"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008cd858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd828.md#insn-008cd858) · [`008cd880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd828.md#insn-008cd880)
- 新版 [`008d003c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d000c.md#insn-008d003c)

~~~diff
- 008cd858 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 008cd858 ["CBRANCH", null, ["local:b20:8", "tmp:0:1"]]
- 008cd858 bytes 2a0800b5
- 008cd880 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008cd880 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 008cd880 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 008cd880 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 008cd880 bytes 1631899a
+ 008d003c ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
+ 008d003c ["CBRANCH", null, ["local:b19:8", "tmp:0:1"]]
+ 008d003c bytes 2a0800b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24636ceb298759ca3f9c5cc2e0449453"></a>

### [`008cd968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd968.md) → [`008d014c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d014c.md) FUN_008d014c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008cd828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd828.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`008d000c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d000c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008d0158",
      "incomplete_value": false,
      "site": "008d015c",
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
      "definition_site": "008cd974",
      "incomplete_value": false,
      "site": "008cd978",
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
      "008d0158",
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
      "008d0158",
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

- 旧版 [`008cd978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd968.md#insn-008cd978) · [`008cd970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd968.md#insn-008cd970) · [`008cd974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd968.md#insn-008cd974)
- 新版 [`008d015c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d014c.md#insn-008d015c) · [`008d0154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d014c.md#insn-008d0154) · [`008d0158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d014c.md#insn-008d0158)

~~~diff
- 008cd978 ["INT_ADD", "register:40f0:8", ["const:8cd978:8", "const:4:8"]]
- 008cd978 ["CALL", null, ["callee:0043dd18:8"]]
+ 008d015c ["INT_ADD", "register:40f0:8", ["const:8d015c:8", "const:4:8"]]
+ 008d015c ["CALL", null, ["callee:0043dd18:8"]]
- 008cd978 bytes 5cb8ed97
+ 008d015c bytes efb6ed97
- 008cd970 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008d0154 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008cd970 bytes 40cfffd0
+ 008d0154 bytes 40cfff90
- 008cd974 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008cd974 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008cd974 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008cd974 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008d0158 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008d0158 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008d0158 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008d0158 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008cd974 bytes 001c3f91
+ 008d0158 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f9752d8fcd190e25d584a5b0c7996b8"></a>

### [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) → [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) FUN_008d0160

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008c4bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4bc8.md) [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) [`008cde2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md) · 呼出先 6件 [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) [`008cde2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md) [`008ce1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`008c73a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c7/008c73a8.md) [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) [`008d0610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0610.md) · 呼出先 6件 [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) [`008d0610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0610.md) [`008d099c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d099c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.48% / 新版 71.48%

CFGの説明率　旧版 10.16% / 新版 11.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 6件, `unresolved_branch_alignment` 17件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cd990"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cd990"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cd994"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008cd990",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cd994",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cd9a8",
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
      "008d0174",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008d0178",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "008d018c",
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

- 旧版 [`008cd990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md#insn-008cd990) · [`008cd994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md#insn-008cd994) · [`008cd9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md#insn-008cd9a8)

~~~diff
- 008cd990 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 008cd990 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 008cd990 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 008cd990 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008cd990 bytes f65706a9
- 008cd994 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008cd994 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008cd994 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 008cd994 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008cd994 bytes f44f07a9
- 008cd9a8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008cd9a8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008cd9a8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008cd9a8 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5efb4bd07a54653c76462d841bf0cff"></a>

### [`008cde2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md) → [`008d0610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0610.md) FUN_008d0610

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) · 呼出先 3件 [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) · 呼出先 3件 [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.73% / 新版 80.73%

CFGの説明率　旧版 40.51% / 新版 43.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 8件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 22件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cde2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cde2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cde30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008cde2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cde30",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cde34",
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
      "008d0610",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008d0614",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "008d0618",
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

- 旧版 [`008cde2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md#insn-008cde2c) · [`008cde30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md#insn-008cde30) · [`008cde34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cde2c.md#insn-008cde34)

~~~diff
- 008cde2c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008cde2c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008cde2c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 008cde2c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 008cde2c bytes fd7bbba9
- 008cde30 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 008cde30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c8:8"]]
- 008cde30 bytes f90b00f9
- 008cde34 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 008cde34 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 008cde34 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 008cde34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008cde34 bytes f85f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e165bac727d11245e75659d86ab2895d"></a>

### [`008ce1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md) → [`008d099c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d099c.md) FUN_008d099c

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008cd97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cd/008cd97c.md) [`008ce1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md) · 呼出先 3件 [`008ce1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`008d0160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d0160.md) [`008d099c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d099c.md) · 呼出先 3件 [`008d099c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d0/008d099c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.07% / 新版 78.07%

CFGの説明率　旧版 31.79% / 新版 25.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 8件, `unresolved_branch_alignment` 24件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 19件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce2c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce2cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce2d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ce254",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0a74"
      ]
    ],
    [
      "unmatched:008ce28c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0a4c"
      ]
    ],
    [
      "unmatched:008ce2d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0af4"
      ]
    ]
  ],
  "added": [
    [
      "008d0a38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0a74"
      ]
    ],
    [
      "008d0a70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0a4c"
      ]
    ],
    [
      "008d0ab8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d0af4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ce2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md#insn-008ce2c4) · [`008ce2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md#insn-008ce2cc) · [`008ce2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce1b8.md#insn-008ce2d0)

~~~diff
- 008ce2c4 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 008ce2c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:8"]]
- 008ce2c4 bytes 2b0000f9
- 008ce2cc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:8:8"]]
- 008ce2cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4060:8"]]
- 008ce2cc bytes cc0600f9
- 008ce2d0 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:8:8"]]
- 008ce2d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:8"]]
- 008ce2d0 bytes 2b0400f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dccf1f0e28feb077627d05d08c904a0"></a>

### [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) → [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) FUN_008d1018

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008c4bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4bc8.md) [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) [`008cee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md) · 呼出先 7件 [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) [`008ced1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ced1c.md) [`008cee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md) [`008cf22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 3件 [`008c73a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c7/008c73a8.md) [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) [`008d167c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d167c.md) · 呼出先 7件 [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) [`008d1500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1500.md) [`008d167c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d167c.md) [`008d1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1a10.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.67% / 新版 88.67%

CFGの説明率　旧版 49.07% / 新版 51.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce9dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce9dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ce9e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ce98c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d104c"
      ]
    ],
    [
      "unmatched:008ce9a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d104c"
      ]
    ],
    [
      "unmatched:008ce9e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d11f4"
      ]
    ]
  ],
  "added": [
    [
      "008d1170",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d104c"
      ]
    ],
    [
      "008d118c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d104c"
      ]
    ],
    [
      "008d11c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d11f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ce98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md#insn-008ce98c) · [`008ce9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md#insn-008ce9a8) · [`008ce9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md#insn-008ce9b8)
- 新版 [`008d119c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md#insn-008d119c)

~~~diff
- 008ce98c ["CBRANCH", null, ["local:b1:8", "register:101:1"]]
- 008ce98c bytes e0f6ff54
- 008ce9a8 ["CBRANCH", null, ["local:b1:8", "register:101:1"]]
- 008ce9a8 bytes 00f6ff54
- 008ce9b8 ["INT_ADD", "register:40f0:8", ["const:8ce9b8:8", "const:4:8"]]
- 008ce9b8 ["CALL", null, ["callee:008d1500:8"]]
+ 008d119c ["INT_ADD", "register:40f0:8", ["const:8d119c:8", "const:4:8"]]
+ 008d119c ["CALL", null, ["callee:008d1500:8"]]
- 008ce9b8 bytes d9000094
+ 008d119c bytes d9000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1860bb91a9715f6b75b456fd17e96753"></a>

### [`008cee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md) → [`008d167c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d167c.md) FUN_008d167c

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) · 呼出先 5件 [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) [`008ced1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ced1c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) · 呼出先 5件 [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) [`008d1500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1500.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.64% / 新版 86.64%

CFGの説明率　旧版 43.84% / 新版 41.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 3件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008ceec0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cefdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cefe0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008ceec0",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:008ceed8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d16e8"
      ]
    ],
    [
      "unmatched:008cefe0",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008d16a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "008d16bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d16e8"
      ]
    ],
    [
      "008d17c4",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008ceec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md#insn-008ceec0) · [`008ceed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md#insn-008ceed8) · [`008cefdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008cee98.md#insn-008cefdc)

~~~diff
- 008ceec0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008ceec0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008ceec0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008ceec0 bytes a8831ff8
- 008ceed8 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 008ceed8 bytes 60010054
- 008cefdc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:10:8"]]
- 008cefdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008cefdc bytes a006803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3d9f58a2f8e4d76df437ee9df2b3802"></a>

### [`008cf22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md) → [`008d1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1a10.md) FUN_008d1a10

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008ce834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ce834.md) [`008cf22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md) · 呼出先 5件 [`008ced1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ce/008ced1c.md) [`008cf22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`008d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1018.md) [`008d1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1a10.md) · 呼出先 5件 [`008d1500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1500.md) [`008d1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d1/008d1a10.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.36% / 新版 88.36%

CFGの説明率　旧版 62.59% / 新版 56.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_condition` 1件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cf3a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cf3ac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cf3f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008cf2b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1a7c"
      ]
    ],
    [
      "unmatched:008cf2d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1c40"
      ]
    ],
    [
      "unmatched:008cf348",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1cc4"
      ]
    ]
  ],
  "added": [
    [
      "008d1a98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1a7c"
      ]
    ],
    [
      "008d1ab4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1c40"
      ]
    ],
    [
      "008d1b2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d1cc4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008cf2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md#insn-008cf2b4) · [`008cf2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md#insn-008cf2d0) · [`008cf2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf22c.md#insn-008cf2dc)

~~~diff
- 008cf2b4 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008cf2b4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 008cf2b4 bytes 23ffff54
- 008cf2d0 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 008cf2d0 ["CBRANCH", null, ["local:b30:8", "tmp:0:1"]]
- 008cf2d0 bytes 6a0c0054
- 008cf2dc ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 008cf2dc ["COPY", "tmp:1:8", ["register:4060:8"]]
- 008cf2dc ["BOOL_NEGATE", "tmp:2:1", ["tmp:0:1"]]
- 008cf2dc ["CBRANCH", null, ["const:2:4", "tmp:2:1"]]
- 008cf2dc bytes 88a58c9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e97f99ff32db3063fa815fa55b2a22a"></a>

### [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) → [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) FUN_008d2110

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`008c6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c6/008c6570.md) [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) [`008cfddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md) · 呼出先 6件 [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) [`008cfddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md) [`008d00dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`008c8d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c8/008c8d50.md) [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) [`008d25c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d25c0.md) · 呼出先 6件 [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) [`008d25c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d25c0.md) [`008d28c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d28c0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 82.83% / 新版 89.13%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cf958"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008d213c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008cf9b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008cf958",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cf97c",
      "READ",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008cf9b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2144"
      ]
    ]
  ],
  "added": [
    [
      "008d213c",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "008d2160",
      "READ",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008d2194",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2144"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008cf958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md#insn-008cf958) · [`008cf9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md#insn-008cf9b0) · [`008cfa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md#insn-008cfa04)
- 新版 [`008d21e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md#insn-008d21e8)

~~~diff
- 008cf958 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008cf958 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008cf958 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008cf958 bytes a8831ff8
- 008cf9b0 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 008cf9b0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 008cf9b0 bytes 8afdff54
- 008cfa04 ["INT_ADD", "register:40f0:8", ["const:8cfa04:8", "const:4:8"]]
- 008cfa04 ["CALL", null, ["local:b0:8"]]
+ 008d21e8 ["INT_ADD", "register:40f0:8", ["const:8d21e8:8", "const:4:8"]]
+ 008d21e8 ["CALL", null, ["local:b0:8"]]
- 008cfa04 bytes caffff97
+ 008d21e8 bytes caffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae21f7573fe954a32ee4d9c96266f76b"></a>

### [`008cfddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md) → [`008d25c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d25c0.md) FUN_008d25c0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) · 呼出先 3件 [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) · 呼出先 3件 [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.54% / 新版 88.54%

CFGの説明率　旧版 50.72% / 新版 51.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 8件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008cffcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008d27b0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008cff4c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008cff48",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ],
    [
      "unmatched:008cff4c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d26e8"
      ]
    ],
    [
      "unmatched:008cff80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2694"
      ]
    ]
  ],
  "added": [
    [
      "008d272c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ],
    [
      "008d2730",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d26e8"
      ]
    ],
    [
      "008d2764",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2694"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008cff48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md#insn-008cff48) · [`008cff4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md#insn-008cff4c) · [`008cff5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cfddc.md#insn-008cff5c)

~~~diff
- 008cff48 ["INT_ADD", "register:40f0:8", ["const:8cff48:8", "const:4:8"]]
- 008cff48 ["CALL", null, ["callee:00c58950:8"]]
- 008cff48 bytes 36140e94
- 008cff4c ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 008cff4c ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 008cff4c bytes c0fdffb5
- 008cff5c ["COPY", "register:0:8", ["register:4040:8"]]
- 008cff5c ["INT_ADD", "register:40f0:8", ["const:8cff5c:8", "const:4:8"]]
- 008cff5c ["CALLIND", null, ["register:0:8"]]
- 008cff5c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75cffb51c610c0583eafbf7ac33e8fc0"></a>

### [`008d00dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md) → [`008d28c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d28c0.md) FUN_008d28c0

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008cf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008cf/008cf92c.md) [`008d00dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md) · 呼出先 3件 [`008d00dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`008d2110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2110.md) [`008d28c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d28c0.md) · 呼出先 3件 [`008d28c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d28c0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 93.01% / 新版 93.01%

CFGの説明率　旧版 81.43% / 新版 76.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 8件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d0650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d0650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d0658"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d0534",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2ed4"
      ]
    ],
    [
      "unmatched:008d0554",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2d98"
      ]
    ],
    [
      "unmatched:008d057c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ]
  ],
  "added": [
    [
      "008d2d18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2ed4"
      ]
    ],
    [
      "008d2d38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d2d98"
      ]
    ],
    [
      "008d2d60",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c58950"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md#insn-008d0534) · [`008d0554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md#insn-008d0554) · [`008d057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d00dc.md#insn-008d057c)

~~~diff
- 008d0534 ["CBRANCH", null, ["local:b80:8", "register:101:1"]]
- 008d0534 bytes e00d0054
- 008d0554 ["INT_EQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 008d0554 ["CBRANCH", null, ["local:b66:8", "tmp:0:1"]]
- 008d0554 bytes 0a030054
- 008d057c ["INT_ADD", "register:40f0:8", ["const:8d057c:8", "const:4:8"]]
- 008d057c ["CALL", null, ["callee:00c58950:8"]]
- 008d057c bytes a9120e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d919f749b17a952340803b3b437bc31d"></a>

### [`008d075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d075c.md) → [`008d2f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f40.md) FUN_008d2f40

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d2f64",
      "incomplete_value": false,
      "site": "008d2f64",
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
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0780",
      "incomplete_value": false,
      "site": "008d0780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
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
      "008d2f64",
      "DATA",
      [
        "storage",
        "00c852e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d2f64",
      "DATA",
      [
        "storage",
        "00c88c88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d075c.md#insn-008d0770) · [`008d0778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d075c.md#insn-008d0778) · [`008d077c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d075c.md#insn-008d077c)
- 新版 [`008d2f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f40.md#insn-008d2f54) · [`008d2f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f40.md#insn-008d2f5c) · [`008d2f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f40.md#insn-008d2f60)

~~~diff
- 008d0770 ["INT_ADD", "register:40f0:8", ["const:8d0770:8", "const:4:8"]]
- 008d0770 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d2f54 ["INT_ADD", "register:40f0:8", ["const:8d2f54:8", "const:4:8"]]
+ 008d2f54 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0770 bytes 94220e94
+ 008d2f54 bytes e3260e94
- 008d0778 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d2f5c ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0778 bytes a81d00b0
+ 008d2f5c bytes a81d00d0
- 008d077c ["COPY", "tmp:0:8", ["const:2e8:8"]]
- 008d077c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d077c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d077c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d2f60 ["COPY", "tmp:0:8", ["const:c88:8"]]
+ 008d2f60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d2f60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d2f60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d077c bytes 08a10b91
+ 008d2f60 bytes 08213291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-595169e6175b7b7108f9184f6f956650"></a>

### [`008d07ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d07ac.md) → [`008d2f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f90.md) FUN_008d2f90

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008c0c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c0/008c0c30.md) [`008c3c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c3/008c3c28.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008c3410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c3/008c3410.md) [`008c6408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c6/008c6408.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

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
      "site": "008d2fb0",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d07cc",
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
      "site": "008d2fbc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d07d8",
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
      "008d2fb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008d2fbc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008d2fe4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008c3c28"
      ]
    ]
  ],
  "added": [
    [
      "008d2fb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008d2fbc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008d2fe4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008c6408"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d07cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d07ac.md#insn-008d07cc) · [`008d07d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d07ac.md#insn-008d07d8) · [`008d07f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d07ac.md#insn-008d07f4)
- 新版 [`008d2fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f90.md#insn-008d2fb0) · [`008d2fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f90.md#insn-008d2fbc) · [`008d2fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d2/008d2f90.md#insn-008d2fd8)

~~~diff
- 008d07cc ["INT_ADD", "register:40f0:8", ["const:8d07cc:8", "const:4:8"]]
- 008d07cc ["CALL", null, ["ram:47b064:8"]]
+ 008d2fb0 ["INT_ADD", "register:40f0:8", ["const:8d2fb0:8", "const:4:8"]]
+ 008d2fb0 ["CALL", null, ["ram:47d294:8"]]
- 008d07cc bytes 26aaee97
+ 008d2fb0 bytes b9a8ee97
- 008d07d8 ["INT_ADD", "register:40f0:8", ["const:8d07d8:8", "const:4:8"]]
- 008d07d8 ["CALL", null, ["ram:47b064:8"]]
+ 008d2fbc ["INT_ADD", "register:40f0:8", ["const:8d2fbc:8", "const:4:8"]]
+ 008d2fbc ["CALL", null, ["ram:47d294:8"]]
- 008d07d8 bytes 23aaee97
+ 008d2fbc bytes b6a8ee97
- 008d07f4 ["INT_ADD", "register:40f0:8", ["const:8d07f4:8", "const:4:8"]]
- 008d07f4 ["CALL", null, ["callee:008c3410:8"]]
+ 008d2fd8 ["INT_ADD", "register:40f0:8", ["const:8d2fd8:8", "const:4:8"]]
+ 008d2fd8 ["CALL", null, ["callee:008c3410:8"]]
- 008d07f4 bytes 0fc1ff97
+ 008d2fd8 bytes 0ec1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c65cccaac7290c262fbd20e3fa7f36ff"></a>

### [`008d0838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0838.md) → [`008d301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d301c.md) FUN_008d301c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3040",
      "incomplete_value": false,
      "site": "008d3040",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d085c",
      "incomplete_value": false,
      "site": "008d085c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:368:8"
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
      "008d3040",
      "DATA",
      [
        "storage",
        "00c85368",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d3040",
      "DATA",
      [
        "storage",
        "00c88d08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d084c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0838.md#insn-008d084c) · [`008d0854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0838.md#insn-008d0854) · [`008d0858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0838.md#insn-008d0858)
- 新版 [`008d3030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d301c.md#insn-008d3030) · [`008d3038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d301c.md#insn-008d3038) · [`008d303c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d301c.md#insn-008d303c)

~~~diff
- 008d084c ["INT_ADD", "register:40f0:8", ["const:8d084c:8", "const:4:8"]]
- 008d084c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d3030 ["INT_ADD", "register:40f0:8", ["const:8d3030:8", "const:4:8"]]
+ 008d3030 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d084c bytes 5d220e94
+ 008d3030 bytes ac260e94
- 008d0854 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d3038 ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0854 bytes a81d00b0
+ 008d3038 bytes a81d00b0
- 008d0858 ["COPY", "tmp:0:8", ["const:368:8"]]
- 008d0858 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0858 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0858 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d303c ["COPY", "tmp:0:8", ["const:d08:8"]]
+ 008d303c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d303c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d303c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0858 bytes 08a10d91
+ 008d303c bytes 08213491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62ab6ada427d670aab05e57b3769b797"></a>

### [`008d0a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0a28.md) → [`008d320c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d320c.md) FUN_008d320c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3220",
      "incomplete_value": false,
      "site": "008d3224",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0a3c",
      "incomplete_value": false,
      "site": "008d0a40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:3e8:8"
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
      "008d3224",
      "DATA",
      [
        "storage",
        "00c853e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d3224",
      "DATA",
      [
        "storage",
        "00c88d88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0a28.md#insn-008d0a34) · [`008d0a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0a28.md#insn-008d0a38) · [`008d0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0a28.md#insn-008d0a3c)
- 新版 [`008d3218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d320c.md#insn-008d3218) · [`008d321c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d320c.md#insn-008d321c) · [`008d3220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d320c.md#insn-008d3220)

~~~diff
- 008d0a34 ["INT_ADD", "register:40f0:8", ["const:8d0a34:8", "const:4:8"]]
- 008d0a34 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d3218 ["INT_ADD", "register:40f0:8", ["const:8d3218:8", "const:4:8"]]
+ 008d3218 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0a34 bytes e3210e94
+ 008d3218 bytes 32260e94
- 008d0a38 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d321c ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0a38 bytes a81d00b0
+ 008d321c bytes a81d00b0
- 008d0a3c ["COPY", "tmp:0:8", ["const:3e8:8"]]
- 008d0a3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0a3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0a3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d3220 ["COPY", "tmp:0:8", ["const:d88:8"]]
+ 008d3220 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3220 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3220 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0a3c bytes 08a10f91
+ 008d3220 bytes 08213691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a6175f5e90e4cf50d540872a6469a05"></a>

### [`008d0af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0af8.md) → [`008d32dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d32dc.md) FUN_008d32dc

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d32f0",
      "incomplete_value": false,
      "site": "008d32f4",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0b0c",
      "incomplete_value": false,
      "site": "008d0b10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:468:8"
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
      "008d32f4",
      "DATA",
      [
        "storage",
        "00c85468",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d32f4",
      "DATA",
      [
        "storage",
        "00c88e08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0af8.md#insn-008d0b04) · [`008d0b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0af8.md#insn-008d0b08) · [`008d0b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0af8.md#insn-008d0b0c)
- 新版 [`008d32e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d32dc.md#insn-008d32e8) · [`008d32ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d32dc.md#insn-008d32ec) · [`008d32f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d32dc.md#insn-008d32f0)

~~~diff
- 008d0b04 ["INT_ADD", "register:40f0:8", ["const:8d0b04:8", "const:4:8"]]
- 008d0b04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d32e8 ["INT_ADD", "register:40f0:8", ["const:8d32e8:8", "const:4:8"]]
+ 008d32e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0b04 bytes af210e94
+ 008d32e8 bytes fe250e94
- 008d0b08 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d32ec ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0b08 bytes a81d00b0
+ 008d32ec bytes a81d00b0
- 008d0b0c ["COPY", "tmp:0:8", ["const:468:8"]]
- 008d0b0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0b0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0b0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d32f0 ["COPY", "tmp:0:8", ["const:e08:8"]]
+ 008d32f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d32f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d32f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0b0c bytes 08a11191
+ 008d32f0 bytes 08213891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-392b6bcd43fd4fbef5bae921561fcce1"></a>

### [`008d0b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0b34.md) → [`008d3318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3318.md) FUN_008d3318

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008d3334",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d0b50",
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
      "008d3334",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008d3334",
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

- 旧版 [`008d0b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0b34.md#insn-008d0b50) · [`008d0b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0b34.md#insn-008d0b5c)
- 新版 [`008d3334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3318.md#insn-008d3334) · [`008d3340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3318.md#insn-008d3340)

~~~diff
- 008d0b50 ["INT_ADD", "register:40f0:8", ["const:8d0b50:8", "const:4:8"]]
- 008d0b50 ["CALL", null, ["ram:47b064:8"]]
+ 008d3334 ["INT_ADD", "register:40f0:8", ["const:8d3334:8", "const:4:8"]]
+ 008d3334 ["CALL", null, ["ram:47d294:8"]]
- 008d0b50 bytes 45a9ee97
+ 008d3334 bytes d8a7ee97
- 008d0b5c ["INT_ADD", "register:40f0:8", ["const:8d0b5c:8", "const:4:8"]]
- 008d0b5c ["CALL", null, ["callee:0047f374:8"]]
+ 008d3340 ["INT_ADD", "register:40f0:8", ["const:8d3340:8", "const:4:8"]]
+ 008d3340 ["CALL", null, ["callee:0047f374:8"]]
- 008d0b5c bytes 7ab1ee97
+ 008d3340 bytes 0db0ee97
~~~


<a id="compare-8ecd9ea7ec2853771ea6230a1841d4a8"></a>

### [`008d0ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0ba0.md) → [`008d3384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3384.md) FUN_008d3384

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3398",
      "incomplete_value": false,
      "site": "008d339c",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0bb4",
      "incomplete_value": false,
      "site": "008d0bb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:4e8:8"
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
      "008d339c",
      "DATA",
      [
        "storage",
        "00c854e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d339c",
      "DATA",
      [
        "storage",
        "00c88e88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0ba0.md#insn-008d0bac) · [`008d0bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0ba0.md#insn-008d0bb0) · [`008d0bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0ba0.md#insn-008d0bb4)
- 新版 [`008d3390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3384.md#insn-008d3390) · [`008d3394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3384.md#insn-008d3394) · [`008d3398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3384.md#insn-008d3398)

~~~diff
- 008d0bac ["INT_ADD", "register:40f0:8", ["const:8d0bac:8", "const:4:8"]]
- 008d0bac ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d3390 ["INT_ADD", "register:40f0:8", ["const:8d3390:8", "const:4:8"]]
+ 008d3390 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0bac bytes 85210e94
+ 008d3390 bytes d4250e94
- 008d0bb0 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d3394 ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0bb0 bytes a81d00b0
+ 008d3394 bytes a81d00b0
- 008d0bb4 ["COPY", "tmp:0:8", ["const:4e8:8"]]
- 008d0bb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0bb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0bb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d3398 ["COPY", "tmp:0:8", ["const:e88:8"]]
+ 008d3398 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3398 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3398 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0bb4 bytes 08a11391
+ 008d3398 bytes 08213a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de9faec1ca5e8b7c4b17bc89d4236142"></a>

### [`008d0bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0bdc.md) → [`008d33c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d33c0.md) FUN_008d33c0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "008d33dc",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d0bf8",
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
      "008d33dc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008d33dc",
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

- 旧版 [`008d0bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0bdc.md#insn-008d0bf8) · [`008d0c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0bdc.md#insn-008d0c04)
- 新版 [`008d33dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d33c0.md#insn-008d33dc) · [`008d33e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d33c0.md#insn-008d33e8)

~~~diff
- 008d0bf8 ["INT_ADD", "register:40f0:8", ["const:8d0bf8:8", "const:4:8"]]
- 008d0bf8 ["CALL", null, ["ram:47b064:8"]]
+ 008d33dc ["INT_ADD", "register:40f0:8", ["const:8d33dc:8", "const:4:8"]]
+ 008d33dc ["CALL", null, ["ram:47d294:8"]]
- 008d0bf8 bytes 1ba9ee97
+ 008d33dc bytes aea7ee97
- 008d0c04 ["INT_ADD", "register:40f0:8", ["const:8d0c04:8", "const:4:8"]]
- 008d0c04 ["CALL", null, ["callee:0047f374:8"]]
+ 008d33e8 ["INT_ADD", "register:40f0:8", ["const:8d33e8:8", "const:4:8"]]
+ 008d33e8 ["CALL", null, ["callee:0047f374:8"]]
- 008d0c04 bytes 50b1ee97
+ 008d33e8 bytes e3afee97
~~~


<a id="compare-e176b299085fe03d3d9f6d2460dc1ef0"></a>

### [`008d0c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0c48.md) → [`008d342c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d342c.md) FUN_008d342c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3440",
      "incomplete_value": false,
      "site": "008d3444",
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
            "const:f08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0c5c",
      "incomplete_value": false,
      "site": "008d0c60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:568:8"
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
      "008d3444",
      "DATA",
      [
        "storage",
        "00c85568",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d3444",
      "DATA",
      [
        "storage",
        "00c88f08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0c48.md#insn-008d0c54) · [`008d0c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0c48.md#insn-008d0c58) · [`008d0c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0c48.md#insn-008d0c5c)
- 新版 [`008d3438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d342c.md#insn-008d3438) · [`008d343c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d342c.md#insn-008d343c) · [`008d3440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d342c.md#insn-008d3440)

~~~diff
- 008d0c54 ["INT_ADD", "register:40f0:8", ["const:8d0c54:8", "const:4:8"]]
- 008d0c54 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d3438 ["INT_ADD", "register:40f0:8", ["const:8d3438:8", "const:4:8"]]
+ 008d3438 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0c54 bytes 5b210e94
+ 008d3438 bytes aa250e94
- 008d0c58 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d343c ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0c58 bytes a81d00b0
+ 008d343c bytes a81d00b0
- 008d0c5c ["COPY", "tmp:0:8", ["const:568:8"]]
- 008d0c5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0c5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0c5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d3440 ["COPY", "tmp:0:8", ["const:f08:8"]]
+ 008d3440 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3440 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3440 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0c5c bytes 08a11591
+ 008d3440 bytes 08213c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2835a69b04d46903109683f9058afb4"></a>

### [`008d0e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0e90.md) → [`008d3674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3674.md) FUN_008d3674

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3688",
      "incomplete_value": false,
      "site": "008d368c",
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
    "old": {
      "definition_site": "008d0ea4",
      "incomplete_value": false,
      "site": "008d0ea8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:5d8:8"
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
      "008d368c",
      "DATA",
      [
        "storage",
        "00c855d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d368c",
      "DATA",
      [
        "storage",
        "00c88f78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0e90.md#insn-008d0e9c) · [`008d0ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0e90.md#insn-008d0ea0) · [`008d0ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0e90.md#insn-008d0ea4)
- 新版 [`008d3680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3674.md#insn-008d3680) · [`008d3684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3674.md#insn-008d3684) · [`008d3688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3674.md#insn-008d3688)

~~~diff
- 008d0e9c ["INT_ADD", "register:40f0:8", ["const:8d0e9c:8", "const:4:8"]]
- 008d0e9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d3680 ["INT_ADD", "register:40f0:8", ["const:8d3680:8", "const:4:8"]]
+ 008d3680 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d0e9c bytes c9200e94
+ 008d3680 bytes 18250e94
- 008d0ea0 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d3684 ["COPY", "register:4040:8", ["const:c88000:8"]]
- 008d0ea0 bytes a81d00b0
+ 008d3684 bytes a81d00b0
- 008d0ea4 ["COPY", "tmp:0:8", ["const:5d8:8"]]
- 008d0ea4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d0ea4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d0ea4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d3688 ["COPY", "tmp:0:8", ["const:f78:8"]]
+ 008d3688 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3688 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3688 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d0ea4 bytes 08611791
+ 008d3688 bytes 08e13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3196208df375815f3a8d1825e630253"></a>

### [`008d0f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0f84.md) → [`008d3768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3768.md) FUN_008d3768

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3774",
      "incomplete_value": false,
      "site": "008d3778",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0f90",
      "incomplete_value": false,
      "site": "008d0f94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "008d3778",
      "DATA",
      [
        "storage",
        "00c85668",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d3778",
      "DATA",
      [
        "storage",
        "00c89008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0f84.md#insn-008d0f8c) · [`008d0f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0f84.md#insn-008d0f90)
- 新版 [`008d3770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3768.md#insn-008d3770) · [`008d3774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3768.md#insn-008d3774)

~~~diff
- 008d0f8c ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008d3770 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008d0f8c bytes a91d00b0
+ 008d3770 bytes a91d00d0
- 008d0f90 ["COPY", "tmp:0:8", ["const:668:8"]]
- 008d0f90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008d0f90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008d0f90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008d3774 ["COPY", "tmp:0:8", ["const:8:8"]]
+ 008d3774 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008d3774 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008d3774 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008d0f90 bytes 29a11991
+ 008d3774 bytes 29210091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97a7d5dde568248e201f63f27995d914"></a>

### [`008d0fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fa8.md) → [`008d378c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d378c.md) FUN_008d378c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d3794",
      "incomplete_value": false,
      "site": "008d3798",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d0fb0",
      "incomplete_value": false,
      "site": "008d0fb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "008d3798",
      "DATA",
      [
        "storage",
        "00c85668",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d3798",
      "DATA",
      [
        "storage",
        "00c89008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d0fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fa8.md#insn-008d0fac) · [`008d0fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fa8.md#insn-008d0fb0) · [`008d0fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fa8.md#insn-008d0fd4)
- 新版 [`008d3790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d378c.md#insn-008d3790) · [`008d3794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d378c.md#insn-008d3794) · [`008d37b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d378c.md#insn-008d37b8)

~~~diff
- 008d0fac ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008d3790 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008d0fac bytes a91d00b0
+ 008d3790 bytes a91d00d0
- 008d0fb0 ["COPY", "tmp:0:8", ["const:668:8"]]
- 008d0fb0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008d0fb0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008d0fb0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008d3794 ["COPY", "tmp:0:8", ["const:8:8"]]
+ 008d3794 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008d3794 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008d3794 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008d0fb0 bytes 29a11991
+ 008d3794 bytes 29210091
- 008d0fd4 ["INT_ADD", "register:40f0:8", ["const:8d0fd4:8", "const:4:8"]]
- 008d0fd4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008d37b8 ["INT_ADD", "register:40f0:8", ["const:8d37b8:8", "const:4:8"]]
+ 008d37b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 008d0fd4 bytes 83200e94
+ 008d37b8 bytes d2240e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b80533d4568a814536dc4b445b7774c0"></a>

### [`008d0fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fe8.md) → [`008d37cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d37cc.md) FUN_008d37cc

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008d37ec",
      "incomplete_value": false,
      "site": "008d37f4",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d1008",
      "incomplete_value": false,
      "site": "008d1010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "008d37f4",
      "DATA",
      [
        "storage",
        "00c85668",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d37f4",
      "DATA",
      [
        "storage",
        "00c89008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d1000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fe8.md#insn-008d1000) · [`008d1004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fe8.md#insn-008d1004) · [`008d1008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d0/008d0fe8.md#insn-008d1008)
- 新版 [`008d37e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d37cc.md#insn-008d37e4) · [`008d37e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d37cc.md#insn-008d37e8) · [`008d37ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d37cc.md#insn-008d37ec)

~~~diff
- 008d1000 ["INT_ADD", "register:40f0:8", ["const:8d1000:8", "const:4:8"]]
- 008d1000 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d37e4 ["INT_ADD", "register:40f0:8", ["const:8d37e4:8", "const:4:8"]]
+ 008d37e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d1000 bytes 70200e94
+ 008d37e4 bytes bf240e94
- 008d1004 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d37e8 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d1004 bytes a81d0090
+ 008d37e8 bytes a81d00d0
- 008d1008 ["COPY", "tmp:0:8", ["const:668:8"]]
- 008d1008 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d1008 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d1008 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d37ec ["COPY", "tmp:0:8", ["const:8:8"]]
+ 008d37ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d37ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d37ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d1008 bytes 08a11991
+ 008d37ec bytes 08210091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5737c8fb5d3d699596621256fd2fc8dc"></a>

### [`008d10a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d10a0.md) → [`008d3884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3884.md) FUN_008d3884

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008d3898",
      "incomplete_value": false,
      "site": "008d38a0",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d10b4",
      "incomplete_value": false,
      "site": "008d10bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "008d38a0",
      "DATA",
      [
        "storage",
        "00c85668",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d38a0",
      "DATA",
      [
        "storage",
        "00c89008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d10b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d10a0.md#insn-008d10b0) · [`008d10b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d10a0.md#insn-008d10b4) · [`008d10e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d10a0.md#insn-008d10e8)
- 新版 [`008d3894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3884.md#insn-008d3894) · [`008d3898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3884.md#insn-008d3898) · [`008d38cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3884.md#insn-008d38cc)

~~~diff
- 008d10b0 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d3894 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d10b0 bytes a81d0090
+ 008d3894 bytes a81d00d0
- 008d10b4 ["COPY", "tmp:0:8", ["const:668:8"]]
- 008d10b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d10b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d10b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d3898 ["COPY", "tmp:0:8", ["const:8:8"]]
+ 008d3898 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3898 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d3898 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d10b4 bytes 08a11991
+ 008d3898 bytes 08210091
- 008d10e8 ["INT_ADD", "register:40f0:8", ["const:8d10e8:8", "const:4:8"]]
- 008d10e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d38cc ["INT_ADD", "register:40f0:8", ["const:8d38cc:8", "const:4:8"]]
+ 008d38cc ["CALL", null, ["callee:00c5cae0:8"]]
- 008d10e8 bytes 36200e94
+ 008d38cc bytes 85240e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c2f7e3b94f69b4ca595571ea991f045"></a>

### [`008d118c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d118c.md) → [`008d3970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3970.md) FUN_008d3970

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 11件 [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0048af68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af68.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0046b528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b528.md) [`0046bbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046bbfc.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0048d198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d198.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.58% / 新版 94.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008d39f4",
      "incomplete_value": true,
      "site": "008d3a00",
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
      "definition_site": "008d1210",
      "incomplete_value": true,
      "site": "008d121c",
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d3be0",
      "value": [
        "leaf",
        "ram:8cb68c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d13fc",
      "value": [
        "leaf",
        "ram:8c8ea8:8"
      ]
    },
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008d3d24",
      "incomplete_value": true,
      "site": "008d3d38",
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
      "definition_site": "008d1540",
      "incomplete_value": true,
      "site": "008d1554",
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
    "ordinal": 19,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008d3b04",
      "DATA",
      [
        "storage",
        "0039b97c",
        null,
        "dword"
      ]
    ],
    [
      "008d3be0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008c8ea8"
      ]
    ]
  ],
  "added": [
    [
      "008d3b04",
      "DATA",
      [
        "storage",
        "003c5f24",
        null,
        "byte[35]"
      ]
    ],
    [
      "008d3be0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008cb68c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d121c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d118c.md#insn-008d121c) · [`008d13fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d118c.md#insn-008d13fc) · [`008d1554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d118c.md#insn-008d1554)
- 新版 [`008d3a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3970.md#insn-008d3a00) · [`008d3be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3970.md#insn-008d3be0) · [`008d3d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d3/008d3970.md#insn-008d3d38)

~~~diff
- 008d121c ["INT_ADD", "register:40f0:8", ["const:8d121c:8", "const:4:8"]]
- 008d121c ["CALL", null, ["callee:00a87bc8:8"]]
+ 008d3a00 ["INT_ADD", "register:40f0:8", ["const:8d3a00:8", "const:4:8"]]
+ 008d3a00 ["CALL", null, ["callee:00a87bc8:8"]]
- 008d121c bytes 95cd0694
+ 008d3a00 bytes 72d00694
- 008d13fc ["INT_ADD", "register:40f0:8", ["const:8d13fc:8", "const:4:8"]]
- 008d13fc ["CALL", null, ["ram:8c8ea8:8"]]
+ 008d3be0 ["INT_ADD", "register:40f0:8", ["const:8d3be0:8", "const:4:8"]]
+ 008d3be0 ["CALL", null, ["ram:8cb68c:8"]]
- 008d13fc bytes abdeff97
+ 008d3be0 bytes abdeff97
- 008d1554 ["INT_ADD", "register:40f0:8", ["const:8d1554:8", "const:4:8"]]
- 008d1554 ["CALL", null, ["callee:00a87bc8:8"]]
+ 008d3d38 ["INT_ADD", "register:40f0:8", ["const:8d3d38:8", "const:4:8"]]
+ 008d3d38 ["CALL", null, ["callee:00a87bc8:8"]]
- 008d1554 bytes c7cc0694
+ 008d3d38 bytes a4cf0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75fbf697ab11184d4a9aad3fd32be499"></a>

### [`008d18a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d18a4.md) → [`008d4088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4088.md) FUN_008d4088

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d409c",
      "incomplete_value": false,
      "site": "008d40a0",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d18b8",
      "incomplete_value": false,
      "site": "008d18bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:6e8:8"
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
      "008d40a0",
      "DATA",
      [
        "storage",
        "00c856e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d40a0",
      "DATA",
      [
        "storage",
        "00c89088",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d18b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d18a4.md#insn-008d18b0) · [`008d18b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d18a4.md#insn-008d18b4) · [`008d18b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d18a4.md#insn-008d18b8)
- 新版 [`008d4094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4088.md#insn-008d4094) · [`008d4098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4088.md#insn-008d4098) · [`008d409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4088.md#insn-008d409c)

~~~diff
- 008d18b0 ["INT_ADD", "register:40f0:8", ["const:8d18b0:8", "const:4:8"]]
- 008d18b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d4094 ["INT_ADD", "register:40f0:8", ["const:8d4094:8", "const:4:8"]]
+ 008d4094 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d18b0 bytes 441e0e94
+ 008d4094 bytes 93220e94
- 008d18b4 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4098 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d18b4 bytes a81d0090
+ 008d4098 bytes a81d00b0
- 008d18b8 ["COPY", "tmp:0:8", ["const:6e8:8"]]
- 008d18b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d18b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d18b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d409c ["COPY", "tmp:0:8", ["const:88:8"]]
+ 008d409c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d409c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d409c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d18b8 bytes 08a11b91
+ 008d409c bytes 08210291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab919c19a8f8f2384c53e1ead8c76ba0"></a>

### [`008d1920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1920.md) → [`008d4104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4104.md) FUN_008d4104

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d4118",
      "incomplete_value": false,
      "site": "008d411c",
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
            "const:108:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d1934",
      "incomplete_value": false,
      "site": "008d1938",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:768:8"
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
      "008d411c",
      "DATA",
      [
        "storage",
        "00c85768",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d411c",
      "DATA",
      [
        "storage",
        "00c89108",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d192c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1920.md#insn-008d192c) · [`008d1930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1920.md#insn-008d1930) · [`008d1934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1920.md#insn-008d1934)
- 新版 [`008d4110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4104.md#insn-008d4110) · [`008d4114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4104.md#insn-008d4114) · [`008d4118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4104.md#insn-008d4118)

~~~diff
- 008d192c ["INT_ADD", "register:40f0:8", ["const:8d192c:8", "const:4:8"]]
- 008d192c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d4110 ["INT_ADD", "register:40f0:8", ["const:8d4110:8", "const:4:8"]]
+ 008d4110 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d192c bytes 251e0e94
+ 008d4110 bytes 74220e94
- 008d1930 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4114 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d1930 bytes a81d0090
+ 008d4114 bytes a81d00b0
- 008d1934 ["COPY", "tmp:0:8", ["const:768:8"]]
- 008d1934 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d1934 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d1934 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d4118 ["COPY", "tmp:0:8", ["const:108:8"]]
+ 008d4118 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4118 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4118 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d1934 bytes 08a11d91
+ 008d4118 bytes 08210491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a393060735a2ded9f8cd78fefd521798"></a>

### [`008d1a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1a3c.md) → [`008d4220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4220.md) FUN_008d4220

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d4234",
      "incomplete_value": false,
      "site": "008d4238",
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
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d1a50",
      "incomplete_value": false,
      "site": "008d1a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "008d4238",
      "DATA",
      [
        "storage",
        "00c857e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d4238",
      "DATA",
      [
        "storage",
        "00c89188",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d1a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1a3c.md#insn-008d1a48) · [`008d1a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1a3c.md#insn-008d1a4c) · [`008d1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1a3c.md#insn-008d1a50)
- 新版 [`008d422c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4220.md#insn-008d422c) · [`008d4230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4220.md#insn-008d4230) · [`008d4234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4220.md#insn-008d4234)

~~~diff
- 008d1a48 ["INT_ADD", "register:40f0:8", ["const:8d1a48:8", "const:4:8"]]
- 008d1a48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d422c ["INT_ADD", "register:40f0:8", ["const:8d422c:8", "const:4:8"]]
+ 008d422c ["CALL", null, ["callee:00c5cae0:8"]]
- 008d1a48 bytes de1d0e94
+ 008d422c bytes 2d220e94
- 008d1a4c ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4230 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d1a4c bytes a81d0090
+ 008d4230 bytes a81d00b0
- 008d1a50 ["COPY", "tmp:0:8", ["const:7e8:8"]]
- 008d1a50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d1a50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d1a50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d4234 ["COPY", "tmp:0:8", ["const:188:8"]]
+ 008d4234 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4234 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4234 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d1a50 bytes 08a11f91
+ 008d4234 bytes 08210691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35db0cc73c69b16373b599ee427807c5"></a>

### [`008d1b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1b8c.md) → [`008d4370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4370.md) FUN_008d4370

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d4384",
      "incomplete_value": false,
      "site": "008d4388",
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
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d1ba0",
      "incomplete_value": false,
      "site": "008d1ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:858:8"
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
      "008d4388",
      "DATA",
      [
        "storage",
        "00c85858",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d4388",
      "DATA",
      [
        "storage",
        "00c891f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d1b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1b8c.md#insn-008d1b98) · [`008d1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1b8c.md#insn-008d1b9c) · [`008d1ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1b8c.md#insn-008d1ba0)
- 新版 [`008d437c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4370.md#insn-008d437c) · [`008d4380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4370.md#insn-008d4380) · [`008d4384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4370.md#insn-008d4384)

~~~diff
- 008d1b98 ["INT_ADD", "register:40f0:8", ["const:8d1b98:8", "const:4:8"]]
- 008d1b98 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008d437c ["INT_ADD", "register:40f0:8", ["const:8d437c:8", "const:4:8"]]
+ 008d437c ["CALL", null, ["callee:00c5cae0:8"]]
- 008d1b98 bytes 8a1d0e94
+ 008d437c bytes d9210e94
- 008d1b9c ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4380 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d1b9c bytes a81d0090
+ 008d4380 bytes a81d00b0
- 008d1ba0 ["COPY", "tmp:0:8", ["const:858:8"]]
- 008d1ba0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d1ba0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d1ba0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d4384 ["COPY", "tmp:0:8", ["const:1f8:8"]]
+ 008d4384 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4384 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4384 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d1ba0 bytes 08612191
+ 008d4384 bytes 08e10791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f4e82f81933b95e143380802279463f"></a>

### [`008d1bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1bb0.md) → [`008d4394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4394.md) FUN_008d4394

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008d4398",
      "incomplete_value": false,
      "site": "008d439c",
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
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d1bb4",
      "incomplete_value": false,
      "site": "008d1bb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:858:8"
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
      "008d439c",
      "DATA",
      [
        "storage",
        "00c85858",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008d439c",
      "DATA",
      [
        "storage",
        "00c891f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d1bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1bb0.md#insn-008d1bb0) · [`008d1bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1bb0.md#insn-008d1bb4)
- 新版 [`008d4394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4394.md#insn-008d4394) · [`008d4398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4394.md#insn-008d4398)

~~~diff
- 008d1bb0 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4394 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d1bb0 bytes a81d0090
+ 008d4394 bytes a81d00b0
- 008d1bb4 ["COPY", "tmp:0:8", ["const:858:8"]]
- 008d1bb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d1bb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d1bb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008d4398 ["COPY", "tmp:0:8", ["const:1f8:8"]]
+ 008d4398 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4398 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008d4398 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d1bb4 bytes 08612191
+ 008d4398 bytes 08e10791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ae0d56e517775a69675fa94129e6d9d"></a>

### [`008d1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1c90.md) → [`008d4474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4474.md) _INIT_171

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 60.45% / 新版 60.45%

CFGの説明率　旧版 93.33% / 新版 82.35%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_store_alignment` 35件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d1cc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d1ce8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d1d0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d1cc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d1ccc",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:008d1ce8",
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
      "008d44a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008d44b0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008d44cc",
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

- 旧版 [`008d1cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1c90.md#insn-008d1cc0) · [`008d1ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1c90.md#insn-008d1ce8) · [`008d1d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d1/008d1c90.md#insn-008d1d0c)

~~~diff
- 008d1cc0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008d1cc0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008d1cc0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d1cc0 bytes a9831ff8
- 008d1ce8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 008d1ce8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008d1ce8 bytes e013813c
- 008d1d0c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 008d1d0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008d1d0c bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af31d51d24ca1c37d6807775b4c13b44"></a>

### [`008d2020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2020.md) → [`008d4804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4804.md) FUN_008d4804

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`008d2fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2fa8.md) · 呼出先 20件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)
- 新版 呼出元 1件 [`008d578c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d578c.md) · 呼出先 20件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 83.64% / 新版 83.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 32件, `call_target` 2件, `store_destination` 7件, `store_value` 24件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008d484c",
      "incomplete_value": false,
      "site": "008d4850",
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
            "const:288:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d2068",
      "incomplete_value": false,
      "site": "008d206c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:8e8:8"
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
      "definition_site": "008d4944",
      "incomplete_value": true,
      "site": "008d4944",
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
      "definition_site": "008d2160",
      "incomplete_value": true,
      "site": "008d2160",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008d495c",
      "incomplete_value": true,
      "site": "008d495c",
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
      "definition_site": "008d2178",
      "incomplete_value": true,
      "site": "008d2178",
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
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008d4850",
      "DATA",
      [
        "storage",
        "00c858e8",
        null,
        "undefined *"
      ]
    ],
    [
      "008d4914",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "008d4934",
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
      "008d4850",
      "DATA",
      [
        "storage",
        "00c89288",
        null,
        "undefined *"
      ]
    ],
    [
      "008d4914",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008d4934",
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

- 旧版 [`008d219c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2020.md#insn-008d219c) · [`008d205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2020.md#insn-008d205c) · [`008d2064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2020.md#insn-008d2064)
- 新版 [`008d4980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4804.md#insn-008d4980) · [`008d4840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4804.md#insn-008d4840) · [`008d4848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4804.md#insn-008d4848)

~~~diff
- 008d219c ["INT_ADD", "register:40f0:8", ["const:8d219c:8", "const:4:8"]]
- 008d219c ["CALL", null, ["callee:006357bc:8"]]
+ 008d4980 ["INT_ADD", "register:40f0:8", ["const:8d4980:8", "const:4:8"]]
+ 008d4980 ["CALL", null, ["callee:006357bc:8"]]
- 008d219c bytes 7685f597
+ 008d4980 bytes 8f83f597
- 008d205c ["INT_ADD", "register:40f0:8", ["const:8d205c:8", "const:4:8"]]
- 008d205c ["CALL", null, ["callee:008d5574:8"]]
+ 008d4840 ["INT_ADD", "register:40f0:8", ["const:8d4840:8", "const:4:8"]]
+ 008d4840 ["CALL", null, ["callee:008d5574:8"]]
- 008d205c bytes 4d030094
+ 008d4840 bytes 4d030094
- 008d2064 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008d4848 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d2064 bytes 881d00f0
+ 008d4848 bytes a81d00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a07e511fa78e3029b7e38f5449385fb"></a>

### [`008d2d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2d90.md) → [`008d5574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d5574.md) FUN_008d5574

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`008d2020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2020.md) [`00a972e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a97/00a972e4.md) · 呼出先 10件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00b3ddec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3ddec.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 2件 [`008d4804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d4/008d4804.md) [`00a9a630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9a/00a9a630.md) · 呼出先 10件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`00b41728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b41/00b41728.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 74.78% / 新版 74.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_destination` 7件, `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008d55a0",
      "incomplete_value": false,
      "site": "008d55a8",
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
            "const:2d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d2dbc",
      "incomplete_value": false,
      "site": "008d2dc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:938:8"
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
      "definition_site": "008d55ec",
      "incomplete_value": true,
      "site": "008d55ec",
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
                "const:42b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d2e08",
      "incomplete_value": true,
      "site": "008d2e08",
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
                "const:7ab:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "008d5604",
      "incomplete_value": true,
      "site": "008d5604",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:d94:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d2e20",
      "incomplete_value": true,
      "site": "008d2e20",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:86:8"
              ]
            ]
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
      "008d55a8",
      "DATA",
      [
        "storage",
        "00c85938",
        null,
        "pointer"
      ]
    ],
    [
      "008d55bc",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "008d55dc",
      "READ",
      [
        "storage",
        "002ab7ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008d55a8",
      "DATA",
      [
        "storage",
        "00c892d8",
        null,
        "pointer"
      ]
    ],
    [
      "008d55bc",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "008d55dc",
      "READ",
      [
        "storage",
        "002ac42b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d2e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2d90.md#insn-008d2e40) · [`008d2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2d90.md#insn-008d2f08) · [`008d2f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d2/008d2d90.md#insn-008d2f44)
- 新版 [`008d5624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d5574.md#insn-008d5624) · [`008d56ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d5574.md#insn-008d56ec) · [`008d5728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d5574.md#insn-008d5728)

~~~diff
- 008d2e40 ["INT_ADD", "register:40f0:8", ["const:8d2e40:8", "const:4:8"]]
- 008d2e40 ["CALL", null, ["callee:00480bac:8"]]
+ 008d5624 ["INT_ADD", "register:40f0:8", ["const:8d5624:8", "const:4:8"]]
+ 008d5624 ["CALL", null, ["callee:00480bac:8"]]
- 008d2e40 bytes cfaeee97
+ 008d5624 bytes 62adee97
- 008d2f08 ["INT_ADD", "register:40f0:8", ["const:8d2f08:8", "const:4:8"]]
- 008d2f08 ["CALL", null, ["callee:00c5caa0:8"]]
+ 008d56ec ["INT_ADD", "register:40f0:8", ["const:8d56ec:8", "const:4:8"]]
+ 008d56ec ["CALL", null, ["callee:00c5caa0:8"]]
- 008d2f08 bytes 9e180e94
+ 008d56ec bytes ed1c0e94
- 008d2f44 ["INT_ADD", "register:40f0:8", ["const:8d2f44:8", "const:4:8"]]
- 008d2f44 ["CALL", null, ["callee:00c5ca80:8"]]
+ 008d5728 ["INT_ADD", "register:40f0:8", ["const:8d5728:8", "const:4:8"]]
+ 008d5728 ["CALL", null, ["callee:00c5ca80:8"]]
- 008d2f44 bytes 87180e94
+ 008d5728 bytes d61c0e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b71b79d2cae3e5894346f269b49cd21a"></a>

### [`008d3218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3218.md) → [`008d59fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d5/008d59fc.md) FUN_008d59fc

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`008aeb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ae/008aeb10.md) [`008d4560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4560.md) [`008daf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf6c.md) · 呼出先 28件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`005d8fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d8fc8.md) [`008b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b827c.md)
- 新版 呼出元 4件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`008b12f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b1/008b12f0.md) [`008d6d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6d44.md) [`008dd750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd750.md) · 呼出先 28件 [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`005db1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005db/005db1f4.md) [`008baa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa5c.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 62.91% / 新版 62.91%

CFGの説明率　旧版 30.14% / 新版 36.07%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `call_target` 1件, `store_destination` 2件, `store_value` 3件, `unresolved_branch_alignment` 22件, `unresolved_call_alignment` 35件, `unresolved_store_alignment` 24件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008d5b0c",
      "incomplete_value": false,
      "site": "008d5b0c",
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
            "const:478:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d3328",
      "incomplete_value": false,
      "site": "008d3328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ad8:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d339c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d33b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008d5a38",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "008d5a44",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008d5a4c",
      "PARAM",
      [
        "storage",
        "00c85910",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "008d5a38",
      "READ",
      [
        "storage",
        "00ca99f8",
        null,
        "undefined8"
      ]
    ],
    [
      "008d5a44",
      "PARAM",
      [
        "storage",
        "00c6aaa8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "008d5a4c",
      "PARAM",
      [
        "storage",
        "00c892b0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3218.md#insn-008d339c) · [`008d33b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3218.md#insn-008d33b8) · [`008d33c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3218.md#insn-008d33c8)

~~~diff
- 008d339c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008d339c ["COPY", "tmp:1:8", ["register:4000:8"]]
- 008d339c ["INT_ADD", "register:4000:8", ["register:4000:8", "const:50:8"]]
- 008d339c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d339c bytes 080405f8
- 008d33b8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 008d33b8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 008d33b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 008d33b8 bytes ff0f00f9
- 008d33c8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 008d33c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008d33c8 bytes c80200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbd3fac466d8ef68929e40c19dba700f"></a>

### [`008d3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md) → [`008d6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6684.md) FUN_008d6684

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`008d3e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3e0c.md) [`008d9a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9a74.md) [`008dada8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md) [`008daf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf6c.md) · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`005dc114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc114.md) [`0071c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c2ec.md) [`0071f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071f/0071f030.md)
- 新版 呼出元 5件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`008d65f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d65f0.md) [`008dc258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc258.md) [`008dd58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md) [`008dd750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd750.md) · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`005de340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005de/005de340.md) [`0071e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071e490.md) [`007211d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00721/007211d8.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.47% / 新版 86.47%

CFGの説明率　旧版 58.49% / 新版 51.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 6件, `store_condition` 1件, `store_value` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d3ed4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d3f74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d3f8c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d3ed4",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d3edc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "008d88a8"
      ]
    ],
    [
      "unmatched:008d3ee0",
      "READ",
      [
        "storage",
        "Stack[-0xf8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008d66b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "008d66c0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "008d88a8"
      ]
    ],
    [
      "008d66c4",
      "READ",
      [
        "storage",
        "Stack[-0xf8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d3ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md#insn-008d3ed4) · [`008d3edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md#insn-008d3edc) · [`008d3ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md#insn-008d3ee8)

~~~diff
- 008d3ed4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008d3ed4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 008d3ed4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d3ed4 bytes a8031ff8
- 008d3edc ["INT_ADD", "register:40f0:8", ["const:8d3edc:8", "const:4:8"]]
- 008d3edc ["CALL", null, ["callee:008d88a8:8"]]
- 008d3edc bytes 7a080094
- 008d3ee8 ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
- 008d3ee8 bytes 60050054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95001767d51b20aa19132765e9b41917"></a>

### [`008d4958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4958.md) → [`008d713c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d7/008d713c.md) FUN_008d713c

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`008aeb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ae/008aeb10.md) [`008d4560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4560.md) · 呼出先 4件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00866e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866e60.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 6件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`008b12f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b1/008b12f0.md) [`008d6d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6d44.md) · 呼出先 4件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00869650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00869/00869650.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.02% / 新版 76.02%

CFGの説明率　旧版 29.51% / 新版 26.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 12件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d4980"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d49a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d49a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d4980",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d4a10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d71fc"
      ]
    ],
    [
      "unmatched:008d4a58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d724c"
      ]
    ]
  ],
  "added": [
    [
      "008d7164",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008d71f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d71fc"
      ]
    ],
    [
      "008d723c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d724c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d4980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4958.md#insn-008d4980) · [`008d49a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4958.md#insn-008d49a0) · [`008d49a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4958.md#insn-008d49a4)

~~~diff
- 008d4980 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 008d4980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008d4980 bytes e80700f9
- 008d49a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 008d49a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008d49a0 bytes 6006803d
- 008d49a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
- 008d49a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 008d49a4 bytes 610e803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ea27bff1c6b46851eeca4462fa2ff13"></a>

### [`008d60c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d60c4.md) → [`008d88a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d88a8.md) FUN_008d88a8

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008d3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005dc700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc700.md) [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`008d6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6684.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005de92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005de/005de92c.md) [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.82% / 新版 84.82%

CFGの説明率　旧版 41.05% / 新版 41.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 9件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d60c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d60c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d60cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d60c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d60cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d60d0",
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
      "008d88ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008d88b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008d88b4",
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

- 旧版 [`008d60c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d60c4.md#insn-008d60c8) · [`008d60cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d60c4.md#insn-008d60cc) · [`008d60d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d60c4.md#insn-008d60d0)

~~~diff
- 008d60c8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008d60c8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008d60c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 008d60c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d60c8 bytes fd7b05a9
- 008d60cc ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 008d60cc ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 008d60cc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 008d60cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d60cc bytes fc6f06a9
- 008d60d0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008d60d0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008d60d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 008d60d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d60d0 bytes fa6707a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-401378284760d5b4062f64e7cb321975"></a>

### [`008d650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md) → [`008d8cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8cf0.md) FUN_008d8cf0

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`008d9ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ec4.md) · 呼出先 12件 [`0048d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c0.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`008bbbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bb/008bbbd4.md) [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) [`008dae5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae5c.md)
- 新版 呼出元 2件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`008dc6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc6a8.md) · 呼出先 12件 [`0048f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f0.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`008be3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008be/008be3b4.md) [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) [`008dd640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd640.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 10.42% / 新版 11.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 19件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6510"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6510"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6514"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d6510",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d6514",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d6518",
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
      "008d8cf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "008d8cf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008d8cfc",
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

- 旧版 [`008d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md#insn-008d6510) · [`008d6514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md#insn-008d6514) · [`008d6518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md#insn-008d6518)

~~~diff
- 008d6510 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008d6510 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008d6510 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 008d6510 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6510 bytes fd7b0da9
- 008d6514 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 008d6514 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 008d6514 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 008d6514 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6514 bytes f6570ea9
- 008d6518 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008d6518 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008d6518 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 008d6518 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6518 bytes f44f0fa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e05fb7be1a3593b6e1b137454511787"></a>

### [`008d67f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md) → [`008d8fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8fd8.md) FUN_008d8fd8

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`008d650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md) · 呼出先 17件 [`0044bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bb14.md) [`00561c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md) [`00561e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md) [`0056205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md)
- 新版 呼出元 2件 [`0043e7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e7f8.md) [`008d8cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8cf0.md) · 呼出先 17件 [`0044dd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dd44.md) [`00563e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md) [`005640c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md) [`0056428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md) [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.08% / 新版 82.08%

CFGの説明率　旧版 39.80% / 新版 41.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6874"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6880"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6884"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d6834",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00768818"
      ]
    ],
    [
      "unmatched:008d6874",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d6880",
      "WRITE",
      [
        "storage",
        "Stack[-0x7f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "008d9018",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076a8c4"
      ]
    ],
    [
      "008d9058",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "008d9064",
      "WRITE",
      [
        "storage",
        "Stack[-0x7f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d6874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md#insn-008d6874) · [`008d6880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md#insn-008d6880) · [`008d6884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d67f4.md#insn-008d6884)

~~~diff
- 008d6874 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 008d6874 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe0:8"]]
- 008d6874 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 008d6874 bytes a8031e38
- 008d6880 ["COPY", "tmp:0:4", ["const:0:4"]]
- 008d6880 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 008d6880 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffd1:8"]]
- 008d6880 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 008d6880 bytes bf131d38
- 008d6884 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008d6884 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:39:8"]]
- 008d6884 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d6884 bytes a99203f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3308fb9f3f9c191ba73c791fbd5ad3f2"></a>

### [`008d6e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6e9c.md) → [`008d9680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9680.md) FUN_008d9680

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 3件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 3件 [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 26.09% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "008d6ec0",
      "incomplete_value": true,
      "site": "008d6ec4",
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
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008d96e0",
      "incomplete_value": true,
      "site": "008d96e4",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008d9704",
      "incomplete_value": true,
      "site": "008d9708",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 8,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`008d6ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6e9c.md#insn-008d6ec4) · [`008d6f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6e9c.md#insn-008d6f00) · [`008d6f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6e9c.md#insn-008d6f24)
- 新版 [`008d96a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9680.md#insn-008d96a8) · [`008d96e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9680.md#insn-008d96e4) · [`008d9708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9680.md#insn-008d9708)

~~~diff
- 008d6ec4 ["INT_ADD", "register:40f0:8", ["const:8d6ec4:8", "const:4:8"]]
- 008d6ec4 ["CALL", null, ["callee:004833c8:8"]]
+ 008d96a8 ["INT_ADD", "register:40f0:8", ["const:8d96a8:8", "const:4:8"]]
+ 008d96a8 ["CALL", null, ["callee:004833c8:8"]]
- 008d6ec4 bytes b5a8ee97
+ 008d96a8 bytes 48a7ee97
- 008d6f00 ["INT_ADD", "register:40f0:8", ["const:8d6f00:8", "const:4:8"]]
- 008d6f00 ["CALL", null, ["callee:00483638:8"]]
+ 008d96e4 ["INT_ADD", "register:40f0:8", ["const:8d96e4:8", "const:4:8"]]
+ 008d96e4 ["CALL", null, ["callee:00483638:8"]]
- 008d6f00 bytes 42a9ee97
+ 008d96e4 bytes d5a7ee97
- 008d6f24 ["INT_ADD", "register:40f0:8", ["const:8d6f24:8", "const:4:8"]]
- 008d6f24 ["CALL", null, ["callee:00483638:8"]]
+ 008d9708 ["INT_ADD", "register:40f0:8", ["const:8d9708:8", "const:4:8"]]
+ 008d9708 ["CALL", null, ["callee:00483638:8"]]
- 008d6f24 bytes 39a9ee97
+ 008d9708 bytes cca7ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b10fdb9daab81648eff334c313884543"></a>

### [`008d6fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6fe4.md) → [`008d97c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d97c8.md) FUN_008d97c8

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 93.08% / 新版 93.08%

CFGの説明率　旧版 13.79% / 新版 10.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6fe8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6fe8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d6fec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d6fe8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d6fec",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d6ff0",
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
      "008d97cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008d97d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008d97d4",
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

- 旧版 [`008d6fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6fe4.md#insn-008d6fe8) · [`008d6fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6fe4.md#insn-008d6fec) · [`008d6ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d6fe4.md#insn-008d6ff0)

~~~diff
- 008d6fe8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008d6fe8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008d6fe8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 008d6fe8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6fe8 bytes fd7b01a9
- 008d6fec ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 008d6fec ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 008d6fec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 008d6fec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6fec bytes fc6f02a9
- 008d6ff0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008d6ff0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008d6ff0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 008d6ff0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d6ff0 bytes fa6703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b53d851b50b57ee6dd1cf9a26812510"></a>

### [`008d71ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d71ec.md) → [`008d99d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d99d0.md) FUN_008d99d0

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 97.10% / 新版 97.10%

CFGの説明率　旧版 80.00% / 新版 71.43%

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
      "site": "008d7238"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008d723c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "008d9a1c"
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
      "unmatched:008d723c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9a7c"
      ]
    ]
  ],
  "added": [
    [
      "008d9a20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9a7c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d7238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d71ec.md#insn-008d7238) · [`008d723c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d71ec.md#insn-008d723c)
- 新版 [`008d9a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d99d0.md#insn-008d9a1c)

~~~diff
- 008d7238 ["COPY", "register:100:1", ["const:0:1"]]
- 008d7238 ["COPY", "register:101:1", ["const:0:1"]]
- 008d7238 ["COPY", "register:102:1", ["const:1:1"]]
- 008d7238 ["COPY", "register:103:1", ["const:1:1"]]
- 008d7238 bytes 4020601e
- 008d723c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 008d723c ["BOOL_OR", "tmp:1:1", ["tmp:0:1", "register:101:1"]]
- 008d723c ["CBRANCH", null, ["local:b10:8", "tmp:1:1"]]
- 008d723c bytes e9020054
+ 008d9a1c ["COPY", "register:100:1", ["const:0:1"]]
+ 008d9a1c ["COPY", "register:101:1", ["const:0:1"]]
+ 008d9a1c ["COPY", "register:102:1", ["const:1:1"]]
+ 008d9a1c ["COPY", "register:103:1", ["const:1:1"]]
+ 008d9a1c bytes 4020601e
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b031f02b172c1df920a80c7a68053649"></a>

### [`008d7300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7300.md) → [`008d9ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9ae4.md) FUN_008d9ae4

採用 · 移動量 `+0x27e4` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-f7bde090e407fb35cc2f0f2c9202dca8"></a>

### [`008d7470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md) → [`008d9c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9c54.md) FUN_008d9c54

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`008dbb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbb0c.md) [`008dc210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc210.md) · 呼出先 3件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`008de2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2f0.md) [`008de9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de9f4.md) · 呼出先 3件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 46.43% / 新版 46.43%

CFGの説明率　旧版 3.14% / 新版 3.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_branch_alignment` 48件, `unresolved_call_alignment` 35件, `unresolved_store_alignment` 45件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d7578"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d757c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d7580"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d74d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9d20"
      ]
    ],
    [
      "008d9cd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:008d7564"
      ]
    ],
    [
      "unmatched:008d7524",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9d30"
      ]
    ]
  ],
  "added": [
    [
      "008d9cbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9d20"
      ]
    ],
    [
      "008d9cd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9d48"
      ]
    ],
    [
      "008d9d08",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008d9d30"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d7578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md#insn-008d7578) · [`008d757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md#insn-008d757c) · [`008d7580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md#insn-008d7580)

~~~diff
- 008d7578 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 008d7578 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe0:8"]]
- 008d7578 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 008d7578 bytes a8031e38
- 008d757c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 008d757c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff1:8"]]
- 008d757c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 008d757c bytes aa131f78
- 008d7580 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffe1:8"]]
- 008d7580 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008d7580 bytes a0139e3c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-619e11ad72abc9cdcfe1b4e0488aa235"></a>

### [`008d7f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7f7c.md) → [`008da760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da760.md) FUN_008da760

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 1件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-e138bdf0e42326f1937eafbbf14ecc29"></a>

### [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) → [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) FUN_008da82c

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) · 呼出先 19件 [`0044bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bb14.md) [`00561c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561c5c.md) [`00561e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561e94.md) [`0056205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/0056205c.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md)
- 新版 呼出元 1件 [`008a1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a1/008a1010.md) · 呼出先 19件 [`0044dd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044d/0044dd44.md) [`00563e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563e8c.md) [`005640c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005640c4.md) [`0056428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/0056428c.md) [`005642d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 71.14% / 新版 71.14%

CFGの説明率　旧版 38.46% / 新版 37.04%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8128"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d812c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8130"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008da864",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00768818"
      ]
    ],
    [
      "unmatched:008d809c",
      "PARAM",
      [
        "storage",
        "002a25b9",
        null,
        "string"
      ]
    ],
    [
      "unmatched:008d80cc",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008da864",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076a8c4"
      ]
    ],
    [
      "008da880",
      "PARAM",
      [
        "storage",
        "002a3218",
        null,
        "string"
      ]
    ],
    [
      "008da8b0",
      "READ",
      [
        "storage",
        "00c9fc58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d8128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md#insn-008d8128) · [`008d812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md#insn-008d812c) · [`008d8130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md#insn-008d8130)

~~~diff
- 008d8128 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 008d8128 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:28:8"]]
- 008d8128 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 008d8128 bytes e8a30039
- 008d812c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 008d812c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:4"]]
- 008d812c bytes ea3300b9
- 008d8130 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008d8130 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:29:8"]]
- 008d8130 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d8130 bytes e99302f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd47d3d5ed272e39bdeff4aa63ccdcbc"></a>

### [`008d855c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md) → [`008dad40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008dad40.md) FUN_008dad40

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 18件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.10% / 新版 81.10%

CFGの説明率　旧版 35.96% / 新版 36.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_condition` 2件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8590"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d85b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d8588",
      "WRITE",
      [
        "storage",
        "Stack[-0x210]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d8590",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d85b0",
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
      "008dad6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x210]",
        null,
        null
      ]
    ],
    [
      "008dad74",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "008dad94",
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

- 旧版 [`008d8588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md#insn-008d8588) · [`008d8590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md#insn-008d8590) · [`008d85b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md#insn-008d85b0)

~~~diff
- 008d8588 ["COPY", "tmp:0:8", ["register:8:8"]]
- 008d8588 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008d8588 bytes e80300f9
- 008d8590 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008d8590 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 008d8590 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008d8590 bytes a8031ff8
- 008d85b0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:48:8"]]
- 008d85b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008d85b0 bytes e82700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1955a86ad522d4178835f4eab1218d63"></a>

### [`008d8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8a50.md) → [`008db234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008db234.md) FUN_008db234

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007c8fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8fec.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`007f0da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0da4.md) · 呼出先 6件 [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 6件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`007cbe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cbe58.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) [`007f3414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3414.md) · 呼出先 6件 [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 89.41% / 新版 89.41%

CFGの説明率　旧版 39.08% / 新版 38.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 2件, `unresolved_branch_alignment` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8a58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d8a54",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d8a58",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d8a5c",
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
      "008db238",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008db23c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008db240",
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

- 旧版 [`008d8a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8a50.md#insn-008d8a54) · [`008d8a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8a50.md#insn-008d8a58) · [`008d8a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8a50.md#insn-008d8a5c)

~~~diff
- 008d8a54 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008d8a54 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008d8a54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 008d8a54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8a54 bytes fd7b04a9
- 008d8a58 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 008d8a58 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 008d8a58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 008d8a58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8a58 bytes fc6f05a9
- 008d8a5c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008d8a5c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008d8a5c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 008d8a5c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8a5c bytes fa6706a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebe87243a9547e549a7465017e12b9c0"></a>

### [`008d8cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8cf8.md) → [`008db4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008db4dc.md) FUN_008db4dc

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008dada8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0071c874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c874.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087975c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00879/0087975c.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 1件 [`008dd58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0071ea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071ea18.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087bf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087b/0087bf44.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.48% / 新版 74.48%

CFGの説明率　旧版 29.27% / 新版 28.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 6件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8cfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8cfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d8d00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d8cfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d8d00",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008d8d04",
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
      "008db4e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008db4e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008db4e8",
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

- 旧版 [`008d8cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8cf8.md#insn-008d8cfc) · [`008d8d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8cf8.md#insn-008d8d00) · [`008d8d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8cf8.md#insn-008d8d04)

~~~diff
- 008d8cfc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008d8cfc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008d8cfc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 008d8cfc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8cfc bytes fd7b0ea9
- 008d8d00 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 008d8d00 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 008d8d00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 008d8d00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8d00 bytes fc6f0fa9
- 008d8d04 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008d8d04 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008d8d04 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 008d8d04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008d8d04 bytes fa6710a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51c017411d177507e24defc0a3b219b1"></a>

### [`008d9244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9244.md) → [`008dba28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dba28.md) FUN_008dba28

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008d94bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94bc.md) · 呼出先 3件 [`00672f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672f48.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008dbca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbca0.md) · 呼出先 3件 [`00674f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674f8c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.75% / 新版 79.75%

CFGの説明率　旧版 50.00% / 新版 49.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d9260"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008d947c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008dba44"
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
      "unmatched:008d9260",
      "DATA",
      [
        "storage",
        "00c858e8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:008d9274",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dba74"
      ]
    ],
    [
      "008dbb18",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dbad4"
      ]
    ]
  ],
  "added": [
    [
      "008dba44",
      "DATA",
      [
        "storage",
        "00c89288",
        null,
        "undefined *"
      ]
    ],
    [
      "008dba58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dba74"
      ]
    ],
    [
      "008dbab8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dbad4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9244.md#insn-008d9260) · [`008d9274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9244.md#insn-008d9274) · [`008d92e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9244.md#insn-008d92e4)
- 新版 [`008dbb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dba28.md#insn-008dbb28)

~~~diff
- 008d9260 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 008d9260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 008d9260 bytes 080000f9
- 008d9274 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 008d9274 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 008d9274 bytes e00000b5
- 008d92e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 008d92e4 ["INT_ADD", "register:40f0:8", ["const:8d92e4:8", "const:4:8"]]
- 008d92e4 ["CALLIND", null, ["register:0:8"]]
+ 008dbb28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008dbb28 ["INT_ADD", "register:40f0:8", ["const:8dbb28:8", "const:4:8"]]
+ 008dbb28 ["CALLIND", null, ["register:0:8"]]
- 008d92e4 bytes 00013fd6
+ 008dbb28 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6205ad988ede60f36b006a98a1c51b9f"></a>

### [`008d94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94e0.md) → [`008dbcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbcc4.md) FUN_008dbcc4

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00672f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672f48.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00674f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674f8c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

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
      "definition_site": "008dbcdc",
      "incomplete_value": false,
      "site": "008dbce0",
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
            "const:2d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d94f8",
      "incomplete_value": false,
      "site": "008d94fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:938:8"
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
      "008dbce0",
      "DATA",
      [
        "storage",
        "00c85938",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008dbce0",
      "DATA",
      [
        "storage",
        "00c892d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d94f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94e0.md#insn-008d94f4) · [`008d94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94e0.md#insn-008d94f8) · [`008d950c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d94e0.md#insn-008d950c)
- 新版 [`008dbcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbcc4.md#insn-008dbcd8) · [`008dbcdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbcc4.md#insn-008dbcdc) · [`008dbcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbcc4.md#insn-008dbcf0)

~~~diff
- 008d94f4 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dbcd8 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d94f4 bytes 681d0090
+ 008dbcd8 bytes 681d00d0
- 008d94f8 ["COPY", "tmp:0:8", ["const:938:8"]]
- 008d94f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d94f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d94f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dbcdc ["COPY", "tmp:0:8", ["const:2d8:8"]]
+ 008dbcdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbcdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbcdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d94f8 bytes 08e12491
+ 008dbcdc bytes 08610b91
- 008d950c ["INT_ADD", "register:40f0:8", ["const:8d950c:8", "const:4:8"]]
- 008d950c ["CALL", null, ["callee:00c58950:8"]]
+ 008dbcf0 ["INT_ADD", "register:40f0:8", ["const:8dbcf0:8", "const:4:8"]]
+ 008dbcf0 ["CALL", null, ["callee:00c58950:8"]]
- 008d950c bytes c5ee0d94
+ 008dbcf0 bytes 18f30d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa809de352c95659d59152de244af1fd"></a>

### [`008d953c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d953c.md) → [`008dbd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd20.md) FUN_008dbd20

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00672f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672f48.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00674f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674f8c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dbd38",
      "incomplete_value": false,
      "site": "008dbd3c",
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
            "const:2d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9554",
      "incomplete_value": false,
      "site": "008d9558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:938:8"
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
      "008dbd3c",
      "DATA",
      [
        "storage",
        "00c85938",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008dbd3c",
      "DATA",
      [
        "storage",
        "00c892d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d953c.md#insn-008d9550) · [`008d9554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d953c.md#insn-008d9554) · [`008d9568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d953c.md#insn-008d9568)
- 新版 [`008dbd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd20.md#insn-008dbd34) · [`008dbd38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd20.md#insn-008dbd38) · [`008dbd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd20.md#insn-008dbd4c)

~~~diff
- 008d9550 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dbd34 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9550 bytes 681d0090
+ 008dbd34 bytes 681d00d0
- 008d9554 ["COPY", "tmp:0:8", ["const:938:8"]]
- 008d9554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d9554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d9554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dbd38 ["COPY", "tmp:0:8", ["const:2d8:8"]]
+ 008dbd38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbd38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbd38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d9554 bytes 08e12491
+ 008dbd38 bytes 08610b91
- 008d9568 ["INT_ADD", "register:40f0:8", ["const:8d9568:8", "const:4:8"]]
- 008d9568 ["CALL", null, ["callee:00c58950:8"]]
+ 008dbd4c ["INT_ADD", "register:40f0:8", ["const:8dbd4c:8", "const:4:8"]]
+ 008dbd4c ["CALL", null, ["callee:00c58950:8"]]
- 008d9568 bytes aeee0d94
+ 008dbd4c bytes 01f30d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb5bbf52b37ff5bb2a0128b156b2ca1d"></a>

### [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) → [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) FUN_008dbd84

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 7件 [`008d3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md) [`008d60c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d60c4.md) [`008d855c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d855c.md) [`008d8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8a50.md) [`008d95b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95b4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 7件 [`008d6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6684.md) [`008d88a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d88a8.md) [`008dad40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008dad40.md) [`008db234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008db234.md) [`008dbd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd98.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "008dbd90",
      "incomplete_value": false,
      "site": "008dbd94",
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
      "definition_site": "008d95ac",
      "incomplete_value": false,
      "site": "008d95b0",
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
      "008dbd90",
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
      "008dbd90",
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

- 旧版 [`008d95b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md#insn-008d95b0) · [`008d95a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md#insn-008d95a8) · [`008d95ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md#insn-008d95ac)
- 新版 [`008dbd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md#insn-008dbd94) · [`008dbd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md#insn-008dbd8c) · [`008dbd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md#insn-008dbd90)

~~~diff
- 008d95b0 ["INT_ADD", "register:40f0:8", ["const:8d95b0:8", "const:4:8"]]
- 008d95b0 ["CALL", null, ["callee:0043dd18:8"]]
+ 008dbd94 ["INT_ADD", "register:40f0:8", ["const:8dbd94:8", "const:4:8"]]
+ 008dbd94 ["CALL", null, ["callee:0043dd18:8"]]
- 008d95b0 bytes 4e89ed97
+ 008dbd94 bytes e187ed97
- 008d95a8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 008dbd8c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 008d95a8 bytes e0ceffd0
+ 008dbd8c bytes e0ceffb0
- 008d95ac ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 008d95ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 008d95ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 008d95ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 008dbd90 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 008dbd90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 008dbd90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 008dbd90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 008d95ac bytes 001c3f91
+ 008dbd90 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-850285eb046f4adc15fb7e7bfc1ae1e0"></a>

### [`008d971c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d971c.md) → [`008dbf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf00.md) FUN_008dbf00

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dbf24",
      "incomplete_value": false,
      "site": "008dbf24",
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
            "const:2f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9740",
      "incomplete_value": false,
      "site": "008d9740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:958:8"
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
      "008dbf24",
      "DATA",
      [
        "storage",
        "00c85958",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008dbf24",
      "DATA",
      [
        "storage",
        "00c892f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d971c.md#insn-008d9730) · [`008d9738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d971c.md#insn-008d9738) · [`008d973c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d971c.md#insn-008d973c)
- 新版 [`008dbf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf00.md#insn-008dbf14) · [`008dbf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf00.md#insn-008dbf1c) · [`008dbf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf00.md#insn-008dbf20)

~~~diff
- 008d9730 ["INT_ADD", "register:40f0:8", ["const:8d9730:8", "const:4:8"]]
- 008d9730 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dbf14 ["INT_ADD", "register:40f0:8", ["const:8dbf14:8", "const:4:8"]]
+ 008dbf14 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d9730 bytes a4fe0d94
+ 008dbf14 bytes f3020e94
- 008d9738 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dbf1c ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9738 bytes 681d0090
+ 008dbf1c bytes 681d00d0
- 008d973c ["COPY", "tmp:0:8", ["const:958:8"]]
- 008d973c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d973c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d973c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dbf20 ["COPY", "tmp:0:8", ["const:2f8:8"]]
+ 008dbf20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbf20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dbf20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d973c bytes 08612591
+ 008dbf20 bytes 08e10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fc55b2659828f419b8c5b1fe1b69187"></a>

### [`008d976c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d976c.md) → [`008dbf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf50.md) FUN_008dbf50

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`008b8d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d7c.md) [`008d98d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98d8.md) [`008d98dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98dc.md) [`00acbebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00acb/00acbebc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`008bb55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb55c.md) [`008dc0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc0bc.md) [`008dc0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc0c0.md) [`00acf21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00acf/00acf21c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.72% / 新版 83.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dbf84",
      "incomplete_value": false,
      "site": "008dbf84",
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
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d97a0",
      "incomplete_value": false,
      "site": "008d97a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008dbf94",
      "value": [
        "leaf",
        "ram:acf21c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d97b0",
      "value": [
        "leaf",
        "ram:acbebc:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008dbf90",
      "incomplete_value": true,
      "site": "008dbf94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:2d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d97ac",
      "incomplete_value": true,
      "site": "008d97b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:d90:8"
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
      "008dbf84",
      "DATA",
      [
        "storage",
        "00c859c8",
        null,
        "undefined *"
      ]
    ],
    [
      "008dbf94",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00acbebc"
      ]
    ],
    [
      "008dbfbc",
      "READ",
      [
        "storage",
        "00c859e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "008dbf84",
      "DATA",
      [
        "storage",
        "00c89368",
        null,
        "undefined *"
      ]
    ],
    [
      "008dbf94",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00acf21c"
      ]
    ],
    [
      "008dbfbc",
      "READ",
      [
        "storage",
        "00c89388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d97b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d976c.md#insn-008d97b0) · [`008d97ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d976c.md#insn-008d97ec) · [`008d9790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d976c.md#insn-008d9790)
- 新版 [`008dbf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf50.md#insn-008dbf94) · [`008dbfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf50.md#insn-008dbfd0) · [`008dbf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbf50.md#insn-008dbf74)

~~~diff
- 008d97b0 ["INT_ADD", "register:40f0:8", ["const:8d97b0:8", "const:4:8"]]
- 008d97b0 ["CALL", null, ["ram:acbebc:8"]]
+ 008dbf94 ["INT_ADD", "register:40f0:8", ["const:8dbf94:8", "const:4:8"]]
+ 008dbf94 ["CALL", null, ["ram:acf21c:8"]]
- 008d97b0 bytes c3c90794
+ 008dbf94 bytes a2cc0794
- 008d97ec ["INT_ADD", "register:40f0:8", ["const:8d97ec:8", "const:4:8"]]
- 008d97ec ["CALL", null, ["callee:008bb55c:8"]]
+ 008dbfd0 ["INT_ADD", "register:40f0:8", ["const:8dbfd0:8", "const:4:8"]]
+ 008dbfd0 ["CALL", null, ["callee:008bb55c:8"]]
- 008d97ec bytes 647dff97
+ 008dbfd0 bytes 637dff97
- 008d9790 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dbf74 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9790 bytes 681d0090
+ 008dbf74 bytes 681d00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43ed856cf0682f32a0eb1f6413648f43"></a>

### [`008d9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9890.md) → [`008dc074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc074.md) FUN_008dc074

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc098",
      "incomplete_value": false,
      "site": "008dc098",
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
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d98b4",
      "incomplete_value": false,
      "site": "008d98b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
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
      "008dc098",
      "DATA",
      [
        "storage",
        "00c859c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc098",
      "DATA",
      [
        "storage",
        "00c89368",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d98a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9890.md#insn-008d98a4) · [`008d98ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9890.md#insn-008d98ac) · [`008d98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9890.md#insn-008d98b0)
- 新版 [`008dc088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc074.md#insn-008dc088) · [`008dc090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc074.md#insn-008dc090) · [`008dc094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc074.md#insn-008dc094)

~~~diff
- 008d98a4 ["INT_ADD", "register:40f0:8", ["const:8d98a4:8", "const:4:8"]]
- 008d98a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dc088 ["INT_ADD", "register:40f0:8", ["const:8dc088:8", "const:4:8"]]
+ 008dc088 ["CALL", null, ["callee:00c5cae0:8"]]
- 008d98a4 bytes 47fe0d94
+ 008dc088 bytes 96020e94
- 008d98ac ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc090 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d98ac bytes 681d0090
+ 008dc090 bytes 681d00b0
- 008d98b0 ["COPY", "tmp:0:8", ["const:9c8:8"]]
- 008d98b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d98b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d98b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc094 ["COPY", "tmp:0:8", ["const:368:8"]]
+ 008dc094 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc094 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc094 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d98b0 bytes 08212791
+ 008dc094 bytes 08a10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a74932cd15be21546a9291b6c87c027f"></a>

### [`008d98c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98c4.md) → [`008dc0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc0a8.md) FUN_008dc0a8

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc0b4",
      "incomplete_value": false,
      "site": "008dc0b4",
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
            "const:368:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d98d0",
      "incomplete_value": false,
      "site": "008d98d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:9c8:8"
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
      "008dc0b4",
      "DATA",
      [
        "storage",
        "00c859c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc0b4",
      "DATA",
      [
        "storage",
        "00c89368",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d98c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98c4.md#insn-008d98c8) · [`008d98cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98c4.md#insn-008d98cc)
- 新版 [`008dc0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc0a8.md#insn-008dc0ac) · [`008dc0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc0a8.md#insn-008dc0b0)

~~~diff
- 008d98c8 ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dc0ac ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008d98c8 bytes 691d0090
+ 008dc0ac bytes 691d00b0
- 008d98cc ["COPY", "tmp:0:8", ["const:9c8:8"]]
- 008d98cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008d98cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008d98cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dc0b0 ["COPY", "tmp:0:8", ["const:368:8"]]
+ 008dc0b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc0b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc0b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008d98cc bytes 29212791
+ 008dc0b0 bytes 29a10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f60e97fbb1e1061b1b8ad49b2b294c1b"></a>

### [`008d9a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9a24.md) → [`008dc208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc208.md) FUN_008dc208

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc22c",
      "incomplete_value": false,
      "site": "008dc22c",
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
            "const:3f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9a48",
      "incomplete_value": false,
      "site": "008d9a48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:a58:8"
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
      "008dc22c",
      "DATA",
      [
        "storage",
        "00c85a58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc22c",
      "DATA",
      [
        "storage",
        "00c893f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9a24.md#insn-008d9a38) · [`008d9a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9a24.md#insn-008d9a40) · [`008d9a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9a24.md#insn-008d9a44)
- 新版 [`008dc21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc208.md#insn-008dc21c) · [`008dc224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc208.md#insn-008dc224) · [`008dc228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc208.md#insn-008dc228)

~~~diff
- 008d9a38 ["INT_ADD", "register:40f0:8", ["const:8d9a38:8", "const:4:8"]]
- 008d9a38 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dc21c ["INT_ADD", "register:40f0:8", ["const:8dc21c:8", "const:4:8"]]
+ 008dc21c ["CALL", null, ["callee:00c5cae0:8"]]
- 008d9a38 bytes e2fd0d94
+ 008dc21c bytes 31020e94
- 008d9a40 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc224 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9a40 bytes 681d0090
+ 008dc224 bytes 681d00b0
- 008d9a44 ["COPY", "tmp:0:8", ["const:a58:8"]]
- 008d9a44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d9a44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d9a44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc228 ["COPY", "tmp:0:8", ["const:3f8:8"]]
+ 008dc228 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc228 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d9a44 bytes 08612991
+ 008dc228 bytes 08e10f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cc6126edaf929c1688bf8b4d937f092"></a>

### [`008d9b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b34.md) → [`008dc318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc318.md) FUN_008dc318

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc33c",
      "incomplete_value": false,
      "site": "008dc33c",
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
            "const:478:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9b58",
      "incomplete_value": false,
      "site": "008d9b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ad8:8"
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
      "008dc33c",
      "DATA",
      [
        "storage",
        "00c85ad8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc33c",
      "DATA",
      [
        "storage",
        "00c89478",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b34.md#insn-008d9b48) · [`008d9b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b34.md#insn-008d9b50) · [`008d9b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b34.md#insn-008d9b54)
- 新版 [`008dc32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc318.md#insn-008dc32c) · [`008dc334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc318.md#insn-008dc334) · [`008dc338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc318.md#insn-008dc338)

~~~diff
- 008d9b48 ["INT_ADD", "register:40f0:8", ["const:8d9b48:8", "const:4:8"]]
- 008d9b48 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dc32c ["INT_ADD", "register:40f0:8", ["const:8dc32c:8", "const:4:8"]]
+ 008dc32c ["CALL", null, ["callee:00c5cae0:8"]]
- 008d9b48 bytes 9efd0d94
+ 008dc32c bytes ed010e94
- 008d9b50 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc334 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9b50 bytes 681d0090
+ 008dc334 bytes 681d00b0
- 008d9b54 ["COPY", "tmp:0:8", ["const:ad8:8"]]
- 008d9b54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d9b54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d9b54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc338 ["COPY", "tmp:0:8", ["const:478:8"]]
+ 008dc338 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc338 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc338 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d9b54 bytes 08612b91
+ 008dc338 bytes 08e11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38ff7ac368c987ffacd8bdc548d02999"></a>

### [`008d9b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b68.md) → [`008dc34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc34c.md) FUN_008dc34c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc358",
      "incomplete_value": false,
      "site": "008dc358",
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
            "const:478:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9b74",
      "incomplete_value": false,
      "site": "008d9b74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ad8:8"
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
      "008dc358",
      "DATA",
      [
        "storage",
        "00c85ad8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc358",
      "DATA",
      [
        "storage",
        "00c89478",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b68.md#insn-008d9b6c) · [`008d9b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9b68.md#insn-008d9b70)
- 新版 [`008dc350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc34c.md#insn-008dc350) · [`008dc354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc34c.md#insn-008dc354)

~~~diff
- 008d9b6c ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dc350 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008d9b6c bytes 691d0090
+ 008dc350 bytes 691d00b0
- 008d9b70 ["COPY", "tmp:0:8", ["const:ad8:8"]]
- 008d9b70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008d9b70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008d9b70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dc354 ["COPY", "tmp:0:8", ["const:478:8"]]
+ 008dc354 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc354 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc354 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008d9b70 bytes 29612b91
+ 008dc354 bytes 29e11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4053b324545495ee3ec3e54308eebaf"></a>

### [`008d9e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9e74.md) → [`008dc658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc658.md) FUN_008dc658

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc67c",
      "incomplete_value": false,
      "site": "008dc67c",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9e98",
      "incomplete_value": false,
      "site": "008d9e98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:bd8:8"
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
      "008dc67c",
      "DATA",
      [
        "storage",
        "00c85bd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc67c",
      "DATA",
      [
        "storage",
        "00c89578",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9e74.md#insn-008d9e88) · [`008d9e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9e74.md#insn-008d9e90) · [`008d9e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9e74.md#insn-008d9e94)
- 新版 [`008dc66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc658.md#insn-008dc66c) · [`008dc674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc658.md#insn-008dc674) · [`008dc678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc658.md#insn-008dc678)

~~~diff
- 008d9e88 ["INT_ADD", "register:40f0:8", ["const:8d9e88:8", "const:4:8"]]
- 008d9e88 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dc66c ["INT_ADD", "register:40f0:8", ["const:8dc66c:8", "const:4:8"]]
+ 008dc66c ["CALL", null, ["callee:00c5cae0:8"]]
- 008d9e88 bytes cefc0d94
+ 008dc66c bytes 1d010e94
- 008d9e90 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc674 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008d9e90 bytes 681d0090
+ 008dc674 bytes 681d00b0
- 008d9e94 ["COPY", "tmp:0:8", ["const:bd8:8"]]
- 008d9e94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008d9e94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008d9e94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc678 ["COPY", "tmp:0:8", ["const:578:8"]]
+ 008dc678 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc678 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc678 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008d9e94 bytes 08612f91
+ 008dc678 bytes 08e11591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca94d8f19f03abad15ddb1cca16002a8"></a>

### [`008d9ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ea8.md) → [`008dc68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc68c.md) FUN_008dc68c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc698",
      "incomplete_value": false,
      "site": "008dc698",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008d9eb4",
      "incomplete_value": false,
      "site": "008d9eb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:bd8:8"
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
      "008dc698",
      "DATA",
      [
        "storage",
        "00c85bd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc698",
      "DATA",
      [
        "storage",
        "00c89578",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008d9eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ea8.md#insn-008d9eac) · [`008d9eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ea8.md#insn-008d9eb0)
- 新版 [`008dc690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc68c.md#insn-008dc690) · [`008dc694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc68c.md#insn-008dc694)

~~~diff
- 008d9eac ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dc690 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008d9eac bytes 691d0090
+ 008dc690 bytes 691d00b0
- 008d9eb0 ["COPY", "tmp:0:8", ["const:bd8:8"]]
- 008d9eb0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008d9eb0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008d9eb0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dc694 ["COPY", "tmp:0:8", ["const:578:8"]]
+ 008dc694 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc694 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dc694 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008d9eb0 bytes 29612f91
+ 008dc694 bytes 29e11591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14bcfc48d742ff4ce3c65ea46ab63a57"></a>

### [`008d9ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ec4.md) → [`008dc6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc6a8.md) FUN_008dc6a8

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008d650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d6/008d650c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008d8cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d8/008d8cf0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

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
      "site": "008dc6c8",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d9ee4",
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
      "site": "008dc6d4",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008d9ef0",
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
      "008dc6c8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "008dc6d4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008dc6c8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "008dc6d4",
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

- 旧版 [`008d9ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ec4.md#insn-008d9ee4) · [`008d9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9ec4.md#insn-008d9ef0)
- 新版 [`008dc6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc6a8.md#insn-008dc6c8) · [`008dc6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc6a8.md#insn-008dc6d4)

~~~diff
- 008d9ee4 ["INT_ADD", "register:40f0:8", ["const:8d9ee4:8", "const:4:8"]]
- 008d9ee4 ["CALL", null, ["ram:47b064:8"]]
+ 008dc6c8 ["INT_ADD", "register:40f0:8", ["const:8dc6c8:8", "const:4:8"]]
+ 008dc6c8 ["CALL", null, ["ram:47d294:8"]]
- 008d9ee4 bytes 6084ee97
+ 008dc6c8 bytes f382ee97
- 008d9ef0 ["INT_ADD", "register:40f0:8", ["const:8d9ef0:8", "const:4:8"]]
- 008d9ef0 ["CALL", null, ["ram:47b064:8"]]
+ 008dc6d4 ["INT_ADD", "register:40f0:8", ["const:8dc6d4:8", "const:4:8"]]
+ 008dc6d4 ["CALL", null, ["ram:47d294:8"]]
- 008d9ef0 bytes 5d84ee97
+ 008dc6d4 bytes f082ee97
~~~


<a id="compare-ee4821977c3faa3592cde1ffb682e9f1"></a>

### [`008d9f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9f98.md) → [`008dc77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc77c.md) FUN_008dc77c

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005979b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b4.md) [`008b81c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b81c4.md) [`008b81cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b81cc.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00599be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599be4.md) [`008ba9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9a4.md) [`008ba9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9ac.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 83.91% / 新版 83.91%

CFGの説明率　旧版 50.00% / 新版 47.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dc86c",
      "incomplete_value": false,
      "site": "008dc86c",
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
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008da088",
      "incomplete_value": false,
      "site": "008da088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008d9fcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008da0d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008d9fcc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dc7d4"
      ]
    ],
    [
      "008dc7b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:008da0c8"
      ]
    ],
    [
      "008dc7b8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008dc7b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dc7d4"
      ]
    ],
    [
      "008dc7b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dc8ac"
      ]
    ],
    [
      "008dc7b8",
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

- 旧版 [`008d9fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9f98.md#insn-008d9fcc) · [`008d9fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9f98.md#insn-008d9fd4) · [`008d9ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9f98.md#insn-008d9ff0)
- 新版 [`008dc7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc77c.md#insn-008dc7b8) · [`008dc7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc77c.md#insn-008dc7d4)

~~~diff
- 008d9fcc ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 008d9fcc bytes 20010054
- 008d9fd4 ["INT_ADD", "register:40f0:8", ["const:8d9fd4:8", "const:4:8"]]
- 008d9fd4 ["CALL", null, ["ram:47b064:8"]]
+ 008dc7b8 ["INT_ADD", "register:40f0:8", ["const:8dc7b8:8", "const:4:8"]]
+ 008dc7b8 ["CALL", null, ["ram:47d294:8"]]
- 008d9fd4 bytes 2484ee97
+ 008dc7b8 bytes b782ee97
- 008d9ff0 ["INT_ADD", "register:40f0:8", ["const:8d9ff0:8", "const:4:8"]]
- 008d9ff0 ["CALL", null, ["ram:47b064:8"]]
+ 008dc7d4 ["INT_ADD", "register:40f0:8", ["const:8dc7d4:8", "const:4:8"]]
+ 008dc7d4 ["CALL", null, ["ram:47d294:8"]]
- 008d9ff0 bytes 1d84ee97
+ 008dc7d4 bytes b082ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a59122298af2d813eedac84ea4b2d6bb"></a>

### [`008da16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da16c.md) → [`008dc950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc950.md) FUN_008dc950

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc974",
      "incomplete_value": false,
      "site": "008dc978",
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
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008da190",
      "incomplete_value": false,
      "site": "008da194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:cc8:8"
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
      "008dc978",
      "DATA",
      [
        "storage",
        "00c85cc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc978",
      "DATA",
      [
        "storage",
        "00c89668",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008da180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da16c.md#insn-008da180) · [`008da18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da16c.md#insn-008da18c) · [`008da190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da16c.md#insn-008da190)
- 新版 [`008dc964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc950.md#insn-008dc964) · [`008dc970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc950.md#insn-008dc970) · [`008dc974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc950.md#insn-008dc974)

~~~diff
- 008da180 ["INT_ADD", "register:40f0:8", ["const:8da180:8", "const:4:8"]]
- 008da180 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dc964 ["INT_ADD", "register:40f0:8", ["const:8dc964:8", "const:4:8"]]
+ 008dc964 ["CALL", null, ["callee:00c5cae0:8"]]
- 008da180 bytes 10fc0d94
+ 008dc964 bytes 5f000e94
- 008da18c ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc970 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008da18c bytes 481d00f0
+ 008dc970 bytes 681d00b0
- 008da190 ["COPY", "tmp:0:8", ["const:cc8:8"]]
- 008da190 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008da190 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008da190 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc974 ["COPY", "tmp:0:8", ["const:668:8"]]
+ 008dc974 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc974 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc974 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008da190 bytes 08213391
+ 008dc974 bytes 08a11991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a508cdfaafde930d1bdbea4518a3bdc7"></a>

### [`008da1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1ac.md) → [`008dc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc990.md) FUN_008dc990

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dc994",
      "incomplete_value": false,
      "site": "008dc998",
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
            "const:668:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008da1b0",
      "incomplete_value": false,
      "site": "008da1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:cc8:8"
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
      "008dc998",
      "DATA",
      [
        "storage",
        "00c85cc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dc998",
      "DATA",
      [
        "storage",
        "00c89668",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008da1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1ac.md#insn-008da1ac) · [`008da1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1ac.md#insn-008da1b0)
- 新版 [`008dc990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc990.md#insn-008dc990) · [`008dc994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc990.md#insn-008dc994)

~~~diff
- 008da1ac ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dc990 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008da1ac bytes 481d00f0
+ 008dc990 bytes 681d00b0
- 008da1b0 ["COPY", "tmp:0:8", ["const:cc8:8"]]
- 008da1b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008da1b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008da1b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dc994 ["COPY", "tmp:0:8", ["const:668:8"]]
+ 008dc994 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc994 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dc994 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008da1b0 bytes 08213391
+ 008dc994 bytes 08a11991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-641f894c151a5a6e5e1c319c791caae9"></a>

### [`008da1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md) → [`008dc9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc9b8.md) FUN_008dc9b8

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 22件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdc4.md) [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md)
- 新版 呼出元 0件  · 呼出先 22件 [`00440144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440144.md) [`0046ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ef64.md) [`0046eff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046eff4.md) [`0046f0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0ac.md) [`005531c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005531c8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.23% / 新版 79.23%

CFGの説明率　旧版 36.49% / 新版 37.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 9件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008da208"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008da230"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008da234"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008da204",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:008da208",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:008da210",
      "READ",
      [
        "storage",
        "00ca5fb8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "008dc9e8",
      "READ",
      [
        "storage",
        "00c9fbb8",
        null,
        "pointer"
      ]
    ],
    [
      "008dc9ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "008dc9f4",
      "READ",
      [
        "storage",
        "00ca9cf8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008da208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md#insn-008da208) · [`008da218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md#insn-008da218) · [`008da230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md#insn-008da230)

~~~diff
- 008da208 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008da208 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 008da208 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008da208 bytes a8031ff8
- 008da218 ["INT_ADD", "register:40f0:8", ["const:8da218:8", "const:4:8"]]
- 008da218 ["CALL", null, ["callee:005531c8:8"]]
- 008da218 bytes 60dbf197
- 008da230 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 008da230 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:40:8"]]
- 008da230 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 008da230 bytes e8030139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4b046ceac8ec24833ca20ccbe9b272e"></a>

### [`008da7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da7ac.md) → [`008dcf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dcf90.md) FUN_008dcf90

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dcf94",
      "incomplete_value": false,
      "site": "008dcf98",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008da7b0",
      "incomplete_value": false,
      "site": "008da7b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:d38:8"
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
      "008dcf98",
      "DATA",
      [
        "storage",
        "00c85d38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dcf98",
      "DATA",
      [
        "storage",
        "00c896d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008da7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da7ac.md#insn-008da7ac) · [`008da7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da7ac.md#insn-008da7b0)
- 新版 [`008dcf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dcf90.md#insn-008dcf90) · [`008dcf94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dcf90.md#insn-008dcf94)

~~~diff
- 008da7ac ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dcf90 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008da7ac bytes 481d00f0
+ 008dcf90 bytes 681d00b0
- 008da7b0 ["COPY", "tmp:0:8", ["const:d38:8"]]
- 008da7b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008da7b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008da7b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dcf94 ["COPY", "tmp:0:8", ["const:6d8:8"]]
+ 008dcf94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dcf94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dcf94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008da7b0 bytes 08e13491
+ 008dcf94 bytes 08611b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-372b1fc978cbe14cc7009493253a3f87"></a>

### [`008da89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da89c.md) → [`008dd080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd080.md) FUN_008dd080

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008b8d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d7c.md) [`008daa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa6c.md) [`008daa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa70.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bb55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb55c.md) [`008dd250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd250.md) [`008dd254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd254.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 68.00% / 新版 77.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_condition` 3件, `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008da8b8"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dd114",
      "incomplete_value": false,
      "site": "008dd114",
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
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008da930",
      "incomplete_value": false,
      "site": "008da930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008dd09c"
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
      "unmatched:008da8b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008da8c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dd104"
      ]
    ],
    [
      "unmatched:008da8d4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "008dd09c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008dd0a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dd104"
      ]
    ],
    [
      "008dd0b8",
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

- 旧版 [`008da8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da89c.md#insn-008da8b8) · [`008da8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da89c.md#insn-008da8c4) · [`008da8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da89c.md#insn-008da8d4)

~~~diff
- 008da8b8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 008da8b8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008da8b8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008da8b8 bytes a8831ff8
- 008da8c4 ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
- 008da8c4 bytes e0020054
- 008da8d4 ["INT_ADD", "register:40f0:8", ["const:8da8d4:8", "const:4:8"]]
- 008da8d4 ["CALL", null, ["ram:47b064:8"]]
- 008da8d4 bytes e481ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81ee9cbd2a22b99835ab2e7180a11ba9"></a>

### [`008daa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa24.md) → [`008dd208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd208.md) FUN_008dd208

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd22c",
      "incomplete_value": false,
      "site": "008dd22c",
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
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daa48",
      "incomplete_value": false,
      "site": "008daa48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "008dd22c",
      "DATA",
      [
        "storage",
        "00c85e48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd22c",
      "DATA",
      [
        "storage",
        "00c897e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa24.md#insn-008daa38) · [`008daa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa24.md#insn-008daa40) · [`008daa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa24.md#insn-008daa44)
- 新版 [`008dd21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd208.md#insn-008dd21c) · [`008dd224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd208.md#insn-008dd224) · [`008dd228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd208.md#insn-008dd228)

~~~diff
- 008daa38 ["INT_ADD", "register:40f0:8", ["const:8daa38:8", "const:4:8"]]
- 008daa38 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd21c ["INT_ADD", "register:40f0:8", ["const:8dd21c:8", "const:4:8"]]
+ 008dd21c ["CALL", null, ["callee:00c5cae0:8"]]
- 008daa38 bytes e2f90d94
+ 008dd21c bytes 31fe0d94
- 008daa40 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd224 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daa40 bytes 481d00f0
+ 008dd224 bytes 681d0090
- 008daa44 ["COPY", "tmp:0:8", ["const:e48:8"]]
- 008daa44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daa44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daa44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd228 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 008dd228 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd228 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daa44 bytes 08213991
+ 008dd228 bytes 08a11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14f8a09d5fefd45e05508585c86dba7f"></a>

### [`008daa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa58.md) → [`008dd23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd23c.md) FUN_008dd23c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd248",
      "incomplete_value": false,
      "site": "008dd248",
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
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daa64",
      "incomplete_value": false,
      "site": "008daa64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "008dd248",
      "DATA",
      [
        "storage",
        "00c85e48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd248",
      "DATA",
      [
        "storage",
        "00c897e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daa5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa58.md#insn-008daa5c) · [`008daa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daa58.md#insn-008daa60)
- 新版 [`008dd240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd23c.md#insn-008dd240) · [`008dd244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd23c.md#insn-008dd244)

~~~diff
- 008daa5c ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dd240 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008daa5c bytes 491d00f0
+ 008dd240 bytes 691d0090
- 008daa60 ["COPY", "tmp:0:8", ["const:e48:8"]]
- 008daa60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008daa60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008daa60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dd244 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 008dd244 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd244 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd244 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008daa60 bytes 29213991
+ 008dd244 bytes 29a11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fd1ff4128f33cc423ea1396517ddee7"></a>

### [`008dab18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab18.md) → [`008dd2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd2fc.md) FUN_008dd2fc

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd308",
      "incomplete_value": false,
      "site": "008dd30c",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dab24",
      "incomplete_value": false,
      "site": "008dab28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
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
      "008dd30c",
      "DATA",
      [
        "storage",
        "00c85ed8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd30c",
      "DATA",
      [
        "storage",
        "00c89878",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab18.md#insn-008dab20) · [`008dab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab18.md#insn-008dab24)
- 新版 [`008dd304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd2fc.md#insn-008dd304) · [`008dd308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd2fc.md#insn-008dd308)

~~~diff
- 008dab20 ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dd304 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008dab20 bytes 491d00f0
+ 008dd304 bytes 691d0090
- 008dab24 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 008dab24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008dab24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008dab24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dd308 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 008dd308 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd308 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd308 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008dab24 bytes 29613b91
+ 008dd308 bytes 29e12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1785d8f006727a1b58bb15ff3601d67f"></a>

### [`008dab3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab3c.md) → [`008dd320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd320.md) FUN_008dd320

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd328",
      "incomplete_value": false,
      "site": "008dd32c",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dab44",
      "incomplete_value": false,
      "site": "008dab48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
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
      "008dd32c",
      "DATA",
      [
        "storage",
        "00c85ed8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd32c",
      "DATA",
      [
        "storage",
        "00c89878",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab3c.md#insn-008dab40) · [`008dab44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab3c.md#insn-008dab44) · [`008dab68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab3c.md#insn-008dab68)
- 新版 [`008dd324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd320.md#insn-008dd324) · [`008dd328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd320.md#insn-008dd328) · [`008dd34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd320.md#insn-008dd34c)

~~~diff
- 008dab40 ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dd324 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008dab40 bytes 491d00f0
+ 008dd324 bytes 691d0090
- 008dab44 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 008dab44 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008dab44 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008dab44 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dd328 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 008dd328 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd328 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd328 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008dab44 bytes 29613b91
+ 008dd328 bytes 29e12191
- 008dab68 ["INT_ADD", "register:40f0:8", ["const:8dab68:8", "const:4:8"]]
- 008dab68 ["CALL", null, ["callee:00c5cb00:8"]]
+ 008dd34c ["INT_ADD", "register:40f0:8", ["const:8dd34c:8", "const:4:8"]]
+ 008dd34c ["CALL", null, ["callee:00c5cb00:8"]]
- 008dab68 bytes 9ef90d94
+ 008dd34c bytes edfd0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ed5fff65e7e0e3c4516e420f9ba7c25"></a>

### [`008dab7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab7c.md) → [`008dd360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd360.md) FUN_008dd360

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 5件 [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dd398",
      "incomplete_value": false,
      "site": "008dd398",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dabb4",
      "incomplete_value": false,
      "site": "008dabb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "008dd398",
      "DATA",
      [
        "storage",
        "00c85ed8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd398",
      "DATA",
      [
        "storage",
        "00c89878",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab7c.md#insn-008dab98) · [`008daba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab7c.md#insn-008daba0) · [`008daba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dab7c.md#insn-008daba4)
- 新版 [`008dd37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd360.md#insn-008dd37c) · [`008dd384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd360.md#insn-008dd384) · [`008dd388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd360.md#insn-008dd388)

~~~diff
- 008dab98 ["INT_ADD", "register:40f0:8", ["const:8dab98:8", "const:4:8"]]
- 008dab98 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd37c ["INT_ADD", "register:40f0:8", ["const:8dd37c:8", "const:4:8"]]
+ 008dd37c ["CALL", null, ["callee:00c5cae0:8"]]
- 008dab98 bytes 8af90d94
+ 008dd37c bytes d9fd0d94
- 008daba0 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd384 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daba0 bytes 481d00f0
+ 008dd384 bytes 681d0090
- 008daba4 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 008daba4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daba4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daba4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd388 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 008dd388 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd388 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd388 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daba4 bytes 08613b91
+ 008dd388 bytes 08e12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-022803efdc062f5ae3b6fc086ace3fd2"></a>

### [`008dac74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dac74.md) → [`008dd458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd458.md) FUN_008dd458

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`008d95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d95a0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 5件 [`008dbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008dbd84.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008dd484",
      "incomplete_value": false,
      "site": "008dd484",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daca0",
      "incomplete_value": false,
      "site": "008daca0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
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
      "008dd484",
      "DATA",
      [
        "storage",
        "00c85ed8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd484",
      "DATA",
      [
        "storage",
        "00c89878",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dac8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dac74.md#insn-008dac8c) · [`008dac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dac74.md#insn-008dac90) · [`008dacf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dac74.md#insn-008dacf0)
- 新版 [`008dd470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd458.md#insn-008dd470) · [`008dd474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd458.md#insn-008dd474) · [`008dd4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd458.md#insn-008dd4d4)

~~~diff
- 008dac8c ["COPY", "register:4048:8", ["const:c85000:8"]]
+ 008dd470 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008dac8c bytes 491d00f0
+ 008dd470 bytes 691d0090
- 008dac90 ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 008dac90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008dac90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008dac90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008dd474 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 008dd474 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd474 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008dd474 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008dac90 bytes 29613b91
+ 008dd474 bytes 29e12191
- 008dacf0 ["INT_ADD", "register:40f0:8", ["const:8dacf0:8", "const:4:8"]]
- 008dacf0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd4d4 ["INT_ADD", "register:40f0:8", ["const:8dd4d4:8", "const:4:8"]]
+ 008dd4d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 008dacf0 bytes 34f90d94
+ 008dd4d4 bytes 83fd0d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab8b59394055fc145e9b7300b42ee85c"></a>

### [`008dada8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md) → [`008dd58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md) FUN_008dd58c

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`008d3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d3/008d3ea0.md) [`008d8cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8cf8.md)
- 新版 呼出元 0件  · 呼出先 3件 [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`008d6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d6/008d6684.md) [`008db4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008db/008db4dc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008dd5bc",
      "incomplete_value": true,
      "site": "008dd5c0",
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
            "const:2080:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dadd8",
      "incomplete_value": true,
      "site": "008daddc",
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
            "const:2078:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`008daddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md#insn-008daddc) · [`008dadc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md#insn-008dadc8) · [`008dade4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dada8.md#insn-008dade4)
- 新版 [`008dd5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md#insn-008dd5c0) · [`008dd5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md#insn-008dd5ac) · [`008dd5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd58c.md#insn-008dd5c8)

~~~diff
- 008daddc ["INT_ADD", "register:40f0:8", ["const:8daddc:8", "const:4:8"]]
- 008daddc ["CALL", null, ["callee:008db4dc:8"]]
+ 008dd5c0 ["INT_ADD", "register:40f0:8", ["const:8dd5c0:8", "const:4:8"]]
+ 008dd5c0 ["CALL", null, ["callee:008db4dc:8"]]
- 008daddc bytes c7f7ff97
+ 008dd5c0 bytes c7f7ff97
- 008dadc8 ["COPY", "register:4040:8", ["const:2078:8"]]
+ 008dd5ac ["COPY", "register:4040:8", ["const:2080:8"]]
- 008dadc8 bytes 080f8452
+ 008dd5ac bytes 08108452
- 008dade4 ["INT_ADD", "register:40f0:8", ["const:8dade4:8", "const:4:8"]]
- 008dade4 ["CALL", null, ["callee:008bccc4:8"]]
+ 008dd5c8 ["INT_ADD", "register:40f0:8", ["const:8dd5c8:8", "const:4:8"]]
+ 008dd5c8 ["CALL", null, ["callee:008bccc4:8"]]
- 008dade4 bytes c07dff97
+ 008dd5c8 bytes bf7dff97
~~~


<a id="compare-7c6c0182de144718b173a14a66e6422e"></a>

### [`008dae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae28.md) → [`008dd60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd60c.md) FUN_008dd60c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd620",
      "incomplete_value": false,
      "site": "008dd624",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dae3c",
      "incomplete_value": false,
      "site": "008dae40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "008dd624",
      "DATA",
      [
        "storage",
        "00c85f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd624",
      "DATA",
      [
        "storage",
        "00c898f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dae34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae28.md#insn-008dae34) · [`008dae38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae28.md#insn-008dae38) · [`008dae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae28.md#insn-008dae3c)
- 新版 [`008dd618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd60c.md#insn-008dd618) · [`008dd61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd60c.md#insn-008dd61c) · [`008dd620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd60c.md#insn-008dd620)

~~~diff
- 008dae34 ["INT_ADD", "register:40f0:8", ["const:8dae34:8", "const:4:8"]]
- 008dae34 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd618 ["INT_ADD", "register:40f0:8", ["const:8dd618:8", "const:4:8"]]
+ 008dd618 ["CALL", null, ["callee:00c5cae0:8"]]
- 008dae34 bytes e3f80d94
+ 008dd618 bytes 32fd0d94
- 008dae38 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd61c ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008dae38 bytes 481d00f0
+ 008dd61c bytes 681d0090
- 008dae3c ["COPY", "tmp:0:8", ["const:f58:8"]]
- 008dae3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008dae3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008dae3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd620 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 008dd620 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd620 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd620 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008dae3c bytes 08613d91
+ 008dd620 bytes 08e12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d566ed024329e20c97e354a3e6121680"></a>

### [`008dae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae4c.md) → [`008dd630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd630.md) FUN_008dd630

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd634",
      "incomplete_value": false,
      "site": "008dd638",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dae50",
      "incomplete_value": false,
      "site": "008dae54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "008dd638",
      "DATA",
      [
        "storage",
        "00c85f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd638",
      "DATA",
      [
        "storage",
        "00c898f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae4c.md#insn-008dae4c) · [`008dae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008dae4c.md#insn-008dae50)
- 新版 [`008dd630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd630.md#insn-008dd630) · [`008dd634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd630.md#insn-008dd634)

~~~diff
- 008dae4c ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd630 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008dae4c bytes 481d00f0
+ 008dd630 bytes 681d0090
- 008dae50 ["COPY", "tmp:0:8", ["const:f58:8"]]
- 008dae50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008dae50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008dae50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd634 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 008dd634 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd634 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd634 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008dae50 bytes 08613d91
+ 008dd634 bytes 08e12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a07989fee0d78047c1f374b4c9de1f6a"></a>

### [`008daea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daea8.md) → [`008dd68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd68c.md) FUN_008dd68c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd6a0",
      "incomplete_value": false,
      "site": "008dd6a4",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daebc",
      "incomplete_value": false,
      "site": "008daec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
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
      "008dd6a4",
      "DATA",
      [
        "storage",
        "00c85fd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd6a4",
      "DATA",
      [
        "storage",
        "00c89978",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daea8.md#insn-008daeb4) · [`008daeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daea8.md#insn-008daeb8) · [`008daebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daea8.md#insn-008daebc)
- 新版 [`008dd698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd68c.md#insn-008dd698) · [`008dd69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd68c.md#insn-008dd69c) · [`008dd6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd68c.md#insn-008dd6a0)

~~~diff
- 008daeb4 ["INT_ADD", "register:40f0:8", ["const:8daeb4:8", "const:4:8"]]
- 008daeb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd698 ["INT_ADD", "register:40f0:8", ["const:8dd698:8", "const:4:8"]]
+ 008dd698 ["CALL", null, ["callee:00c5cae0:8"]]
- 008daeb4 bytes c3f80d94
+ 008dd698 bytes 12fd0d94
- 008daeb8 ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd69c ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daeb8 bytes 481d00f0
+ 008dd69c bytes 681d0090
- 008daebc ["COPY", "tmp:0:8", ["const:fd8:8"]]
- 008daebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd6a0 ["COPY", "tmp:0:8", ["const:978:8"]]
+ 008dd6a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd6a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd6a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daebc bytes 08613f91
+ 008dd6a0 bytes 08e12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8b967d06b03dd5a678de59809247b55"></a>

### [`008daecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daecc.md) → [`008dd6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6b0.md) FUN_008dd6b0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd6b4",
      "incomplete_value": false,
      "site": "008dd6b8",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daed0",
      "incomplete_value": false,
      "site": "008daed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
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
      "008dd6b8",
      "DATA",
      [
        "storage",
        "00c85fd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd6b8",
      "DATA",
      [
        "storage",
        "00c89978",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daecc.md#insn-008daecc) · [`008daed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daecc.md#insn-008daed0)
- 新版 [`008dd6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6b0.md#insn-008dd6b0) · [`008dd6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6b0.md#insn-008dd6b4)

~~~diff
- 008daecc ["COPY", "register:4040:8", ["const:c85000:8"]]
+ 008dd6b0 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daecc bytes 481d00f0
+ 008dd6b0 bytes 681d0090
- 008daed0 ["COPY", "tmp:0:8", ["const:fd8:8"]]
- 008daed0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daed0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daed0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd6b4 ["COPY", "tmp:0:8", ["const:978:8"]]
+ 008dd6b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd6b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd6b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daed0 bytes 08613f91
+ 008dd6b4 bytes 08e12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dd5ed98bcc5bf31b543db5038480063"></a>

### [`008daf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf14.md) → [`008dd6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6f8.md) FUN_008dd6f8

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd718",
      "incomplete_value": false,
      "site": "008dd71c",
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
            "const:9f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daf34",
      "incomplete_value": false,
      "site": "008daf38",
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
            "const:58:8"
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
      "008dd71c",
      "DATA",
      [
        "storage",
        "00c86058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd71c",
      "DATA",
      [
        "storage",
        "00c899f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf14.md#insn-008daf28) · [`008daf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf14.md#insn-008daf30) · [`008daf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf14.md#insn-008daf34)
- 新版 [`008dd70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6f8.md#insn-008dd70c) · [`008dd714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6f8.md#insn-008dd714) · [`008dd718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd6f8.md#insn-008dd718)

~~~diff
- 008daf28 ["INT_ADD", "register:40f0:8", ["const:8daf28:8", "const:4:8"]]
- 008daf28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008dd70c ["INT_ADD", "register:40f0:8", ["const:8dd70c:8", "const:4:8"]]
+ 008dd70c ["CALL", null, ["callee:00c5cae0:8"]]
- 008daf28 bytes a6f80d94
+ 008dd70c bytes f5fc0d94
- 008daf30 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008dd714 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daf30 bytes 681d0090
+ 008dd714 bytes 681d0090
- 008daf34 ["COPY", "tmp:0:8", ["const:58:8"]]
- 008daf34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daf34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daf34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd718 ["COPY", "tmp:0:8", ["const:9f8:8"]]
+ 008dd718 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd718 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd718 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daf34 bytes 08610191
+ 008dd718 bytes 08e12791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-040146bd94c22669c0249f44e87e6fac"></a>

### [`008daf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf4c.md) → [`008dd730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd730.md) FUN_008dd730

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008dd734",
      "incomplete_value": false,
      "site": "008dd738",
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
            "const:9f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008daf50",
      "incomplete_value": false,
      "site": "008daf54",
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
            "const:58:8"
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
      "008dd738",
      "DATA",
      [
        "storage",
        "00c86058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008dd738",
      "DATA",
      [
        "storage",
        "00c899f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008daf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf4c.md#insn-008daf4c) · [`008daf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf4c.md#insn-008daf50)
- 新版 [`008dd730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd730.md#insn-008dd730) · [`008dd734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008dd730.md#insn-008dd734)

~~~diff
- 008daf4c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008dd730 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008daf4c bytes 681d0090
+ 008dd730 bytes 681d0090
- 008daf50 ["COPY", "tmp:0:8", ["const:58:8"]]
- 008daf50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008daf50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008daf50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008dd734 ["COPY", "tmp:0:8", ["const:9f8:8"]]
+ 008dd734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008dd734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008daf50 bytes 08610191
+ 008dd734 bytes 08e12791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffef7cb998edab373fdf799925d66274"></a>

### [`008db6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db6cc.md) → [`008ddeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddeb0.md) FUN_008ddeb0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ddec4",
      "incomplete_value": false,
      "site": "008ddec8",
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
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db6e0",
      "incomplete_value": false,
      "site": "008db6e4",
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
            "const:c8:8"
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
      "008ddec8",
      "DATA",
      [
        "storage",
        "00c860c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ddec8",
      "DATA",
      [
        "storage",
        "00c89a68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db6cc.md#insn-008db6d8) · [`008db6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db6cc.md#insn-008db6dc) · [`008db6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db6cc.md#insn-008db6e0)
- 新版 [`008ddebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddeb0.md#insn-008ddebc) · [`008ddec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddeb0.md#insn-008ddec0) · [`008ddec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddeb0.md#insn-008ddec4)

~~~diff
- 008db6d8 ["INT_ADD", "register:40f0:8", ["const:8db6d8:8", "const:4:8"]]
- 008db6d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ddebc ["INT_ADD", "register:40f0:8", ["const:8ddebc:8", "const:4:8"]]
+ 008ddebc ["CALL", null, ["callee:00c5cae0:8"]]
- 008db6d8 bytes baf60d94
+ 008ddebc bytes 09fb0d94
- 008db6dc ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ddec0 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008db6dc bytes 481d00f0
+ 008ddec0 bytes 681d0090
- 008db6e0 ["COPY", "tmp:0:8", ["const:c8:8"]]
- 008db6e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008db6e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008db6e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ddec4 ["COPY", "tmp:0:8", ["const:a68:8"]]
+ 008ddec4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddec4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddec4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008db6e0 bytes 08210391
+ 008ddec4 bytes 08a12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c3cb9c9f40e54fc9e6d25040d09ccaf"></a>

### [`008db74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db74c.md) → [`008ddf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddf30.md) FUN_008ddf30

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ddf44",
      "incomplete_value": false,
      "site": "008ddf48",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db760",
      "incomplete_value": false,
      "site": "008db764",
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
            "const:148:8"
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
      "008ddf48",
      "DATA",
      [
        "storage",
        "00c86148",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ddf48",
      "DATA",
      [
        "storage",
        "00c89ae8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db74c.md#insn-008db758) · [`008db75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db74c.md#insn-008db75c) · [`008db760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db74c.md#insn-008db760)
- 新版 [`008ddf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddf30.md#insn-008ddf3c) · [`008ddf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddf30.md#insn-008ddf40) · [`008ddf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddf30.md#insn-008ddf44)

~~~diff
- 008db758 ["INT_ADD", "register:40f0:8", ["const:8db758:8", "const:4:8"]]
- 008db758 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ddf3c ["INT_ADD", "register:40f0:8", ["const:8ddf3c:8", "const:4:8"]]
+ 008ddf3c ["CALL", null, ["callee:00c5cae0:8"]]
- 008db758 bytes 9af60d94
+ 008ddf3c bytes e9fa0d94
- 008db75c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ddf40 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008db75c bytes 481d00f0
+ 008ddf40 bytes 681d0090
- 008db760 ["COPY", "tmp:0:8", ["const:148:8"]]
- 008db760 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008db760 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008db760 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ddf44 ["COPY", "tmp:0:8", ["const:ae8:8"]]
+ 008ddf44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddf44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddf44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008db760 bytes 08210591
+ 008ddf44 bytes 08a12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79a3885174a3eb000a99a1f9ef941822"></a>

### [`008db7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db7cc.md) → [`008ddfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddfb0.md) FUN_008ddfb0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008ddfc4",
      "incomplete_value": false,
      "site": "008ddfc8",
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
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db7e0",
      "incomplete_value": false,
      "site": "008db7e4",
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
            "const:1c8:8"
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
      "008ddfc8",
      "DATA",
      [
        "storage",
        "00c861c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008ddfc8",
      "DATA",
      [
        "storage",
        "00c89b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db7cc.md#insn-008db7d8) · [`008db7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db7cc.md#insn-008db7dc) · [`008db7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db7cc.md#insn-008db7e0)
- 新版 [`008ddfbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddfb0.md#insn-008ddfbc) · [`008ddfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddfb0.md#insn-008ddfc0) · [`008ddfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dd/008ddfb0.md#insn-008ddfc4)

~~~diff
- 008db7d8 ["INT_ADD", "register:40f0:8", ["const:8db7d8:8", "const:4:8"]]
- 008db7d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008ddfbc ["INT_ADD", "register:40f0:8", ["const:8ddfbc:8", "const:4:8"]]
+ 008ddfbc ["CALL", null, ["callee:00c5cae0:8"]]
- 008db7d8 bytes 7af60d94
+ 008ddfbc bytes c9fa0d94
- 008db7dc ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008ddfc0 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008db7dc bytes 481d00f0
+ 008ddfc0 bytes 681d0090
- 008db7e0 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 008db7e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008db7e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008db7e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008ddfc4 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 008ddfc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddfc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008ddfc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008db7e0 bytes 08210791
+ 008ddfc4 bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32c275f9eb19af857d1d015a3c00cbb4"></a>

### [`008db84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db84c.md) → [`008de030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de030.md) FUN_008de030

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "008de044",
      "incomplete_value": false,
      "site": "008de048",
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
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db860",
      "incomplete_value": false,
      "site": "008db864",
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
            "const:248:8"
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
      "008de048",
      "DATA",
      [
        "storage",
        "00c86248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de048",
      "DATA",
      [
        "storage",
        "00c89be8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db84c.md#insn-008db858) · [`008db85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db84c.md#insn-008db85c) · [`008db860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db84c.md#insn-008db860)
- 新版 [`008de03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de030.md#insn-008de03c) · [`008de040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de030.md#insn-008de040) · [`008de044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de030.md#insn-008de044)

~~~diff
- 008db858 ["INT_ADD", "register:40f0:8", ["const:8db858:8", "const:4:8"]]
- 008db858 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008de03c ["INT_ADD", "register:40f0:8", ["const:8de03c:8", "const:4:8"]]
+ 008de03c ["CALL", null, ["callee:00c5cae0:8"]]
- 008db858 bytes 5af60d94
+ 008de03c bytes a9fa0d94
- 008db85c ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008de040 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008db85c bytes 481d00f0
+ 008de040 bytes 481d00f0
- 008db860 ["COPY", "tmp:0:8", ["const:248:8"]]
- 008db860 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008db860 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008db860 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008de044 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 008de044 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008de044 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008de044 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008db860 bytes 08210991
+ 008de044 bytes 08a12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa2ebc80b19317cff15a0243655ba393"></a>

### [`008db8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db8c8.md) → [`008de0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0ac.md) FUN_008de0ac

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "008de0b8",
      "incomplete_value": false,
      "site": "008de0c4",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db8d4",
      "incomplete_value": false,
      "site": "008db8e0",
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
            "const:2d8:8"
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
      "008de0c4",
      "DATA",
      [
        "storage",
        "00c862d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de0c4",
      "DATA",
      [
        "storage",
        "00c89c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db8c8.md#insn-008db8d0) · [`008db8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db8c8.md#insn-008db8d4)
- 新版 [`008de0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0ac.md#insn-008de0b4) · [`008de0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0ac.md#insn-008de0b8)

~~~diff
- 008db8d0 ["COPY", "register:4050:8", ["const:c86000:8"]]
+ 008de0b4 ["COPY", "register:4050:8", ["const:c89000:8"]]
- 008db8d0 bytes 4a1d00f0
+ 008de0b4 bytes 4a1d00f0
- 008db8d4 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 008db8d4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 008db8d4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 008db8d4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 008de0b8 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 008de0b8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 008de0b8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 008de0b8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 008db8d4 bytes 4a610b91
+ 008de0b8 bytes 4ae13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94dd2a31ffca0d2fe0722ca653e9580d"></a>

### [`008db90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db90c.md) → [`008de0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0f0.md) FUN_008de0f0

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "008de108",
      "incomplete_value": false,
      "site": "008de114",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db924",
      "incomplete_value": false,
      "site": "008db930",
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
            "const:2d8:8"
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
      "008de114",
      "DATA",
      [
        "storage",
        "00c862d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de114",
      "DATA",
      [
        "storage",
        "00c89c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db90c.md#insn-008db920) · [`008db924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db90c.md#insn-008db924) · [`008db954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db90c.md#insn-008db954)
- 新版 [`008de104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0f0.md#insn-008de104) · [`008de108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0f0.md#insn-008de108) · [`008de138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de0f0.md#insn-008de138)

~~~diff
- 008db920 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008de104 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008db920 bytes 481d00f0
+ 008de104 bytes 481d00f0
- 008db924 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 008db924 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008db924 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008db924 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008de108 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 008de108 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008de108 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008de108 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008db924 bytes 08610b91
+ 008de108 bytes 08e13191
- 008db954 ["COPY", "register:0:8", ["register:4040:8"]]
- 008db954 ["INT_ADD", "register:40f0:8", ["const:8db954:8", "const:4:8"]]
- 008db954 ["CALLIND", null, ["register:0:8"]]
+ 008de138 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de138 ["INT_ADD", "register:40f0:8", ["const:8de138:8", "const:4:8"]]
+ 008de138 ["CALLIND", null, ["register:0:8"]]
- 008db954 bytes 00013fd6
+ 008de138 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10f930c769b527bed87fc473d91c18c4"></a>

### [`008db968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db968.md) → [`008de14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de14c.md) FUN_008de14c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008de174",
      "incomplete_value": false,
      "site": "008de178",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008db990",
      "incomplete_value": false,
      "site": "008db994",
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
            "const:2d8:8"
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
      "008de178",
      "DATA",
      [
        "storage",
        "00c862d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de178",
      "DATA",
      [
        "storage",
        "00c89c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008db97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db968.md#insn-008db97c) · [`008db98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db968.md#insn-008db98c) · [`008db990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008db968.md#insn-008db990)
- 新版 [`008de160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de14c.md#insn-008de160) · [`008de170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de14c.md#insn-008de170) · [`008de174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de14c.md#insn-008de174)

~~~diff
- 008db97c ["INT_ADD", "register:40f0:8", ["const:8db97c:8", "const:4:8"]]
- 008db97c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008de160 ["INT_ADD", "register:40f0:8", ["const:8de160:8", "const:4:8"]]
+ 008de160 ["CALL", null, ["callee:00c5cae0:8"]]
- 008db97c bytes 11f60d94
+ 008de160 bytes 60fa0d94
- 008db98c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008de170 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008db98c bytes 491d00f0
+ 008de170 bytes 491d00f0
- 008db990 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 008db990 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008db990 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008db990 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008de174 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 008de174 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008de174 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008de174 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008db990 bytes 29610b91
+ 008de174 bytes 29e13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e41e68829e9d3ff5ab9118770606dae2"></a>

### [`008dba00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dba00.md) → [`008de1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de1e4.md) FUN_008de1e4

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008de204",
      "incomplete_value": false,
      "site": "008de208",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dba20",
      "incomplete_value": false,
      "site": "008dba24",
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
            "const:2d8:8"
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
      "008de208",
      "DATA",
      [
        "storage",
        "00c862d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de208",
      "DATA",
      [
        "storage",
        "00c89c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dba1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dba00.md#insn-008dba1c) · [`008dba20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dba00.md#insn-008dba20) · [`008dba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dba00.md#insn-008dba44)
- 新版 [`008de200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de1e4.md#insn-008de200) · [`008de204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de1e4.md#insn-008de204) · [`008de228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de1e4.md#insn-008de228)

~~~diff
- 008dba1c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008de200 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008dba1c bytes 491d00f0
+ 008de200 bytes 491d00f0
- 008dba20 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 008dba20 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008dba20 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008dba20 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008de204 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 008de204 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008de204 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008de204 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008dba20 bytes 29610b91
+ 008de204 bytes 29e13191
- 008dba44 ["COPY", "register:0:8", ["register:4040:8"]]
- 008dba44 ["INT_ADD", "register:40f0:8", ["const:8dba44:8", "const:4:8"]]
- 008dba44 ["CALLIND", null, ["register:0:8"]]
+ 008de228 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de228 ["INT_ADD", "register:40f0:8", ["const:8de228:8", "const:4:8"]]
+ 008de228 ["CALLIND", null, ["register:0:8"]]
- 008dba44 bytes 00013fd6
+ 008de228 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92e4f39e3952f6b9f5d726f119ed7838"></a>

### [`008dbb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbb0c.md) → [`008de2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2f0.md) FUN_008de2f0

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00866e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866e60.md) [`008d7470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`00869650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00869/00869650.md) [`008d9c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9c54.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.92% / 新版 98.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "008de3b8",
      "incomplete_value": true,
      "site": "008de3b8",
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
                "const:369:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dbbd4",
      "incomplete_value": true,
      "site": "008dbbd4",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:6e9:8"
              ]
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
      "008de3a0",
      "READ",
      [
        "storage",
        "002a06e9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "008de3a0",
      "READ",
      [
        "storage",
        "002a1369",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dbb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbb0c.md#insn-008dbb50) · [`008dbb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbb0c.md#insn-008dbb70) · [`008dbb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbb0c.md#insn-008dbb7c)
- 新版 [`008de334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2f0.md#insn-008de334) · [`008de354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2f0.md#insn-008de354) · [`008de360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de2f0.md#insn-008de360)

~~~diff
- 008dbb50 ["COPY", "register:0:8", ["register:4040:8"]]
- 008dbb50 ["INT_ADD", "register:40f0:8", ["const:8dbb50:8", "const:4:8"]]
- 008dbb50 ["CALLIND", null, ["register:0:8"]]
+ 008de334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de334 ["INT_ADD", "register:40f0:8", ["const:8de334:8", "const:4:8"]]
+ 008de334 ["CALLIND", null, ["register:0:8"]]
- 008dbb50 bytes 00013fd6
+ 008de334 bytes 00013fd6
- 008dbb70 ["INT_ADD", "register:40f0:8", ["const:8dbb70:8", "const:4:8"]]
- 008dbb70 ["CALL", null, ["callee:00c58920:8"]]
+ 008de354 ["INT_ADD", "register:40f0:8", ["const:8de354:8", "const:4:8"]]
+ 008de354 ["CALL", null, ["callee:00c58920:8"]]
- 008dbb70 bytes 20e50d94
+ 008de354 bytes 73e90d94
- 008dbb7c ["INT_ADD", "register:40f0:8", ["const:8dbb7c:8", "const:4:8"]]
- 008dbb7c ["CALL", null, ["callee:005994cc:8"]]
+ 008de360 ["INT_ADD", "register:40f0:8", ["const:8de360:8", "const:4:8"]]
+ 008de360 ["CALL", null, ["callee:005994cc:8"]]
- 008dbb7c bytes c8edf297
+ 008de360 bytes 5becf297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b272c923dfe3a428dd8124a0083852e1"></a>

### [`008dbfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbfd8.md) → [`008de7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de7bc.md) FUN_008de7bc

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "008de7c8",
      "incomplete_value": false,
      "site": "008de7d4",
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
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dbfe4",
      "incomplete_value": false,
      "site": "008dbff0",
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
            "const:358:8"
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
      "008de7d4",
      "DATA",
      [
        "storage",
        "00c86358",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de7d4",
      "DATA",
      [
        "storage",
        "00c89cf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dbfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbfd8.md#insn-008dbfe0) · [`008dbfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008db/008dbfd8.md#insn-008dbfe4)
- 新版 [`008de7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de7bc.md#insn-008de7c4) · [`008de7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de7bc.md#insn-008de7c8)

~~~diff
- 008dbfe0 ["COPY", "register:4050:8", ["const:c86000:8"]]
+ 008de7c4 ["COPY", "register:4050:8", ["const:c89000:8"]]
- 008dbfe0 bytes 4a1d00f0
+ 008de7c4 bytes 4a1d00f0
- 008dbfe4 ["COPY", "tmp:0:8", ["const:358:8"]]
- 008dbfe4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 008dbfe4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 008dbfe4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 008de7c8 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 008de7c8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 008de7c8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 008de7c8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 008dbfe4 bytes 4a610d91
+ 008de7c8 bytes 4ae13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2bb43b31a81fcd4a46596c62e51bfae"></a>

### [`008dc01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc01c.md) → [`008de800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de800.md) FUN_008de800

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "008de818",
      "incomplete_value": false,
      "site": "008de824",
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
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dc034",
      "incomplete_value": false,
      "site": "008dc040",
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
            "const:358:8"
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
      "008de824",
      "DATA",
      [
        "storage",
        "00c86358",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de824",
      "DATA",
      [
        "storage",
        "00c89cf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dc030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc01c.md#insn-008dc030) · [`008dc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc01c.md#insn-008dc034) · [`008dc064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc01c.md#insn-008dc064)
- 新版 [`008de814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de800.md#insn-008de814) · [`008de818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de800.md#insn-008de818) · [`008de848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de800.md#insn-008de848)

~~~diff
- 008dc030 ["COPY", "register:4040:8", ["const:c86000:8"]]
+ 008de814 ["COPY", "register:4040:8", ["const:c89000:8"]]
- 008dc030 bytes 481d00d0
+ 008de814 bytes 481d00f0
- 008dc034 ["COPY", "tmp:0:8", ["const:358:8"]]
- 008dc034 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008dc034 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008dc034 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 008de818 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 008de818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 008de818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 008de818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008dc034 bytes 08610d91
+ 008de818 bytes 08e13391
- 008dc064 ["COPY", "register:0:8", ["register:4040:8"]]
- 008dc064 ["INT_ADD", "register:40f0:8", ["const:8dc064:8", "const:4:8"]]
- 008dc064 ["CALLIND", null, ["register:0:8"]]
+ 008de848 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008de848 ["INT_ADD", "register:40f0:8", ["const:8de848:8", "const:4:8"]]
+ 008de848 ["CALLIND", null, ["register:0:8"]]
- 008dc064 bytes 00013fd6
+ 008de848 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca6b4747c10b6432085f11527b09f26b"></a>

### [`008dc078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc078.md) → [`008de85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de85c.md) FUN_008de85c

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "008de884",
      "incomplete_value": false,
      "site": "008de888",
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
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dc0a0",
      "incomplete_value": false,
      "site": "008dc0a4",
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
            "const:358:8"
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
      "008de888",
      "DATA",
      [
        "storage",
        "00c86358",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de888",
      "DATA",
      [
        "storage",
        "00c89cf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dc08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc078.md#insn-008dc08c) · [`008dc09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc078.md#insn-008dc09c) · [`008dc0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc078.md#insn-008dc0a0)
- 新版 [`008de870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de85c.md#insn-008de870) · [`008de880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de85c.md#insn-008de880) · [`008de884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de85c.md#insn-008de884)

~~~diff
- 008dc08c ["INT_ADD", "register:40f0:8", ["const:8dc08c:8", "const:4:8"]]
- 008dc08c ["CALL", null, ["callee:00c5cae0:8"]]
+ 008de870 ["INT_ADD", "register:40f0:8", ["const:8de870:8", "const:4:8"]]
+ 008de870 ["CALL", null, ["callee:00c5cae0:8"]]
- 008dc08c bytes 4df40d94
+ 008de870 bytes 9cf80d94
- 008dc09c ["COPY", "register:4048:8", ["const:c86000:8"]]
+ 008de880 ["COPY", "register:4048:8", ["const:c89000:8"]]
- 008dc09c bytes 491d00d0
+ 008de880 bytes 491d00f0
- 008dc0a0 ["COPY", "tmp:0:8", ["const:358:8"]]
- 008dc0a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008dc0a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008dc0a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008de884 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 008de884 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008de884 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008de884 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008dc0a0 bytes 29610d91
+ 008de884 bytes 29e13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f4644cc7b8e02739b8f4f6f870da558"></a>

### [`008dc108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc108.md) → [`008de8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de8ec.md) FUN_008de8ec

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "008de908",
      "incomplete_value": false,
      "site": "008de90c",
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
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008dc124",
      "incomplete_value": false,
      "site": "008dc128",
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
            "const:358:8"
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
      "008de90c",
      "DATA",
      [
        "storage",
        "00c86358",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008de90c",
      "DATA",
      [
        "storage",
        "00c89cf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dc120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc108.md#insn-008dc120) · [`008dc124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc108.md#insn-008dc124) · [`008dc14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc108.md#insn-008dc14c)
- 新版 [`008de904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de8ec.md#insn-008de904) · [`008de908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de8ec.md#insn-008de908) · [`008de930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de8ec.md#insn-008de930)

~~~diff
- 008dc120 ["COPY", "register:4050:8", ["const:c86000:8"]]
+ 008de904 ["COPY", "register:4050:8", ["const:c89000:8"]]
- 008dc120 bytes 4a1d00d0
+ 008de904 bytes 4a1d00f0
- 008dc124 ["COPY", "tmp:0:8", ["const:358:8"]]
- 008dc124 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 008dc124 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 008dc124 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 008de908 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 008de908 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 008de908 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 008de908 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 008dc124 bytes 4a610d91
+ 008de908 bytes 4ae13391
- 008dc14c ["COPY", "register:0:8", ["register:4048:8"]]
- 008dc14c ["INT_ADD", "register:40f0:8", ["const:8dc14c:8", "const:4:8"]]
- 008dc14c ["CALLIND", null, ["register:0:8"]]
+ 008de930 ["COPY", "register:0:8", ["register:4048:8"]]
+ 008de930 ["INT_ADD", "register:40f0:8", ["const:8de930:8", "const:4:8"]]
+ 008de930 ["CALLIND", null, ["register:0:8"]]
- 008dc14c bytes 20013fd6
+ 008de930 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c3b5035a7fb5061eb980d0bb1e7af5b"></a>

### [`008dc210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc210.md) → [`008de9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008de9f4.md) FUN_008de9f4

採用 · 移動量 `+0x27e4` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00866e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866e60.md) [`008d7470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d7/008d7470.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`00869650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00869/00869650.md) [`008d9c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008d9/008d9c54.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.98% / 新版 78.98%

CFGの説明率　旧版 6.52% / 新版 4.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc244"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc39c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008dea28"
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
      "unmatched:008dc2a8",
      "READ",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc2b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dec98"
      ]
    ],
    [
      "008deaf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:008dc3dc"
      ]
    ]
  ],
  "added": [
    [
      "008dea8c",
      "READ",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "008dea94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008dec98"
      ]
    ],
    [
      "008deaf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008debc0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008dc244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc210.md#insn-008dc244) · [`008dc254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc210.md#insn-008dc254) · [`008dc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc210.md#insn-008dc26c)

~~~diff
- 008dc244 ["COPY", "tmp:0:4", ["const:0:4"]]
- 008dc244 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 008dc244 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:91:8"]]
- 008dc244 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 008dc244 bytes bf460239
- 008dc254 ["COPY", "register:0:8", ["register:4040:8"]]
- 008dc254 ["INT_ADD", "register:40f0:8", ["const:8dc254:8", "const:4:8"]]
- 008dc254 ["CALLIND", null, ["register:0:8"]]
- 008dc254 bytes 00013fd6
- 008dc26c ["COPY", "register:0:8", ["register:4048:8"]]
- 008dc26c ["INT_ADD", "register:40f0:8", ["const:8dc26c:8", "const:4:8"]]
- 008dc26c ["CALLIND", null, ["register:0:8"]]
- 008dc26c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d172edac19034493d5ae7214b472a45"></a>

### [`008dc4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc4e0.md) → [`008decc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008de/008decc4.md) _INIT_172

採用 · 移動量 `+0x27e4` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.62% / 新版 83.62%

CFGの説明率　旧版 18.18% / 新版 19.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc510"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc538"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc55c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008dc510",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc51c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:008dc538",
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
      "008decf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "008ded00",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "008ded1c",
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

- 旧版 [`008dc510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc4e0.md#insn-008dc510) · [`008dc538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc4e0.md#insn-008dc538) · [`008dc55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc4e0.md#insn-008dc55c)

~~~diff
- 008dc510 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 008dc510 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 008dc510 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 008dc510 bytes a9831ff8
- 008dc538 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 008dc538 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008dc538 bytes e013813c
- 008dc55c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 008dc55c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 008dc55c bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-940cf129d420717887ec2d85d77d8dc4"></a>

### [`008dc870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc870.md) → [`008df054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008df/008df054.md) FUN_008df054

採用 · 移動量 `+0x27e4` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`008df308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008df/008df308.md) · 呼出先 3件 [`008dc984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc984.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008e1ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e1/008e1ae4.md) · 呼出先 3件 [`008df168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008df/008df168.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 25.00% / 新版 24.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc870"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc870"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008dc874"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008dc870",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc874",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:008dc878",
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
      "008df054",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "008df058",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "008df05c",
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

- 旧版 [`008dc870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc870.md#insn-008dc870) · [`008dc874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc870.md#insn-008dc874) · [`008dc878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008dc/008dc870.md#insn-008dc878)

~~~diff
- 008dc870 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008dc870 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008dc870 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 008dc870 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 008dc870 bytes fd7bbaa9
- 008dc874 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 008dc874 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 008dc874 bytes fb0b00f9
- 008dc878 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 008dc878 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 008dc878 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 008dc878 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008dc878 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


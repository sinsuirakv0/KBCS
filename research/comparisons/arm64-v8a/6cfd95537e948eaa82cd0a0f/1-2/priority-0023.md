# v16.0.4 → v16.1.0 · 最優先の変更候補 (23)

[一覧の目次](README.md)

<a id="compare-28e285636bd682191c0125cc9ee8e1bd"></a>

### [`005b5834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5834.md) → [`005b7a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a60.md) FUN_005b7a60

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7a68",
      "incomplete_value": false,
      "site": "005b7a6c",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b583c",
      "incomplete_value": false,
      "site": "005b5840",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
      "005b7a6c",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7a6c",
      "DATA",
      [
        "storage",
        "00c74420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5834.md#insn-005b5838) · [`005b583c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5834.md#insn-005b583c)
- 新版 [`005b7a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a60.md#insn-005b7a64) · [`005b7a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a60.md#insn-005b7a68)

~~~diff
- 005b5838 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7a64 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5838 bytes c93500f0
+ 005b7a64 bytes e93500b0
- 005b583c ["COPY", "tmp:0:8", ["const:b00:8"]]
- 005b583c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b583c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b583c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7a68 ["COPY", "tmp:0:8", ["const:420:8"]]
+ 005b7a68 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7a68 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7a68 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b583c bytes 29012c91
+ 005b7a68 bytes 29811091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-703478c3a356c285d16a76d14bbda3dc"></a>

### [`005b5854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md) → [`005b7a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a80.md) FUN_005b7a80

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, local_def_use, operands_and_dependencies, store_value

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7a88",
      "incomplete_value": false,
      "site": "005b7a8c",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b585c",
      "incomplete_value": false,
      "site": "005b5860",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005b7aa8",
      "incomplete_value": true,
      "site": "005b7aac",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": {
      "definition_site": "005b587c",
      "incomplete_value": true,
      "site": "005b5880",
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
      "005b7a8c",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7a8c",
      "DATA",
      [
        "storage",
        "00c74420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md#insn-005b5880) · [`005b5858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md#insn-005b5858) · [`005b585c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md#insn-005b585c)
- 新版 [`005b7aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a80.md#insn-005b7aac) · [`005b7a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a80.md#insn-005b7a84) · [`005b7a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a80.md#insn-005b7a88)

~~~diff
- 005b5880 ["INT_ADD", "register:40f0:8", ["const:5b5880:8", "const:4:8"]]
- 005b5880 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b7aac ["INT_ADD", "register:40f0:8", ["const:5b7aac:8", "const:4:8"]]
+ 005b7aac ["CALL", null, ["callee:00c5cb00:8"]]
- 005b5880 bytes 588e1a94
+ 005b7aac bytes 15941a94
- 005b5858 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7a84 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5858 bytes c93500f0
+ 005b7a84 bytes e93500b0
- 005b585c ["COPY", "tmp:0:8", ["const:b00:8"]]
- 005b585c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b585c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b585c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7a88 ["COPY", "tmp:0:8", ["const:420:8"]]
+ 005b7a88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7a88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7a88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b585c bytes 29012c91
+ 005b7a88 bytes 29811091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db49dcfbcdfdaf86e7bc96fc82893e13"></a>

### [`005b5894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md) → [`005b7ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7ac0.md) FUN_005b7ac0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 14.29% / 新版 16.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5894"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5894"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5898"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b5894",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b5898",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b58c4",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7ac0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005b7ac4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "005b7af0",
      "DATA",
      [
        "storage",
        "00c74420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b5894) · [`005b5898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b5898) · [`005b58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b58a8)
- 新版 [`005b7ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7ac0.md#insn-005b7ad4)

~~~diff
- 005b5894 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b5894 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b5894 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 005b5894 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 005b5894 bytes fd7bbea9
- 005b5898 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b5898 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 005b5898 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 005b5898 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b5898 bytes f44f01a9
- 005b58a8 ["INT_ADD", "register:40f0:8", ["const:5b58a8:8", "const:4:8"]]
- 005b58a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b7ad4 ["INT_ADD", "register:40f0:8", ["const:5b7ad4:8", "const:4:8"]]
+ 005b7ad4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b58a8 bytes 468e1a94
+ 005b7ad4 bytes 03941a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6c4bbfd0ce11c13450fc84fa67c4b0c"></a>

### [`005b5910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5910.md) → [`005b7b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b3c.md) FUN_005b7b3c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7b48",
      "incomplete_value": false,
      "site": "005b7b48",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b591c",
      "incomplete_value": false,
      "site": "005b591c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5938"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b7b64"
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
      "005b7b48",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7b48",
      "DATA",
      [
        "storage",
        "00c74420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5910.md#insn-005b5938) · [`005b5914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5910.md#insn-005b5914)
- 新版 [`005b7b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b3c.md#insn-005b7b64) · [`005b7b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b3c.md#insn-005b7b40)

~~~diff
- 005b5938 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:10:8"]]
- 005b5938 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b5938 bytes 2000813c
+ 005b7b64 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:10:8"]]
+ 005b7b64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 005b7b64 bytes 2000813c
- 005b5914 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7b40 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5914 bytes c93500f0
+ 005b7b40 bytes e93500b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0eb71aceebc85f1c47161d286c529345"></a>

### [`005b5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a24.md) → [`005b7c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c50.md) FUN_005b7c50

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005b4758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4758.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b7c70",
      "DATA",
      [
        "storage",
        "002d73a8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b7c70",
      "DATA",
      [
        "storage",
        "002d8068",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a24.md#insn-005b5a38) · [`005b5a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a24.md#insn-005b5a3c) · [`005b5a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a24.md#insn-005b5a40)
- 新版 [`005b7c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c50.md#insn-005b7c64) · [`005b7c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c50.md#insn-005b7c68) · [`005b7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c50.md#insn-005b7c6c)

~~~diff
- 005b5a38 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b5a38 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 005b5a38 ["CBRANCH", null, ["local:b2:8", "tmp:1:1"]]
+ 005b7c64 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 005b7c64 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
+ 005b7c64 ["CBRANCH", null, ["local:b3:8", "tmp:1:1"]]
- 005b5a38 bytes a8000054
+ 005b7c64 bytes a8000054
- 005b5a3c ["COPY", "register:4048:8", ["const:2d7000:8"]]
+ 005b7c68 ["COPY", "register:4048:8", ["const:2d8000:8"]]
- 005b5a3c bytes 09e9ffd0
+ 005b7c68 bytes 09e9ffb0
- 005b5a40 ["COPY", "tmp:0:8", ["const:3a8:8"]]
- 005b5a40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5a40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5a40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7c6c ["COPY", "tmp:0:8", ["const:68:8"]]
+ 005b7c6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7c6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7c6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5a40 bytes 29a10e91
+ 005b7c6c bytes 29a10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-324b8f490cd78bc6f3fbf3457a4fdf47"></a>

### [`005b5a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md) → [`005b7cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cb8.md) FUN_005b7cb8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7cdc",
      "incomplete_value": false,
      "site": "005b7cdc",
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
            "const:530:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5ab0",
      "incomplete_value": false,
      "site": "005b5ab0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:c10:8"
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
      "005b7cdc",
      "DATA",
      [
        "storage",
        "00c70c10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7cdc",
      "DATA",
      [
        "storage",
        "00c74530",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md#insn-005b5aa0) · [`005b5aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md#insn-005b5aa8) · [`005b5aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md#insn-005b5aac)
- 新版 [`005b7ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cb8.md#insn-005b7ccc) · [`005b7cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cb8.md#insn-005b7cd4) · [`005b7cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cb8.md#insn-005b7cd8)

~~~diff
- 005b5aa0 ["INT_ADD", "register:40f0:8", ["const:5b5aa0:8", "const:4:8"]]
- 005b5aa0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b7ccc ["INT_ADD", "register:40f0:8", ["const:5b7ccc:8", "const:4:8"]]
+ 005b7ccc ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5aa0 bytes c88d1a94
+ 005b7ccc bytes 85931a94
- 005b5aa8 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b7cd4 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5aa8 bytes c83500f0
+ 005b7cd4 bytes e83500b0
- 005b5aac ["COPY", "tmp:0:8", ["const:c10:8"]]
- 005b5aac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5aac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5aac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b7cd8 ["COPY", "tmp:0:8", ["const:530:8"]]
+ 005b7cd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7cd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7cd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5aac bytes 08413091
+ 005b7cd8 bytes 08c11491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c44d05fc8fc7961390436739872a914e"></a>

### [`005b5ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ac0.md) → [`005b7cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cec.md) FUN_005b7cec

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7cf8",
      "incomplete_value": false,
      "site": "005b7cf8",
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
            "const:530:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5acc",
      "incomplete_value": false,
      "site": "005b5acc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:c10:8"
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
      "005b7cf8",
      "DATA",
      [
        "storage",
        "00c70c10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7cf8",
      "DATA",
      [
        "storage",
        "00c74530",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ac0.md#insn-005b5ac4) · [`005b5ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ac0.md#insn-005b5ac8)
- 新版 [`005b7cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cec.md#insn-005b7cf0) · [`005b7cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7cec.md#insn-005b7cf4)

~~~diff
- 005b5ac4 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7cf0 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5ac4 bytes c93500f0
+ 005b7cf0 bytes e93500b0
- 005b5ac8 ["COPY", "tmp:0:8", ["const:c10:8"]]
- 005b5ac8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ac8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ac8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7cf4 ["COPY", "tmp:0:8", ["const:530:8"]]
+ 005b7cf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7cf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7cf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5ac8 bytes 29413091
+ 005b7cf4 bytes 29c11491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1c5aece6e490b2eeeab5abe5297ab84"></a>

### [`005b5b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b44.md) → [`005b7d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d70.md) FUN_005b7d70

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7d7c",
      "incomplete_value": false,
      "site": "005b7d7c",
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
            "const:5b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5b50",
      "incomplete_value": false,
      "site": "005b5b50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:c90:8"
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
      "005b7d7c",
      "DATA",
      [
        "storage",
        "00c70c90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7d7c",
      "DATA",
      [
        "storage",
        "00c745b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b44.md#insn-005b5b48) · [`005b5b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b44.md#insn-005b5b4c)
- 新版 [`005b7d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d70.md#insn-005b7d74) · [`005b7d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d70.md#insn-005b7d78)

~~~diff
- 005b5b48 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7d74 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5b48 bytes c93500f0
+ 005b7d74 bytes e93500b0
- 005b5b4c ["COPY", "tmp:0:8", ["const:c90:8"]]
- 005b5b4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5b4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5b4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7d78 ["COPY", "tmp:0:8", ["const:5b0:8"]]
+ 005b7d78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7d78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7d78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5b4c bytes 29413291
+ 005b7d78 bytes 29c11691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1865a673178eee53f810194f12c81b1"></a>

### [`005b5bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md) → [`005b7df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7df0.md) FUN_005b7df0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5bc8"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7e14",
      "incomplete_value": false,
      "site": "005b7e14",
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
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5be8",
      "incomplete_value": false,
      "site": "005b5be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b7df4"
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
      "unmatched:005b5bc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "005b7e14",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7df4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "005b7e14",
      "DATA",
      [
        "storage",
        "00c74630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md#insn-005b5bc8) · [`005b5bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md#insn-005b5bd8)
- 新版 [`005b7df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7df0.md#insn-005b7df4) · [`005b7e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7df0.md#insn-005b7e04)

~~~diff
- 005b5bc8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 005b5bc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 005b5bc8 bytes f30b00f9
+ 005b7df4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
+ 005b7df4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 005b7df4 bytes f30b00f9
- 005b5bd8 ["INT_ADD", "register:40f0:8", ["const:5b5bd8:8", "const:4:8"]]
- 005b5bd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b7e04 ["INT_ADD", "register:40f0:8", ["const:5b7e04:8", "const:4:8"]]
+ 005b7e04 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5bd8 bytes 7a8d1a94
+ 005b7e04 bytes 37931a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c49fee3a5f2d8cbaae242008c499ce6"></a>

### [`005b5bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bf8.md) → [`005b7e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e24.md) FUN_005b7e24

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7e30",
      "incomplete_value": false,
      "site": "005b7e30",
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
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5c04",
      "incomplete_value": false,
      "site": "005b5c04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:d10:8"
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
      "005b7e30",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7e30",
      "DATA",
      [
        "storage",
        "00c74630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bf8.md#insn-005b5bfc) · [`005b5c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bf8.md#insn-005b5c00)
- 新版 [`005b7e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e24.md#insn-005b7e28) · [`005b7e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e24.md#insn-005b7e2c)

~~~diff
- 005b5bfc ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7e28 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5bfc bytes c93500f0
+ 005b7e28 bytes e93500b0
- 005b5c00 ["COPY", "tmp:0:8", ["const:d10:8"]]
- 005b5c00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5c00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5c00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b7e2c ["COPY", "tmp:0:8", ["const:630:8"]]
+ 005b7e2c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7e2c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b7e2c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5c00 bytes 29413491
+ 005b7e2c bytes 29c11891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a7146861ab478c738cbf731216d1ca7"></a>

### [`005b5c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md) → [`005b7e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e40.md) FUN_005b7e40

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) [`005b5e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e74.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00490d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md) [`005b80a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80a0.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7ebc",
      "incomplete_value": false,
      "site": "005b7ec4",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5c90",
      "incomplete_value": false,
      "site": "005b5c98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b7e6c",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b5c40",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "005b7e6c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "005b7ec4",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ],
    [
      "005b7f5c",
      "READ",
      [
        "storage",
        "00c70d90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7e6c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "005b7ec4",
      "DATA",
      [
        "storage",
        "00c746a0",
        null,
        "pointer"
      ]
    ],
    [
      "005b7f5c",
      "READ",
      [
        "storage",
        "00c746b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c40) · [`005b5c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c44) · [`005b5c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c88)
- 新版 [`005b7e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e40.md#insn-005b7e6c) · [`005b7e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e40.md#insn-005b7e70) · [`005b7eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e40.md#insn-005b7eb4)

~~~diff
- 005b5c40 ["INT_ADD", "register:40f0:8", ["const:5b5c40:8", "const:4:8"]]
- 005b5c40 ["CALL", null, ["ram:48d068:8"]]
+ 005b7e6c ["INT_ADD", "register:40f0:8", ["const:5b7e6c:8", "const:4:8"]]
+ 005b7e6c ["CALL", null, ["ram:48f298:8"]]
- 005b5c40 bytes 0a5dfb97
+ 005b7e6c bytes 0b5dfb97
- 005b5c44 ["INT_ADD", "register:40f0:8", ["const:5b5c44:8", "const:4:8"]]
- 005b5c44 ["CALL", null, ["callee:00490d80:8"]]
+ 005b7e70 ["INT_ADD", "register:40f0:8", ["const:5b7e70:8", "const:4:8"]]
+ 005b7e70 ["CALL", null, ["callee:00490d80:8"]]
- 005b5c44 bytes c363fb97
+ 005b7e70 bytes c463fb97
- 005b5c88 ["INT_ADD", "register:40f0:8", ["const:5b5c88:8", "const:4:8"]]
- 005b5c88 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b7eb4 ["INT_ADD", "register:40f0:8", ["const:5b7eb4:8", "const:4:8"]]
+ 005b7eb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5c88 bytes 4e8d1a94
+ 005b7eb4 bytes 0b931a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9458e311e62ffbef66804b05cc37928"></a>

### [`005b5e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e34.md) → [`005b8060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8060.md) FUN_005b8060

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8064",
      "incomplete_value": false,
      "site": "005b8068",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5e38",
      "incomplete_value": false,
      "site": "005b5e3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:d80:8"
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
      "005b8068",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b8068",
      "DATA",
      [
        "storage",
        "00c746a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e34.md#insn-005b5e34) · [`005b5e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e34.md#insn-005b5e38)
- 新版 [`005b8060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8060.md#insn-005b8060) · [`005b8064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8060.md#insn-005b8064)

~~~diff
- 005b5e34 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b8060 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5e34 bytes c83500f0
+ 005b8060 bytes e8350090
- 005b5e38 ["COPY", "tmp:0:8", ["const:d80:8"]]
- 005b5e38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8064 ["COPY", "tmp:0:8", ["const:6a0:8"]]
+ 005b8064 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8064 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8064 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5e38 bytes 08013691
+ 005b8064 bytes 08811a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01a5c9406bccbeeaf37455a7f67f06bf"></a>

### [`005b5e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md) → [`005b8070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8070.md) FUN_005b8070

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8080",
      "incomplete_value": false,
      "site": "005b8088",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5e54",
      "incomplete_value": false,
      "site": "005b5e5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:d80:8"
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
      "005b8088",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b8088",
      "DATA",
      [
        "storage",
        "00c746a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md#insn-005b5e50) · [`005b5e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md#insn-005b5e54) · [`005b5e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md#insn-005b5e60)
- 新版 [`005b807c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8070.md#insn-005b807c) · [`005b8080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8070.md#insn-005b8080) · [`005b808c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8070.md#insn-005b808c)

~~~diff
- 005b5e50 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b807c ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5e50 bytes c83500f0
+ 005b807c bytes e8350090
- 005b5e54 ["COPY", "tmp:0:8", ["const:d80:8"]]
- 005b5e54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8080 ["COPY", "tmp:0:8", ["const:6a0:8"]]
+ 005b8080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5e54 bytes 08013691
+ 005b8080 bytes 08811a91
- 005b5e60 ["INT_ADD", "register:40f0:8", ["const:5b5e60:8", "const:4:8"]]
- 005b5e60 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005b808c ["INT_ADD", "register:40f0:8", ["const:5b808c:8", "const:4:8"]]
+ 005b808c ["CALL", null, ["callee:00c5caf0:8"]]
- 005b5e60 bytes dc8c1a94
+ 005b808c bytes 99921a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-552a6d35c29537025fca4824cf997ae3"></a>

### [`005b5e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md) → [`005b80bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80bc.md) FUN_005b80bc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b80e0",
      "incomplete_value": false,
      "site": "005b80e0",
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
            "const:700:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5eb4",
      "incomplete_value": false,
      "site": "005b5eb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
      "005b80e0",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b80e0",
      "DATA",
      [
        "storage",
        "00c74700",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md#insn-005b5ea4) · [`005b5eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md#insn-005b5eac) · [`005b5eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md#insn-005b5eb0)
- 新版 [`005b80d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80bc.md#insn-005b80d0) · [`005b80d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80bc.md#insn-005b80d8) · [`005b80dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80bc.md#insn-005b80dc)

~~~diff
- 005b5ea4 ["INT_ADD", "register:40f0:8", ["const:5b5ea4:8", "const:4:8"]]
- 005b5ea4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b80d0 ["INT_ADD", "register:40f0:8", ["const:5b80d0:8", "const:4:8"]]
+ 005b80d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5ea4 bytes c78c1a94
+ 005b80d0 bytes 84921a94
- 005b5eac ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b80d8 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5eac bytes c83500f0
+ 005b80d8 bytes e8350090
- 005b5eb0 ["COPY", "tmp:0:8", ["const:de0:8"]]
- 005b5eb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5eb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5eb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b80dc ["COPY", "tmp:0:8", ["const:700:8"]]
+ 005b80dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b80dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b80dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5eb0 bytes 08813791
+ 005b80dc bytes 08011c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0c16096d9c0a25276f00783ff5d04ff"></a>

### [`005b5ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ec4.md) → [`005b80f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80f0.md) FUN_005b80f0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b80fc",
      "incomplete_value": false,
      "site": "005b80fc",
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
            "const:700:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5ed0",
      "incomplete_value": false,
      "site": "005b5ed0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:de0:8"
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
      "005b80fc",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b80fc",
      "DATA",
      [
        "storage",
        "00c74700",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ec4.md#insn-005b5ec8) · [`005b5ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ec4.md#insn-005b5ecc)
- 新版 [`005b80f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80f0.md#insn-005b80f4) · [`005b80f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b80f0.md#insn-005b80f8)

~~~diff
- 005b5ec8 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b80f4 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b5ec8 bytes c93500f0
+ 005b80f4 bytes e9350090
- 005b5ecc ["COPY", "tmp:0:8", ["const:de0:8"]]
- 005b5ecc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ecc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ecc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b80f8 ["COPY", "tmp:0:8", ["const:700:8"]]
+ 005b80f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b80f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b80f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5ecc bytes 29813791
+ 005b80f8 bytes 29011c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a85a6a0999623da4cbfb63de68f2d90f"></a>

### [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) → [`005b810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b810c.md) FUN_005b810c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) [`005b26f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00490d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md) [`005b491c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "site": "005b8128",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b5efc",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "005b8128",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ],
  "added": [
    [
      "005b8128",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md#insn-005b5efc) · [`005b5f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md#insn-005b5f00)
- 新版 [`005b8128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b810c.md#insn-005b8128) · [`005b812c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b810c.md#insn-005b812c)

~~~diff
- 005b5efc ["INT_ADD", "register:40f0:8", ["const:5b5efc:8", "const:4:8"]]
- 005b5efc ["CALL", null, ["ram:48d068:8"]]
+ 005b8128 ["INT_ADD", "register:40f0:8", ["const:5b8128:8", "const:4:8"]]
+ 005b8128 ["CALL", null, ["ram:48f298:8"]]
- 005b5efc bytes 5b5cfb97
+ 005b8128 bytes 5c5cfb97
- 005b5f00 ["INT_ADD", "register:40f0:8", ["const:5b5f00:8", "const:4:8"]]
- 005b5f00 ["CALL", null, ["callee:00490d80:8"]]
+ 005b812c ["INT_ADD", "register:40f0:8", ["const:5b812c:8", "const:4:8"]]
+ 005b812c ["CALL", null, ["callee:00490d80:8"]]
- 005b5f00 bytes 1463fb97
+ 005b812c bytes 1563fb97
~~~


<a id="compare-1cbed875f87cfb6a96702b457e83fcc8"></a>

### [`005b5f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md) → [`005b8180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8180.md) FUN_005b8180

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b81a0",
      "incomplete_value": false,
      "site": "005b81a4",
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
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5f74",
      "incomplete_value": false,
      "site": "005b5f78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:e70:8"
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
      "005b81a4",
      "DATA",
      [
        "storage",
        "00c70e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b81a4",
      "DATA",
      [
        "storage",
        "00c74790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md#insn-005b5f68) · [`005b5f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md#insn-005b5f70) · [`005b5f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md#insn-005b5f74)
- 新版 [`005b8194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8180.md#insn-005b8194) · [`005b819c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8180.md#insn-005b819c) · [`005b81a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8180.md#insn-005b81a0)

~~~diff
- 005b5f68 ["INT_ADD", "register:40f0:8", ["const:5b5f68:8", "const:4:8"]]
- 005b5f68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8194 ["INT_ADD", "register:40f0:8", ["const:5b8194:8", "const:4:8"]]
+ 005b8194 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5f68 bytes 968c1a94
+ 005b8194 bytes 53921a94
- 005b5f70 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b819c ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5f70 bytes c83500f0
+ 005b819c bytes e8350090
- 005b5f74 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 005b5f74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5f74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5f74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b81a0 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 005b81a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b81a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b81a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5f74 bytes 08c13991
+ 005b81a0 bytes 08411e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53faba8c5f962d04107f9935d7a60d83"></a>

### [`005b5ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md) → [`005b8228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8228.md) FUN_005b8228

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b824c",
      "incomplete_value": false,
      "site": "005b824c",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6020",
      "incomplete_value": false,
      "site": "005b6020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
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
      "005b824c",
      "DATA",
      [
        "storage",
        "00c70ef0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b824c",
      "DATA",
      [
        "storage",
        "00c74810",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md#insn-005b6010) · [`005b6018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md#insn-005b6018) · [`005b601c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md#insn-005b601c)
- 新版 [`005b823c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8228.md#insn-005b823c) · [`005b8244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8228.md#insn-005b8244) · [`005b8248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8228.md#insn-005b8248)

~~~diff
- 005b6010 ["INT_ADD", "register:40f0:8", ["const:5b6010:8", "const:4:8"]]
- 005b6010 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b823c ["INT_ADD", "register:40f0:8", ["const:5b823c:8", "const:4:8"]]
+ 005b823c ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6010 bytes 6c8c1a94
+ 005b823c bytes 29921a94
- 005b6018 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b8244 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6018 bytes c83500d0
+ 005b8244 bytes e8350090
- 005b601c ["COPY", "tmp:0:8", ["const:ef0:8"]]
- 005b601c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b601c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b601c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8248 ["COPY", "tmp:0:8", ["const:810:8"]]
+ 005b8248 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8248 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8248 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b601c bytes 08c13b91
+ 005b8248 bytes 08412091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61f027c86289c537d034f3bb2c8d6ace"></a>

### [`005b6030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6030.md) → [`005b825c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b825c.md) FUN_005b825c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8268",
      "incomplete_value": false,
      "site": "005b8268",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b603c",
      "incomplete_value": false,
      "site": "005b603c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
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
      "005b8268",
      "DATA",
      [
        "storage",
        "00c70ef0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8268",
      "DATA",
      [
        "storage",
        "00c74810",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6030.md#insn-005b6034) · [`005b6038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6030.md#insn-005b6038)
- 新版 [`005b8260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b825c.md#insn-005b8260) · [`005b8264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b825c.md#insn-005b8264)

~~~diff
- 005b6034 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b8260 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6034 bytes c93500d0
+ 005b8260 bytes e9350090
- 005b6038 ["COPY", "tmp:0:8", ["const:ef0:8"]]
- 005b6038 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6038 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6038 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8264 ["COPY", "tmp:0:8", ["const:810:8"]]
+ 005b8264 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8264 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8264 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6038 bytes 29c13b91
+ 005b8264 bytes 29412091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50d41e815dace3adea2cbfc089879acc"></a>

### [`005b6090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md) → [`005b82bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82bc.md) FUN_005b82bc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b82e0",
      "incomplete_value": false,
      "site": "005b82e0",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b60b4",
      "incomplete_value": false,
      "site": "005b60b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:f70:8"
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
      "005b82e0",
      "DATA",
      [
        "storage",
        "00c70f70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b82e0",
      "DATA",
      [
        "storage",
        "00c74890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b60a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md#insn-005b60a4) · [`005b60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md#insn-005b60ac) · [`005b60b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md#insn-005b60b0)
- 新版 [`005b82d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82bc.md#insn-005b82d0) · [`005b82d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82bc.md#insn-005b82d8) · [`005b82dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82bc.md#insn-005b82dc)

~~~diff
- 005b60a4 ["INT_ADD", "register:40f0:8", ["const:5b60a4:8", "const:4:8"]]
- 005b60a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b82d0 ["INT_ADD", "register:40f0:8", ["const:5b82d0:8", "const:4:8"]]
+ 005b82d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b60a4 bytes 478c1a94
+ 005b82d0 bytes 04921a94
- 005b60ac ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b82d8 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b60ac bytes c83500d0
+ 005b82d8 bytes e8350090
- 005b60b0 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 005b60b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b60b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b60b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b82dc ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005b82dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b82dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b82dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b60b0 bytes 08c13d91
+ 005b82dc bytes 08412291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c5410285769f3eb52e4e80476d5eca7"></a>

### [`005b60c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60c4.md) → [`005b82f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82f0.md) FUN_005b82f0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b82fc",
      "incomplete_value": false,
      "site": "005b82fc",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b60d0",
      "incomplete_value": false,
      "site": "005b60d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:f70:8"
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
      "005b82fc",
      "DATA",
      [
        "storage",
        "00c70f70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b82fc",
      "DATA",
      [
        "storage",
        "00c74890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b60c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60c4.md#insn-005b60c8) · [`005b60cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60c4.md#insn-005b60cc)
- 新版 [`005b82f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82f0.md#insn-005b82f4) · [`005b82f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b82f0.md#insn-005b82f8)

~~~diff
- 005b60c8 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b82f4 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b60c8 bytes c93500d0
+ 005b82f4 bytes e9350090
- 005b60cc ["COPY", "tmp:0:8", ["const:f70:8"]]
- 005b60cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b60cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b60cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b82f8 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005b82f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b82f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b82f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b60cc bytes 29c13d91
+ 005b82f8 bytes 29412291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb9e6d20d38dd6026377efdbce3d2193"></a>

### [`005b61b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md) → [`005b83e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b83e4.md) FUN_005b83e4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8408",
      "incomplete_value": false,
      "site": "005b8408",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b61dc",
      "incomplete_value": false,
      "site": "005b61dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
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
      "005b8408",
      "DATA",
      [
        "storage",
        "00c70ff0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8408",
      "DATA",
      [
        "storage",
        "00c74910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b61cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md#insn-005b61cc) · [`005b61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md#insn-005b61d4) · [`005b61d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md#insn-005b61d8)
- 新版 [`005b83f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b83e4.md#insn-005b83f8) · [`005b8400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b83e4.md#insn-005b8400) · [`005b8404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b83e4.md#insn-005b8404)

~~~diff
- 005b61cc ["INT_ADD", "register:40f0:8", ["const:5b61cc:8", "const:4:8"]]
- 005b61cc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b83f8 ["INT_ADD", "register:40f0:8", ["const:5b83f8:8", "const:4:8"]]
+ 005b83f8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b61cc bytes fd8b1a94
+ 005b83f8 bytes ba911a94
- 005b61d4 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b8400 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b61d4 bytes c83500d0
+ 005b8400 bytes e8350090
- 005b61d8 ["COPY", "tmp:0:8", ["const:ff0:8"]]
- 005b61d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b61d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b61d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8404 ["COPY", "tmp:0:8", ["const:910:8"]]
+ 005b8404 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8404 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8404 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b61d8 bytes 08c13f91
+ 005b8404 bytes 08412491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0726999fd62dea0ba081c157b180283e"></a>

### [`005b61ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61ec.md) → [`005b8418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8418.md) FUN_005b8418

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8424",
      "incomplete_value": false,
      "site": "005b8424",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b61f8",
      "incomplete_value": false,
      "site": "005b61f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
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
      "005b8424",
      "DATA",
      [
        "storage",
        "00c70ff0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8424",
      "DATA",
      [
        "storage",
        "00c74910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b61f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61ec.md#insn-005b61f0) · [`005b61f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61ec.md#insn-005b61f4)
- 新版 [`005b841c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8418.md#insn-005b841c) · [`005b8420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8418.md#insn-005b8420)

~~~diff
- 005b61f0 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b841c ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b61f0 bytes c93500d0
+ 005b841c bytes e9350090
- 005b61f4 ["COPY", "tmp:0:8", ["const:ff0:8"]]
- 005b61f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b61f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b61f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8420 ["COPY", "tmp:0:8", ["const:910:8"]]
+ 005b8420 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8420 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8420 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b61f4 bytes 29c13f91
+ 005b8420 bytes 29412491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-142ccc5968d076b6fd71f47f84e06e69"></a>

### [`005b6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md) → [`005b84b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b84b4.md) FUN_005b84b4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b84b8",
      "incomplete_value": false,
      "site": "005b84bc",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b628c",
      "incomplete_value": false,
      "site": "005b6290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6298"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b84c4"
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
      "005b84bc",
      "DATA",
      [
        "storage",
        "00c71070",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b84bc",
      "DATA",
      [
        "storage",
        "00c74990",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md#insn-005b6298) · [`005b6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md#insn-005b6288)
- 新版 [`005b84c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b84b4.md#insn-005b84c4) · [`005b84b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b84b4.md#insn-005b84b4)

~~~diff
- 005b6298 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:8:8"]]
- 005b6298 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b6298 bytes 2080803c
+ 005b84c4 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:8:8"]]
+ 005b84c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 005b84c4 bytes 2080803c
- 005b6288 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b84b4 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6288 bytes c83500f0
+ 005b84b4 bytes e8350090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-887f1fd16cc59ec6617a7f0634e600cd"></a>

### [`005b63a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md) → [`005b85d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b85d0.md) FUN_005b85d0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b85f0",
      "incomplete_value": false,
      "site": "005b85f4",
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
            "const:a20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b63c4",
      "incomplete_value": false,
      "site": "005b63c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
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
      "005b85f4",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b85f4",
      "DATA",
      [
        "storage",
        "00c74a20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b63b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63b8) · [`005b63c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63c0) · [`005b63c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63c4)
- 新版 [`005b85e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b85d0.md#insn-005b85e4) · [`005b85ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b85d0.md#insn-005b85ec) · [`005b85f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b85d0.md#insn-005b85f0)

~~~diff
- 005b63b8 ["INT_ADD", "register:40f0:8", ["const:5b63b8:8", "const:4:8"]]
- 005b63b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b85e4 ["INT_ADD", "register:40f0:8", ["const:5b85e4:8", "const:4:8"]]
+ 005b85e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b63b8 bytes 828b1a94
+ 005b85e4 bytes 3f911a94
- 005b63c0 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b85ec ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b63c0 bytes c83500f0
+ 005b85ec bytes e8350090
- 005b63c4 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005b63c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b63c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b63c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b85f0 ["COPY", "tmp:0:8", ["const:a20:8"]]
+ 005b85f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b85f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b85f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b63c4 bytes 08010491
+ 005b85f0 bytes 08812891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a39057b2d74885c7b5d488778d90323"></a>

### [`005b63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md) → [`005b8608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8608.md) FUN_005b8608

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b860c",
      "incomplete_value": false,
      "site": "005b8610",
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
            "const:a20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b63e0",
      "incomplete_value": false,
      "site": "005b63e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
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
      "005b8610",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8610",
      "DATA",
      [
        "storage",
        "00c74a20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md#insn-005b63dc) · [`005b63e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md#insn-005b63e0)
- 新版 [`005b8608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8608.md#insn-005b8608) · [`005b860c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8608.md#insn-005b860c)

~~~diff
- 005b63dc ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8608 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b63dc bytes c83500f0
+ 005b8608 bytes e8350090
- 005b63e0 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005b63e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b63e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b63e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b860c ["COPY", "tmp:0:8", ["const:a20:8"]]
+ 005b860c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b860c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b860c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b63e0 bytes 08010491
+ 005b860c bytes 08812891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae12cc4591a5628d91aa3ee7250a3b74"></a>

### [`005b63fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md) → [`005b8628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8628.md) FUN_005b8628

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005b5974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5974.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 37.50% / 新版 36.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6488"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b64d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "005b86b4"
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
      "unmatched:005b6488",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b86d4"
      ]
    ],
    [
      "unmatched:005b64d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b8708"
      ]
    ]
  ],
  "added": [
    [
      "005b86b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b86d4"
      ]
    ],
    [
      "005b8700",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b8708"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md#insn-005b6488) · [`005b64d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md#insn-005b64d4)
- 新版 [`005b86b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8628.md#insn-005b86b4)

~~~diff
- 005b6488 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b6488 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 005b6488 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 005b6488 ["CBRANCH", null, ["local:b13:8", "tmp:2:1"]]
- 005b6488 bytes 0c010054
- 005b64d4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b64d4 ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 005b64d4 bytes 41000054
+ 005b86b4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 005b86b4 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
+ 005b86b4 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
+ 005b86b4 ["CBRANCH", null, ["local:b14:8", "tmp:2:1"]]
+ 005b86b4 bytes 0c010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11bde43417b0140462459ebcda465598"></a>

### [`005b650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md) → [`005b8738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8738.md) FUN_005b8738

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b8758",
      "incomplete_value": false,
      "site": "005b875c",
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
            "const:ab0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b652c",
      "incomplete_value": false,
      "site": "005b6530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:190:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "005b651c",
      "incomplete_value": false,
      "site": "005b6520",
      "value": [
        "leaf",
        "const:18:8"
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
      "005b875c",
      "DATA",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b875c",
      "DATA",
      [
        "storage",
        "00c74ab0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b6520) · [`005b6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b6528) · [`005b652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b652c)
- 新版 [`005b874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8738.md#insn-005b874c) · [`005b8754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8738.md#insn-005b8754) · [`005b8758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8738.md#insn-005b8758)

~~~diff
- 005b6520 ["INT_ADD", "register:40f0:8", ["const:5b6520:8", "const:4:8"]]
- 005b6520 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b874c ["INT_ADD", "register:40f0:8", ["const:5b874c:8", "const:4:8"]]
+ 005b874c ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6520 bytes 288b1a94
+ 005b874c bytes e5901a94
- 005b6528 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8754 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6528 bytes c83500f0
+ 005b8754 bytes e8350090
- 005b652c ["COPY", "tmp:0:8", ["const:190:8"]]
- 005b652c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b652c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b652c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8758 ["COPY", "tmp:0:8", ["const:ab0:8"]]
+ 005b8758 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8758 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8758 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b652c bytes 08410691
+ 005b8758 bytes 08c12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-617a6b08077c101d186de9dfdd5cdfc1"></a>

### [`005b6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6564.md) → [`005b8790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8790.md) FUN_005b8790

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`005b38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005b5ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5ad0.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b6570",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "005b5ad0"
      ]
    ]
  ],
  "added": [
    [
      "005b879c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "005b5ad0"
      ]
    ]
  ]
}
~~~


<a id="compare-902f314eafaf66755840988b0be15eed"></a>

### [`005b65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md) → [`005b87d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b87d0.md) FUN_005b87d0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b87f4",
      "incomplete_value": false,
      "site": "005b87f4",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b65c8",
      "incomplete_value": false,
      "site": "005b65c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:210:8"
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
      "005b87f4",
      "DATA",
      [
        "storage",
        "00c71210",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b87f4",
      "DATA",
      [
        "storage",
        "00c74b30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b65b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65b8) · [`005b65c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65c0) · [`005b65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65c4)
- 新版 [`005b87e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b87d0.md#insn-005b87e4) · [`005b87ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b87d0.md#insn-005b87ec) · [`005b87f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b87d0.md#insn-005b87f0)

~~~diff
- 005b65b8 ["INT_ADD", "register:40f0:8", ["const:5b65b8:8", "const:4:8"]]
- 005b65b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b87e4 ["INT_ADD", "register:40f0:8", ["const:5b87e4:8", "const:4:8"]]
+ 005b87e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b65b8 bytes 028b1a94
+ 005b87e4 bytes bf901a94
- 005b65c0 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b87ec ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b65c0 bytes c83500f0
+ 005b87ec bytes e8350090
- 005b65c4 ["COPY", "tmp:0:8", ["const:210:8"]]
- 005b65c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b65c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b65c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b87f0 ["COPY", "tmp:0:8", ["const:b30:8"]]
+ 005b87f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b87f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b87f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b65c4 bytes 08410891
+ 005b87f0 bytes 08c12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-528e341a4c755ef38fe0c456358aab81"></a>

### [`005b65d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md) → [`005b8804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8804.md) FUN_005b8804

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8810",
      "incomplete_value": false,
      "site": "005b8810",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b65e4",
      "incomplete_value": false,
      "site": "005b65e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:210:8"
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
      "005b8810",
      "DATA",
      [
        "storage",
        "00c71210",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8810",
      "DATA",
      [
        "storage",
        "00c74b30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b65dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md#insn-005b65dc) · [`005b65e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md#insn-005b65e0)
- 新版 [`005b8808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8804.md#insn-005b8808) · [`005b880c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8804.md#insn-005b880c)

~~~diff
- 005b65dc ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b8808 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b65dc bytes c93500f0
+ 005b8808 bytes e9350090
- 005b65e0 ["COPY", "tmp:0:8", ["const:210:8"]]
- 005b65e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b65e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b65e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b880c ["COPY", "tmp:0:8", ["const:b30:8"]]
+ 005b880c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b880c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b880c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b65e0 bytes 29410891
+ 005b880c bytes 29c12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67b314f1d089b3ac2fad32e1704e81ec"></a>

### [`005b6658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md) → [`005b8884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8884.md) FUN_005b8884

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b88a8",
      "incomplete_value": false,
      "site": "005b88a8",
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
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b667c",
      "incomplete_value": false,
      "site": "005b667c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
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
      "005b88a8",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b88a8",
      "DATA",
      [
        "storage",
        "00c74bb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md#insn-005b666c) · [`005b6674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md#insn-005b6674) · [`005b6678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md#insn-005b6678)
- 新版 [`005b8898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8884.md#insn-005b8898) · [`005b88a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8884.md#insn-005b88a0) · [`005b88a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8884.md#insn-005b88a4)

~~~diff
- 005b666c ["INT_ADD", "register:40f0:8", ["const:5b666c:8", "const:4:8"]]
- 005b666c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8898 ["INT_ADD", "register:40f0:8", ["const:5b8898:8", "const:4:8"]]
+ 005b8898 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b666c bytes d58a1a94
+ 005b8898 bytes 92901a94
- 005b6674 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b88a0 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6674 bytes c83500f0
+ 005b88a0 bytes e8350090
- 005b6678 ["COPY", "tmp:0:8", ["const:290:8"]]
- 005b6678 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6678 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6678 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b88a4 ["COPY", "tmp:0:8", ["const:bb0:8"]]
+ 005b88a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b88a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b88a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6678 bytes 08410a91
+ 005b88a4 bytes 08c12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3919de24e3a217d09a115a59fc1c7a24"></a>

### [`005b668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b668c.md) → [`005b88b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b88b8.md) FUN_005b88b8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b88c4",
      "incomplete_value": false,
      "site": "005b88c4",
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
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6698",
      "incomplete_value": false,
      "site": "005b6698",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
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
      "005b88c4",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b88c4",
      "DATA",
      [
        "storage",
        "00c74bb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b668c.md#insn-005b6690) · [`005b6694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b668c.md#insn-005b6694)
- 新版 [`005b88bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b88b8.md#insn-005b88bc) · [`005b88c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b88b8.md#insn-005b88c0)

~~~diff
- 005b6690 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b88bc ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6690 bytes c93500f0
+ 005b88bc bytes e9350090
- 005b6694 ["COPY", "tmp:0:8", ["const:290:8"]]
- 005b6694 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6694 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6694 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b88c0 ["COPY", "tmp:0:8", ["const:bb0:8"]]
+ 005b88c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b88c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b88c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6694 bytes 29410a91
+ 005b88c0 bytes 29c12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed88f83b565332774145f3b7b95d5273"></a>

### [`005b6780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md) → [`005b89ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89ac.md) FUN_005b89ac

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b89d0",
      "incomplete_value": false,
      "site": "005b89d0",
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
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b67a4",
      "incomplete_value": false,
      "site": "005b67a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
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
      "005b89d0",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b89d0",
      "DATA",
      [
        "storage",
        "00c74c30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md#insn-005b6794) · [`005b679c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md#insn-005b679c) · [`005b67a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md#insn-005b67a0)
- 新版 [`005b89c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89ac.md#insn-005b89c0) · [`005b89c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89ac.md#insn-005b89c8) · [`005b89cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89ac.md#insn-005b89cc)

~~~diff
- 005b6794 ["INT_ADD", "register:40f0:8", ["const:5b6794:8", "const:4:8"]]
- 005b6794 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b89c0 ["INT_ADD", "register:40f0:8", ["const:5b89c0:8", "const:4:8"]]
+ 005b89c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6794 bytes 8b8a1a94
+ 005b89c0 bytes 48901a94
- 005b679c ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b89c8 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b679c bytes c83500f0
+ 005b89c8 bytes e8350090
- 005b67a0 ["COPY", "tmp:0:8", ["const:310:8"]]
- 005b67a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b67a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b67a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b89cc ["COPY", "tmp:0:8", ["const:c30:8"]]
+ 005b89cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b89cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b89cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b67a0 bytes 08410c91
+ 005b89cc bytes 08c13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-333b8a6b021c4d6853af63a125b1721a"></a>

### [`005b67b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67b4.md) → [`005b89e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89e0.md) FUN_005b89e0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b89ec",
      "incomplete_value": false,
      "site": "005b89ec",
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
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b67c0",
      "incomplete_value": false,
      "site": "005b67c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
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
      "005b89ec",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b89ec",
      "DATA",
      [
        "storage",
        "00c74c30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b67b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67b4.md#insn-005b67b8) · [`005b67bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67b4.md#insn-005b67bc)
- 新版 [`005b89e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89e0.md#insn-005b89e4) · [`005b89e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89e0.md#insn-005b89e8)

~~~diff
- 005b67b8 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b89e4 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b67b8 bytes c93500f0
+ 005b89e4 bytes e9350090
- 005b67bc ["COPY", "tmp:0:8", ["const:310:8"]]
- 005b67bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b67bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b67bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b89e8 ["COPY", "tmp:0:8", ["const:c30:8"]]
+ 005b89e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b89e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b89e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b67bc bytes 29410c91
+ 005b89e8 bytes 29c13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3879a8f56eedf96ed1794ab82959e7f2"></a>

### [`005b6818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md) → [`005b8a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a44.md) FUN_005b8a44

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8a68",
      "incomplete_value": false,
      "site": "005b8a68",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b683c",
      "incomplete_value": false,
      "site": "005b683c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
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
      "005b8a68",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8a68",
      "DATA",
      [
        "storage",
        "00c74cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b682c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md#insn-005b682c) · [`005b6834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md#insn-005b6834) · [`005b6838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md#insn-005b6838)
- 新版 [`005b8a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a44.md#insn-005b8a58) · [`005b8a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a44.md#insn-005b8a60) · [`005b8a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a44.md#insn-005b8a64)

~~~diff
- 005b682c ["INT_ADD", "register:40f0:8", ["const:5b682c:8", "const:4:8"]]
- 005b682c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8a58 ["INT_ADD", "register:40f0:8", ["const:5b8a58:8", "const:4:8"]]
+ 005b8a58 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b682c bytes 658a1a94
+ 005b8a58 bytes 22901a94
- 005b6834 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8a60 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6834 bytes c83500f0
+ 005b8a60 bytes e8350090
- 005b6838 ["COPY", "tmp:0:8", ["const:390:8"]]
- 005b6838 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6838 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6838 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8a64 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 005b8a64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8a64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8a64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6838 bytes 08410e91
+ 005b8a64 bytes 08c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85d4ea0248856a9be0ad44da6cef78e1"></a>

### [`005b684c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b684c.md) → [`005b8a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a78.md) FUN_005b8a78

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8a84",
      "incomplete_value": false,
      "site": "005b8a84",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6858",
      "incomplete_value": false,
      "site": "005b6858",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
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
      "005b8a84",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8a84",
      "DATA",
      [
        "storage",
        "00c74cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b684c.md#insn-005b6850) · [`005b6854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b684c.md#insn-005b6854)
- 新版 [`005b8a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a78.md#insn-005b8a7c) · [`005b8a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a78.md#insn-005b8a80)

~~~diff
- 005b6850 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b8a7c ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6850 bytes c93500f0
+ 005b8a7c bytes e9350090
- 005b6854 ["COPY", "tmp:0:8", ["const:390:8"]]
- 005b6854 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6854 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6854 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8a80 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 005b8a80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8a80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8a80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6854 bytes 29410e91
+ 005b8a80 bytes 29c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-416e4c6f6da4ee95b38f1e50f855d013"></a>

### [`005b6868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md) → [`005b8a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a94.md) FUN_005b8a94

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0053f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md) [`005b6a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a8c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005415b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md) [`005b8cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8cb8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b8b10",
      "incomplete_value": false,
      "site": "005b8b28",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b68e4",
      "incomplete_value": false,
      "site": "005b68fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:410:8"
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
      "site": "005b697c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "005b8ba8"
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
      "005b8b28",
      "DATA",
      [
        "storage",
        "00c71410",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:005b6960",
      "READ",
      [
        "storage",
        "00c71420",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b6964",
      "COMPUTED_CALL",
      [
        "mapped_function",
        "005b8cb8"
      ]
    ]
  ],
  "added": [
    [
      "005b8b28",
      "DATA",
      [
        "storage",
        "00c74d30",
        null,
        "pointer"
      ]
    ],
    [
      "005b8b8c",
      "READ",
      [
        "storage",
        "00c74d40",
        null,
        "undefined *"
      ]
    ],
    [
      "005b8b90",
      "COMPUTED_CALL",
      [
        "mapped_function",
        "005b8cb8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md#insn-005b6964) · [`005b697c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md#insn-005b697c)
- 新版 [`005b8b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a94.md#insn-005b8b90)

~~~diff
- 005b6964 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6964 ["INT_ADD", "register:40f0:8", ["const:5b6964:8", "const:4:8"]]
- 005b6964 ["CALLIND", null, ["register:0:8"]]
- 005b6964 bytes 00013fd6
- 005b697c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b697c ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 005b697c bytes a1020054
+ 005b8b90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8b90 ["INT_ADD", "register:40f0:8", ["const:5b8b90:8", "const:4:8"]]
+ 005b8b90 ["CALLIND", null, ["register:0:8"]]
+ 005b8b90 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5c0daa45afb7b4fb65d31b56b66b285"></a>

### [`005b6a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a4c.md) → [`005b8c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c78.md) FUN_005b8c78

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8c7c",
      "incomplete_value": false,
      "site": "005b8c80",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6a50",
      "incomplete_value": false,
      "site": "005b6a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b8c80",
      "DATA",
      [
        "storage",
        "00c71410",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b8c80",
      "DATA",
      [
        "storage",
        "00c74d30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a4c.md#insn-005b6a4c) · [`005b6a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a4c.md#insn-005b6a50)
- 新版 [`005b8c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c78.md#insn-005b8c78) · [`005b8c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c78.md#insn-005b8c7c)

~~~diff
- 005b6a4c ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8c78 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6a4c bytes c83500f0
+ 005b8c78 bytes e8350090
- 005b6a50 ["COPY", "tmp:0:8", ["const:410:8"]]
- 005b6a50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6a50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6a50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8c7c ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005b8c7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8c7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8c7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6a50 bytes 08411091
+ 005b8c7c bytes 08c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6acc699b8a58794ae58ea7ee8d3dc438"></a>

### [`005b6a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a5c.md) → [`005b8c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c88.md) FUN_005b8c88

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8c98",
      "incomplete_value": false,
      "site": "005b8ca0",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6a6c",
      "incomplete_value": false,
      "site": "005b6a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b8ca0",
      "DATA",
      [
        "storage",
        "00c71410",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b8ca0",
      "DATA",
      [
        "storage",
        "00c74d30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a5c.md#insn-005b6a68) · [`005b6a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a5c.md#insn-005b6a6c) · [`005b6a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a5c.md#insn-005b6a78)
- 新版 [`005b8c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c88.md#insn-005b8c94) · [`005b8c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c88.md#insn-005b8c98) · [`005b8ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c88.md#insn-005b8ca4)

~~~diff
- 005b6a68 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8c94 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6a68 bytes c83500f0
+ 005b8c94 bytes e8350090
- 005b6a6c ["COPY", "tmp:0:8", ["const:410:8"]]
- 005b6a6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6a6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6a6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8c98 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005b8c98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8c98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8c98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6a6c bytes 08411091
+ 005b8c98 bytes 08c13491
- 005b6a78 ["INT_ADD", "register:40f0:8", ["const:5b6a78:8", "const:4:8"]]
- 005b6a78 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005b8ca4 ["INT_ADD", "register:40f0:8", ["const:5b8ca4:8", "const:4:8"]]
+ 005b8ca4 ["CALL", null, ["callee:00c5caf0:8"]]
- 005b6a78 bytes d6891a94
+ 005b8ca4 bytes 938f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41ad413a20ef815476fb7a8886234207"></a>

### [`005b6b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b10.md) → [`005b8d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d3c.md) FUN_005b8d3c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8d60",
      "incomplete_value": false,
      "site": "005b8d60",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6b34",
      "incomplete_value": false,
      "site": "005b6b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:470:8"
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
      "005b8d60",
      "DATA",
      [
        "storage",
        "00c71470",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8d60",
      "DATA",
      [
        "storage",
        "00c74d90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b10.md#insn-005b6b24) · [`005b6b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b10.md#insn-005b6b2c) · [`005b6b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b10.md#insn-005b6b30)
- 新版 [`005b8d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d3c.md#insn-005b8d50) · [`005b8d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d3c.md#insn-005b8d58) · [`005b8d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d3c.md#insn-005b8d5c)

~~~diff
- 005b6b24 ["INT_ADD", "register:40f0:8", ["const:5b6b24:8", "const:4:8"]]
- 005b6b24 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8d50 ["INT_ADD", "register:40f0:8", ["const:5b8d50:8", "const:4:8"]]
+ 005b8d50 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6b24 bytes a7891a94
+ 005b8d50 bytes 648f1a94
- 005b6b2c ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8d58 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6b2c bytes c83500f0
+ 005b8d58 bytes e8350090
- 005b6b30 ["COPY", "tmp:0:8", ["const:470:8"]]
- 005b6b30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6b30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6b30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8d5c ["COPY", "tmp:0:8", ["const:d90:8"]]
+ 005b8d5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8d5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8d5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6b30 bytes 08c11191
+ 005b8d5c bytes 08413691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d79bb4d86ffb42ba11b5a1d5477c6ef"></a>

### [`005b6b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b44.md) → [`005b8d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d70.md) FUN_005b8d70

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8d7c",
      "incomplete_value": false,
      "site": "005b8d7c",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6b50",
      "incomplete_value": false,
      "site": "005b6b50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:470:8"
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
      "005b8d7c",
      "DATA",
      [
        "storage",
        "00c71470",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8d7c",
      "DATA",
      [
        "storage",
        "00c74d90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b44.md#insn-005b6b48) · [`005b6b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b44.md#insn-005b6b4c)
- 新版 [`005b8d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d70.md#insn-005b8d74) · [`005b8d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d70.md#insn-005b8d78)

~~~diff
- 005b6b48 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b8d74 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6b48 bytes c93500f0
+ 005b8d74 bytes e9350090
- 005b6b4c ["COPY", "tmp:0:8", ["const:470:8"]]
- 005b6b4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6b4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6b4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8d78 ["COPY", "tmp:0:8", ["const:d90:8"]]
+ 005b8d78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8d78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8d78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6b4c bytes 29c11191
+ 005b8d78 bytes 29413691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11b1526be7386dfc34f680239b7cd885"></a>

### [`005b6ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ba8.md) → [`005b8dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8dd4.md) FUN_005b8dd4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment

命令の説明率　旧版 69.23% / 新版 69.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b8df8",
      "incomplete_value": false,
      "site": "005b8df8",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6bcc",
      "incomplete_value": false,
      "site": "005b6bcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6bd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "005b8e04"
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
      "005b8df8",
      "DATA",
      [
        "storage",
        "00c714f0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b6bd4",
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
      "005b8df8",
      "DATA",
      [
        "storage",
        "00c74e10",
        null,
        "undefined *"
      ]
    ],
    [
      "005b8e00",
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

- 旧版 [`005b6bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ba8.md#insn-005b6bd8) · [`005b6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ba8.md#insn-005b6bbc)
- 新版 [`005b8e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8dd4.md#insn-005b8e04) · [`005b8de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8dd4.md#insn-005b8de8)

~~~diff
- 005b6bd8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 005b6bd8 ["RETURN", null, ["register:0:8"]]
- 005b6bd8 bytes c0035fd6
+ 005b8e04 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 005b8e04 ["RETURN", null, ["register:0:8"]]
+ 005b8e04 bytes c0035fd6
- 005b6bbc ["INT_ADD", "register:40f0:8", ["const:5b6bbc:8", "const:4:8"]]
- 005b6bbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8de8 ["INT_ADD", "register:40f0:8", ["const:5b8de8:8", "const:4:8"]]
+ 005b8de8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6bbc bytes 81891a94
+ 005b8de8 bytes 3e8f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de3f62309d1cbe5627bd979b7a272d24"></a>

### [`005b6c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c64.md) → [`005b8e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8e90.md) FUN_005b8e90

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8e9c",
      "incomplete_value": false,
      "site": "005b8e9c",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6c70",
      "incomplete_value": false,
      "site": "005b6c70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b8e9c",
      "DATA",
      [
        "storage",
        "00c71580",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8e9c",
      "DATA",
      [
        "storage",
        "00c74ea0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c64.md#insn-005b6c68) · [`005b6c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c64.md#insn-005b6c6c)
- 新版 [`005b8e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8e90.md#insn-005b8e94) · [`005b8e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8e90.md#insn-005b8e98)

~~~diff
- 005b6c68 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b8e94 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6c68 bytes c93500f0
+ 005b8e94 bytes e9350090
- 005b6c6c ["COPY", "tmp:0:8", ["const:580:8"]]
- 005b6c6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6c6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6c6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8e98 ["COPY", "tmp:0:8", ["const:ea0:8"]]
+ 005b8e98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8e98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8e98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6c6c bytes 29011691
+ 005b8e98 bytes 29813a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71c5d34511cf44dd3ef0fe2d4b5096b0"></a>

### [`005b6cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cc8.md) → [`005b8ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8ef4.md) FUN_005b8ef4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8f18",
      "incomplete_value": false,
      "site": "005b8f18",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6cec",
      "incomplete_value": false,
      "site": "005b6cec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b8f18",
      "DATA",
      [
        "storage",
        "00c71600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8f18",
      "DATA",
      [
        "storage",
        "00c74f20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cc8.md#insn-005b6cdc) · [`005b6ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cc8.md#insn-005b6ce4) · [`005b6ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cc8.md#insn-005b6ce8)
- 新版 [`005b8f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8ef4.md#insn-005b8f08) · [`005b8f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8ef4.md#insn-005b8f10) · [`005b8f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8ef4.md#insn-005b8f14)

~~~diff
- 005b6cdc ["INT_ADD", "register:40f0:8", ["const:5b6cdc:8", "const:4:8"]]
- 005b6cdc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b8f08 ["INT_ADD", "register:40f0:8", ["const:5b8f08:8", "const:4:8"]]
+ 005b8f08 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6cdc bytes 39891a94
+ 005b8f08 bytes f68e1a94
- 005b6ce4 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b8f10 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6ce4 bytes c83500f0
+ 005b8f10 bytes e8350090
- 005b6ce8 ["COPY", "tmp:0:8", ["const:600:8"]]
- 005b6ce8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6ce8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6ce8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b8f14 ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 005b8f14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8f14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b8f14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6ce8 bytes 08011891
+ 005b8f14 bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f8bc9f4a3da6aba6f6907ee8ca1699e"></a>

### [`005b6cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cfc.md) → [`005b8f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f28.md) FUN_005b8f28

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b8f34",
      "incomplete_value": false,
      "site": "005b8f34",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6d08",
      "incomplete_value": false,
      "site": "005b6d08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b8f34",
      "DATA",
      [
        "storage",
        "00c71600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b8f34",
      "DATA",
      [
        "storage",
        "00c74f20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cfc.md#insn-005b6d00) · [`005b6d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6cfc.md#insn-005b6d04)
- 新版 [`005b8f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f28.md#insn-005b8f2c) · [`005b8f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f28.md#insn-005b8f30)

~~~diff
- 005b6d00 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b8f2c ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6d00 bytes c93500f0
+ 005b8f2c bytes e9350090
- 005b6d04 ["COPY", "tmp:0:8", ["const:600:8"]]
- 005b6d04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6d04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6d04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b8f30 ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 005b8f30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8f30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b8f30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6d04 bytes 29011891
+ 005b8f30 bytes 29813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32f6c00a4c96d9a3782f541fcd570355"></a>

### [`005b6d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md) → [`005b8f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f44.md) FUN_005b8f44

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 8件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) [`005b5614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5614.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005b3208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md) [`005b7840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7840.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 84.34% / 新版 84.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 5件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6d20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6d20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6d38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b6d20",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b6d38",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "005b8f8c",
      "READ",
      [
        "storage",
        "002a8e30",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b8f4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b8f64",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "005b8f8c",
      "READ",
      [
        "storage",
        "002a9a8f",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md#insn-005b6d20) · [`005b6d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md#insn-005b6d38) · [`005b6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md#insn-005b6de8)
- 新版 [`005b9014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f44.md#insn-005b9014)

~~~diff
- 005b6d20 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 005b6d20 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 005b6d20 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 005b6d20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b6d20 bytes f85f05a9
- 005b6d38 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b6d38 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b6d38 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b6d38 bytes a8831ff8
- 005b6de8 ["INT_ADD", "register:40f0:8", ["const:5b6de8:8", "const:4:8"]]
- 005b6de8 ["CALL", null, ["callee:00c58950:8"]]
+ 005b9014 ["INT_ADD", "register:40f0:8", ["const:5b9014:8", "const:4:8"]]
+ 005b9014 ["CALL", null, ["callee:00c58950:8"]]
- 005b6de8 bytes 8e781a94
+ 005b9014 bytes 4f7e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48a341f27b2c67b734e2583a9169825c"></a>

### [`005b6ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ee8.md) → [`005b9114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9114.md) FUN_005b9114

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b9138",
      "incomplete_value": false,
      "site": "005b9138",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6f0c",
      "incomplete_value": false,
      "site": "005b6f0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:690:8"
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
      "005b9138",
      "DATA",
      [
        "storage",
        "00c71690",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9138",
      "DATA",
      [
        "storage",
        "00c74fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ee8.md#insn-005b6efc) · [`005b6f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ee8.md#insn-005b6f04) · [`005b6f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6ee8.md#insn-005b6f08)
- 新版 [`005b9128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9114.md#insn-005b9128) · [`005b9130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9114.md#insn-005b9130) · [`005b9134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9114.md#insn-005b9134)

~~~diff
- 005b6efc ["INT_ADD", "register:40f0:8", ["const:5b6efc:8", "const:4:8"]]
- 005b6efc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b9128 ["INT_ADD", "register:40f0:8", ["const:5b9128:8", "const:4:8"]]
+ 005b9128 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b6efc bytes b1881a94
+ 005b9128 bytes 6e8e1a94
- 005b6f04 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b9130 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b6f04 bytes c83500f0
+ 005b9130 bytes c83500f0
- 005b6f08 ["COPY", "tmp:0:8", ["const:690:8"]]
- 005b6f08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6f08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6f08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b9134 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 005b9134 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9134 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9134 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6f08 bytes 08411a91
+ 005b9134 bytes 08c13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34e7343145c3af93d95ca3e7af6adb64"></a>

### [`005b6f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f1c.md) → [`005b9148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9148.md) FUN_005b9148

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b9154",
      "incomplete_value": false,
      "site": "005b9154",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6f28",
      "incomplete_value": false,
      "site": "005b6f28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:690:8"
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
      "005b9154",
      "DATA",
      [
        "storage",
        "00c71690",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9154",
      "DATA",
      [
        "storage",
        "00c74fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f1c.md#insn-005b6f20) · [`005b6f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f1c.md#insn-005b6f24)
- 新版 [`005b914c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9148.md#insn-005b914c) · [`005b9150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9148.md#insn-005b9150)

~~~diff
- 005b6f20 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b914c ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b6f20 bytes c93500f0
+ 005b914c bytes c93500f0
- 005b6f24 ["COPY", "tmp:0:8", ["const:690:8"]]
- 005b6f24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6f24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6f24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b9150 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 005b9150 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9150 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9150 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6f24 bytes 29411a91
+ 005b9150 bytes 29c13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1314d49ff6ee6d5f279824e0e4ca7a7e"></a>

### [`005b6f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md) → [`005b9164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9164.md) FUN_005b9164

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 8件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b71ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005b9418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9418.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.68% / 新版 90.68%

CFGの説明率　旧版 28.21% / 新版 28.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6f5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b6fc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b9188"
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
      "unmatched:005b6f5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b6f8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b92f8"
      ]
    ],
    [
      "unmatched:005b6fc4",
      "DATA",
      [
        "storage",
        "00c71710",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b9188",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "005b91b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b92f8"
      ]
    ],
    [
      "005b91f0",
      "DATA",
      [
        "storage",
        "00c75030",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md#insn-005b6f5c) · [`005b6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md#insn-005b6f8c) · [`005b6fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md#insn-005b6fc4)

~~~diff
- 005b6f5c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b6f5c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b6f5c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b6f5c bytes a8831ff8
- 005b6f8c ["CBRANCH", null, ["local:b24:8", "register:101:1"]]
- 005b6f8c bytes 000a0054
- 005b6fc4 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 005b6fc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b6fc4 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eb964052cc16d4e8fe9ec76a482797b"></a>

### [`005b71ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ac.md) → [`005b93d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93d8.md) FUN_005b93d8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b93dc",
      "incomplete_value": false,
      "site": "005b93e0",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b71b0",
      "incomplete_value": false,
      "site": "005b71b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b93e0",
      "DATA",
      [
        "storage",
        "00c71710",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b93e0",
      "DATA",
      [
        "storage",
        "00c75030",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b71ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ac.md#insn-005b71ac) · [`005b71b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ac.md#insn-005b71b0)
- 新版 [`005b93d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93d8.md#insn-005b93d8) · [`005b93dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93d8.md#insn-005b93dc)

~~~diff
- 005b71ac ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b93d8 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b71ac bytes c83500d0
+ 005b93d8 bytes e8350090
- 005b71b0 ["COPY", "tmp:0:8", ["const:710:8"]]
- 005b71b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b71b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b71b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b93dc ["COPY", "tmp:0:8", ["const:30:8"]]
+ 005b93dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b93dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b93dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b71b0 bytes 08411c91
+ 005b93dc bytes 08c10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f54eed80bf5d1b933b5f7ef6c49df71"></a>

### [`005b71bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71bc.md) → [`005b93e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93e8.md) FUN_005b93e8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b93f8",
      "incomplete_value": false,
      "site": "005b9400",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b71cc",
      "incomplete_value": false,
      "site": "005b71d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b9400",
      "DATA",
      [
        "storage",
        "00c71710",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b9400",
      "DATA",
      [
        "storage",
        "00c75030",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b71c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71bc.md#insn-005b71c8) · [`005b71cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71bc.md#insn-005b71cc) · [`005b71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71bc.md#insn-005b71d8)
- 新版 [`005b93f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93e8.md#insn-005b93f4) · [`005b93f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93e8.md#insn-005b93f8) · [`005b9404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b93e8.md#insn-005b9404)

~~~diff
- 005b71c8 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b93f4 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b71c8 bytes c83500d0
+ 005b93f4 bytes e8350090
- 005b71cc ["COPY", "tmp:0:8", ["const:710:8"]]
- 005b71cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b71cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b71cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b93f8 ["COPY", "tmp:0:8", ["const:30:8"]]
+ 005b93f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b93f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b93f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b71cc bytes 08411c91
+ 005b93f8 bytes 08c10091
- 005b71d8 ["INT_ADD", "register:40f0:8", ["const:5b71d8:8", "const:4:8"]]
- 005b71d8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005b9404 ["INT_ADD", "register:40f0:8", ["const:5b9404:8", "const:4:8"]]
+ 005b9404 ["CALL", null, ["callee:00c5caf0:8"]]
- 005b71d8 bytes fe871a94
+ 005b9404 bytes bb8d1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f5df440bc2744d43888e12f18ca0687"></a>

### [`005b71ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md) → [`005b9418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9418.md) FUN_005b9418

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`005b6f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f38.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b9164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9164.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 46.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "005b723c",
      "incomplete_value": false,
      "site": "005b7240",
      "value": [
        "leaf",
        "const:ffffffffffffffff:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`005b7240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b7240) · [`005b721c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b721c) · [`005b722c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b71ec.md#insn-005b722c)
- 新版 [`005b946c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9418.md#insn-005b946c) · [`005b9448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9418.md#insn-005b9448) · [`005b9458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9418.md#insn-005b9458)

~~~diff
- 005b7240 ["INT_ADD", "register:40f0:8", ["const:5b7240:8", "const:4:8"]]
- 005b7240 ["CALL", null, ["callee:00c58950:8"]]
+ 005b946c ["INT_ADD", "register:40f0:8", ["const:5b946c:8", "const:4:8"]]
+ 005b946c ["CALL", null, ["callee:00c58950:8"]]
- 005b7240 bytes 78771a94
+ 005b946c bytes 397d1a94
- 005b721c ["INT_ADD", "register:40f0:8", ["const:5b721c:8", "const:4:8"]]
- 005b721c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b9448 ["INT_ADD", "register:40f0:8", ["const:5b9448:8", "const:4:8"]]
+ 005b9448 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b721c bytes f1871a94
+ 005b9448 bytes ae8d1a94
- 005b722c ["INT_ADD", "register:40f0:8", ["const:5b722c:8", "const:4:8"]]
- 005b722c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b9458 ["INT_ADD", "register:40f0:8", ["const:5b9458:8", "const:4:8"]]
+ 005b9458 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b722c bytes ed871a94
+ 005b9458 bytes aa8d1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48e5d52f5f25bc4e7e8a8049b12b1f4d"></a>

### [`005b727c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b727c.md) → [`005b94a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94a8.md) FUN_005b94a8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b94cc",
      "incomplete_value": false,
      "site": "005b94cc",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b72a0",
      "incomplete_value": false,
      "site": "005b72a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "005b94cc",
      "DATA",
      [
        "storage",
        "00c71770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b94cc",
      "DATA",
      [
        "storage",
        "00c75090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b727c.md#insn-005b7290) · [`005b7298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b727c.md#insn-005b7298) · [`005b729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b727c.md#insn-005b729c)
- 新版 [`005b94bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94a8.md#insn-005b94bc) · [`005b94c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94a8.md#insn-005b94c4) · [`005b94c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94a8.md#insn-005b94c8)

~~~diff
- 005b7290 ["INT_ADD", "register:40f0:8", ["const:5b7290:8", "const:4:8"]]
- 005b7290 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b94bc ["INT_ADD", "register:40f0:8", ["const:5b94bc:8", "const:4:8"]]
+ 005b94bc ["CALL", null, ["callee:00c5cae0:8"]]
- 005b7290 bytes cc871a94
+ 005b94bc bytes 898d1a94
- 005b7298 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b94c4 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b7298 bytes c83500d0
+ 005b94c4 bytes e8350090
- 005b729c ["COPY", "tmp:0:8", ["const:770:8"]]
- 005b729c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b729c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b729c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b94c8 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 005b94c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b94c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b94c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b729c bytes 08c11d91
+ 005b94c8 bytes 08410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6625cf06262a8b7a4f08de2a024918f1"></a>

### [`005b72b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b72b0.md) → [`005b94dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94dc.md) FUN_005b94dc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b94e8",
      "incomplete_value": false,
      "site": "005b94e8",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b72bc",
      "incomplete_value": false,
      "site": "005b72bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "005b94e8",
      "DATA",
      [
        "storage",
        "00c71770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b94e8",
      "DATA",
      [
        "storage",
        "00c75090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b72b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b72b0.md#insn-005b72b4) · [`005b72b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b72b0.md#insn-005b72b8)
- 新版 [`005b94e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94dc.md#insn-005b94e0) · [`005b94e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b94dc.md#insn-005b94e4)

~~~diff
- 005b72b4 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b94e0 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b72b4 bytes c93500d0
+ 005b94e0 bytes e9350090
- 005b72b8 ["COPY", "tmp:0:8", ["const:770:8"]]
- 005b72b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b72b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b72b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b94e4 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 005b94e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b94e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b94e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b72b8 bytes 29c11d91
+ 005b94e4 bytes 29410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-898093eb971e1147abae431c2f249a05"></a>

### [`005b73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73c8.md) → [`005b95f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b95f4.md) FUN_005b95f4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b9618",
      "incomplete_value": false,
      "site": "005b9618",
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
            "const:110:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b73ec",
      "incomplete_value": false,
      "site": "005b73ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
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
      "005b9618",
      "DATA",
      [
        "storage",
        "00c717f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9618",
      "DATA",
      [
        "storage",
        "00c75110",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b73dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73c8.md#insn-005b73dc) · [`005b73e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73c8.md#insn-005b73e4) · [`005b73e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73c8.md#insn-005b73e8)
- 新版 [`005b9608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b95f4.md#insn-005b9608) · [`005b9610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b95f4.md#insn-005b9610) · [`005b9614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b95f4.md#insn-005b9614)

~~~diff
- 005b73dc ["INT_ADD", "register:40f0:8", ["const:5b73dc:8", "const:4:8"]]
- 005b73dc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b9608 ["INT_ADD", "register:40f0:8", ["const:5b9608:8", "const:4:8"]]
+ 005b9608 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b73dc bytes 79871a94
+ 005b9608 bytes 368d1a94
- 005b73e4 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b9610 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b73e4 bytes c83500d0
+ 005b9610 bytes e8350090
- 005b73e8 ["COPY", "tmp:0:8", ["const:7f0:8"]]
- 005b73e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b73e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b73e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b9614 ["COPY", "tmp:0:8", ["const:110:8"]]
+ 005b9614 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9614 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9614 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b73e8 bytes 08c11f91
+ 005b9614 bytes 08410491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ccc5351e1a6cfec8dc198dc79c1eb8a"></a>

### [`005b73fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73fc.md) → [`005b9628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9628.md) FUN_005b9628

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b9634",
      "incomplete_value": false,
      "site": "005b9634",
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
            "const:110:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7408",
      "incomplete_value": false,
      "site": "005b7408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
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
      "005b9634",
      "DATA",
      [
        "storage",
        "00c717f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9634",
      "DATA",
      [
        "storage",
        "00c75110",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73fc.md#insn-005b7400) · [`005b7404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b73fc.md#insn-005b7404)
- 新版 [`005b962c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9628.md#insn-005b962c) · [`005b9630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9628.md#insn-005b9630)

~~~diff
- 005b7400 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b962c ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b7400 bytes c93500d0
+ 005b962c bytes e9350090
- 005b7404 ["COPY", "tmp:0:8", ["const:7f0:8"]]
- 005b7404 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b7404 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b7404 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b9630 ["COPY", "tmp:0:8", ["const:110:8"]]
+ 005b9630 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9630 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9630 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b7404 bytes 29c11f91
+ 005b9630 bytes 29410491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97ba67c3b62cc04dc07e7453cf0750e4"></a>

### [`005b7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md) → [`005b97b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b97b0.md) FUN_005b97b0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b61a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b61a0.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.73% / 新版 72.73%

CFGの説明率　旧版 45.95% / 新版 44.74%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_condition` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b758c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b7588",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b758c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b7590",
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
      "005b97b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "005b97b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b97bc",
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

- 旧版 [`005b7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md#insn-005b7588) · [`005b758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md#insn-005b758c) · [`005b7590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md#insn-005b7590)

~~~diff
- 005b7588 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b7588 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b7588 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 005b7588 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7588 bytes fd7b01a9
- 005b758c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 005b758c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 005b758c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 005b758c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b758c bytes f85f02a9
- 005b7590 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b7590 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b7590 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 005b7590 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7590 bytes f65703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de0446e693fd62d8caf30370ab42bf93"></a>

### [`005b770c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b770c.md) → [`005b9938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9938.md) FUN_005b9938

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b9948",
      "incomplete_value": false,
      "site": "005b9950",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b771c",
      "incomplete_value": false,
      "site": "005b7724",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:8f0:8"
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
      "005b9950",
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
      "005b9950",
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

- 旧版 [`005b7718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b770c.md#insn-005b7718) · [`005b771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b770c.md#insn-005b771c) · [`005b7728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b770c.md#insn-005b7728)
- 新版 [`005b9944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9938.md#insn-005b9944) · [`005b9948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9938.md#insn-005b9948) · [`005b9954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9938.md#insn-005b9954)

~~~diff
- 005b7718 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b9944 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b7718 bytes c83500d0
+ 005b9944 bytes e8350090
- 005b771c ["COPY", "tmp:0:8", ["const:8f0:8"]]
- 005b771c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b771c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b771c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b9948 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005b9948 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9948 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9948 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b771c bytes 08c12391
+ 005b9948 bytes 08410891
- 005b7728 ["INT_ADD", "register:40f0:8", ["const:5b7728:8", "const:4:8"]]
- 005b7728 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005b9954 ["INT_ADD", "register:40f0:8", ["const:5b9954:8", "const:4:8"]]
+ 005b9954 ["CALL", null, ["callee:00c5caf0:8"]]
- 005b7728 bytes aa861a94
+ 005b9954 bytes 678c1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4653bafc774924edce1f3969c16a621"></a>

### [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) → [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) FUN_005b9968

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 17件 [`005b7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md) [`005b7bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md) [`005b80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md) [`005b84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md) [`005b88c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md) · 呼出先 0件 
- 新版 呼出元 17件 [`005b97b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b97b0.md) [`005b9dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md) [`005ba324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md) [`005ba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba708.md) [`005baaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005baaec.md) · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-15833e2097b76859f0bc1ece9e2a29e6"></a>

### [`005b774c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b774c.md) → [`005b9978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9978.md) FUN_005b9978

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b9994",
      "value": [
        "live",
        "register:101:1"
      ]
    },
    "old": {
      "definition_site": "005b7760",
      "incomplete_value": true,
      "site": "005b7768",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "live",
                "register:4048:8"
              ]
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b9990",
      "DATA",
      [
        "storage",
        "00c71940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9990",
      "DATA",
      [
        "storage",
        "00c75260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b774c.md#insn-005b7754) · [`005b7758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b774c.md#insn-005b7758) · [`005b7760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b774c.md#insn-005b7760)
- 新版 [`005b9980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9978.md#insn-005b9980) · [`005b9984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9978.md#insn-005b9984)

~~~diff
- 005b7754 ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005b9980 ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b7754 bytes ca3500d0
+ 005b9980 bytes ea350090
- 005b7758 ["COPY", "tmp:0:8", ["const:940:8"]]
- 005b7758 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b7758 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b7758 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005b9984 ["COPY", "tmp:0:8", ["const:260:8"]]
+ 005b9984 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005b9984 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005b9984 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b7758 bytes 4a012591
+ 005b9984 bytes 4a810991
- 005b7760 ["INT_LESSEQUAL", "register:105:1", ["register:4048:8", "register:4000:8"]]
- 005b7760 ["INT_SBORROW", "register:106:1", ["register:4000:8", "register:4048:8"]]
- 005b7760 ["INT_SUB", "tmp:0:8", ["register:4000:8", "register:4048:8"]]
- 005b7760 ["INT_SLESS", "register:107:1", ["tmp:0:8", "const:0:8"]]
- 005b7760 bytes 1f0009eb
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f455c0af279b926c084ff5acc3c14f8"></a>

### [`005b7790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7790.md) → [`005b99bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b99bc.md) FUN_005b99bc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b99d4",
      "incomplete_value": false,
      "site": "005b99e0",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b77a8",
      "incomplete_value": false,
      "site": "005b77b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:940:8"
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
      "005b99e0",
      "DATA",
      [
        "storage",
        "00c71940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b99e0",
      "DATA",
      [
        "storage",
        "00c75260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b77a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7790.md#insn-005b77a4) · [`005b77a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7790.md#insn-005b77a8) · [`005b77bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7790.md#insn-005b77bc)
- 新版 [`005b99d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b99bc.md#insn-005b99d0) · [`005b99d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b99bc.md#insn-005b99d4) · [`005b99e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b99bc.md#insn-005b99e8)

~~~diff
- 005b77a4 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b99d0 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b77a4 bytes c83500d0
+ 005b99d0 bytes e8350090
- 005b77a8 ["COPY", "tmp:0:8", ["const:940:8"]]
- 005b77a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b77a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b77a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b99d4 ["COPY", "tmp:0:8", ["const:260:8"]]
+ 005b99d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b99d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b99d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b77a8 bytes 08012591
+ 005b99d4 bytes 08810991
- 005b77bc ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b77bc ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 005b99e8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 005b99e8 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 005b77bc bytes 000100b4
+ 005b99e8 bytes 000100b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46bcfcf14eedbbebbfc352c5df4afb5b"></a>

### [`005b7874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7874.md) → [`005b9aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9aa0.md) FUN_005b9aa0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b9abc",
      "incomplete_value": false,
      "site": "005b9abc",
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
            "const:260:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7890",
      "incomplete_value": false,
      "site": "005b7890",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:940:8"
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
      "005b9abc",
      "DATA",
      [
        "storage",
        "00c71940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9abc",
      "DATA",
      [
        "storage",
        "00c75260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b787c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7874.md#insn-005b787c) · [`005b7888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7874.md#insn-005b7888) · [`005b788c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7874.md#insn-005b788c)
- 新版 [`005b9ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9aa0.md#insn-005b9ab4) · [`005b9ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9aa0.md#insn-005b9ab8)

~~~diff
- 005b787c ["COPY", "register:40e8:8", ["register:8:8"]]
- 005b787c bytes fd030091
- 005b7888 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005b9ab4 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b7888 bytes c93500d0
+ 005b9ab4 bytes e9350090
- 005b788c ["COPY", "tmp:0:8", ["const:940:8"]]
- 005b788c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b788c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b788c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b9ab8 ["COPY", "tmp:0:8", ["const:260:8"]]
+ 005b9ab8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9ab8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b9ab8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b788c bytes 29012591
+ 005b9ab8 bytes 29810991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b9e1c0876e297028dc5662240803969"></a>

### [`005b7970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md) → [`005b9b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9b9c.md) FUN_005b9b9c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0059ddb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059ddb8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0059ffe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059ffe8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.29% / 新版 84.29%

CFGの説明率　旧版 44.12% / 新版 44.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7974"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7974"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b9ba0"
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
      "unmatched:005b7974",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b9bec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:005b7a70"
      ]
    ],
    [
      "unmatched:005b79e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b9c44"
      ]
    ]
  ],
  "added": [
    [
      "005b9ba0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b9bec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b9c9c"
      ]
    ],
    [
      "005b9c14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b9c44"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b7974) · [`005b79d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b79d0) · [`005b79e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7970.md#insn-005b79e8)

~~~diff
- 005b7974 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b7974 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b7974 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 005b7974 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7974 bytes fd7b03a9
- 005b79d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b79d0 ["INT_ADD", "register:40f0:8", ["const:5b79d0:8", "const:4:8"]]
- 005b79d0 ["CALLIND", null, ["register:0:8"]]
- 005b79d0 bytes 00013fd6
- 005b79e8 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
- 005b79e8 bytes 80010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-725109f639a1ee6462b780d8c31d536c"></a>

### [`005b7b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md) → [`005b9d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d60.md) FUN_005b9d60

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005b9da0",
      "incomplete_value": false,
      "site": "005b9da4",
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
      "definition_site": "005b7b74",
      "incomplete_value": false,
      "site": "005b7b78",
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
      "005b9da4",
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
      "005b9da4",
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

- 旧版 [`005b7b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md#insn-005b7b54) · [`005b7b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md#insn-005b7b64) · [`005b7b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md#insn-005b7b68)
- 新版 [`005b9d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d60.md#insn-005b9d80) · [`005b9d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d60.md#insn-005b9d90) · [`005b9d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d60.md#insn-005b9d94)

~~~diff
- 005b7b54 ["INT_ADD", "register:40f0:8", ["const:5b7b54:8", "const:4:8"]]
- 005b7b54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b9d80 ["INT_ADD", "register:40f0:8", ["const:5b9d80:8", "const:4:8"]]
+ 005b9d80 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b7b54 bytes a3851a94
+ 005b9d80 bytes 608b1a94
- 005b7b64 ["INT_ADD", "register:40f0:8", ["const:5b7b64:8", "const:4:8"]]
- 005b7b64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b9d90 ["INT_ADD", "register:40f0:8", ["const:5b9d90:8", "const:4:8"]]
+ 005b9d90 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b7b64 bytes 9f851a94
+ 005b9d90 bytes 5c8b1a94
- 005b7b68 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b9d94 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b7b68 bytes a83500f0
+ 005b9d94 bytes c83500b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7da8a43b44a7c28fb9d1b04324c60e88"></a>

### [`005b7bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md) → [`005b9dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md) FUN_005b9dd8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b9e10",
      "incomplete_value": false,
      "site": "005b9e18",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7be4",
      "incomplete_value": false,
      "site": "005b7bec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:8f0:8"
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
      "005b9e18",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "005b9ed0",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9e18",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ],
    [
      "005b9ed0",
      "READ",
      [
        "storage",
        "00c75220",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md#insn-005b7bdc) · [`005b7be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md#insn-005b7be0) · [`005b7be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md#insn-005b7be4)
- 新版 [`005b9e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md#insn-005b9e08) · [`005b9e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md#insn-005b9e0c) · [`005b9e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md#insn-005b9e10)

~~~diff
- 005b7bdc ["INT_ADD", "register:40f0:8", ["const:5b7bdc:8", "const:4:8"]]
- 005b7bdc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b9e08 ["INT_ADD", "register:40f0:8", ["const:5b9e08:8", "const:4:8"]]
+ 005b9e08 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b7bdc bytes 79851a94
+ 005b9e08 bytes 368b1a94
- 005b7be0 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b9e0c ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b7be0 bytes c83500d0
+ 005b9e0c bytes e8350090
- 005b7be4 ["COPY", "tmp:0:8", ["const:8f0:8"]]
- 005b7be4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b7be4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b7be4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b9e10 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005b9e10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9e10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9e10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b7be4 bytes 08c12391
+ 005b9e10 bytes 08410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c03d14e5fcb6ef7048d1cba933b0f25"></a>

### [`005b7d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d24.md) → [`005b9f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f50.md) FUN_005b9f50

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005b9f5c",
      "incomplete_value": false,
      "site": "005b9f68",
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
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7d30",
      "incomplete_value": false,
      "site": "005b7d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "005b9f68",
      "DATA",
      [
        "storage",
        "00c719d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9f68",
      "DATA",
      [
        "storage",
        "00c752f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d24.md#insn-005b7d2c) · [`005b7d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d24.md#insn-005b7d30)
- 新版 [`005b9f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f50.md#insn-005b9f58) · [`005b9f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f50.md#insn-005b9f5c)

~~~diff
- 005b7d2c ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005b9f58 ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b7d2c bytes ca3500d0
+ 005b9f58 bytes ea350090
- 005b7d30 ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 005b7d30 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b7d30 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b7d30 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005b9f5c ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 005b9f5c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005b9f5c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005b9f5c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b7d30 bytes 4a412791
+ 005b9f5c bytes 4ac10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe6d9440afbb012abe179b93d6942a5a"></a>

### [`005b7d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d68.md) → [`005b9f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f94.md) FUN_005b9f94

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b9fac",
      "incomplete_value": false,
      "site": "005b9fb8",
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
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7d80",
      "incomplete_value": false,
      "site": "005b7d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "005b9fb8",
      "DATA",
      [
        "storage",
        "00c719d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b9fb8",
      "DATA",
      [
        "storage",
        "00c752f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b7d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d68.md#insn-005b7d7c) · [`005b7d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d68.md#insn-005b7d80) · [`005b7db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7d68.md#insn-005b7db0)
- 新版 [`005b9fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f94.md#insn-005b9fa8) · [`005b9fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f94.md#insn-005b9fac) · [`005b9fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9f94.md#insn-005b9fdc)

~~~diff
- 005b7d7c ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b9fa8 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b7d7c bytes c83500d0
+ 005b9fa8 bytes e8350090
- 005b7d80 ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 005b7d80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b7d80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b7d80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b9fac ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 005b9fac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9fac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b9fac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b7d80 bytes 08412791
+ 005b9fac bytes 08c10b91
- 005b7db0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7db0 ["INT_ADD", "register:40f0:8", ["const:5b7db0:8", "const:4:8"]]
- 005b7db0 ["CALLIND", null, ["register:0:8"]]
+ 005b9fdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9fdc ["INT_ADD", "register:40f0:8", ["const:5b9fdc:8", "const:4:8"]]
+ 005b9fdc ["CALLIND", null, ["register:0:8"]]
- 005b7db0 bytes 00013fd6
+ 005b9fdc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a411f0368a19b77a0b501c93e5591e94"></a>

### [`005b7e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7e4c.md) → [`005ba078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba078.md) FUN_005ba078

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 86.21% / 新版 86.21%

CFGの説明率　旧版 66.67% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ba094",
      "incomplete_value": false,
      "site": "005ba094",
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
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b7e68",
      "incomplete_value": false,
      "site": "005b7e68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7e88"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "005ba0b4"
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
      "005ba094",
      "DATA",
      [
        "storage",
        "00c719d0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b7e88",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "005ba094",
      "DATA",
      [
        "storage",
        "00c752f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005ba0b4",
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

- 旧版 [`005b7e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7e4c.md#insn-005b7e88) · [`005b7e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7e4c.md#insn-005b7e60)
- 新版 [`005ba0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba078.md#insn-005ba0b4) · [`005ba08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba078.md#insn-005ba08c)

~~~diff
- 005b7e88 ["COPY", "register:0:8", ["register:4048:8"]]
- 005b7e88 ["INT_ADD", "register:40f0:8", ["const:5b7e88:8", "const:4:8"]]
- 005b7e88 ["CALLIND", null, ["register:0:8"]]
- 005b7e88 bytes 20013fd6
+ 005ba0b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005ba0b4 ["INT_ADD", "register:40f0:8", ["const:5ba0b4:8", "const:4:8"]]
+ 005ba0b4 ["CALLIND", null, ["register:0:8"]]
+ 005ba0b4 bytes 20013fd6
- 005b7e60 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005ba08c ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b7e60 bytes c93500d0
+ 005ba08c bytes c93500f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c453573e93c7e69bf983c510b5028bf"></a>

### [`005b7f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md) → [`005ba174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba174.md) FUN_005ba174

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 93.65% / 新版 93.65%

CFGの説明率　旧版 80.00% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7f4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7f4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b7f50"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b7f4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b7f50",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b7f54",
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
      "005ba178",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005ba17c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005ba180",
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

- 旧版 [`005b7f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7f4c) · [`005b7f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7f50) · [`005b7f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7f48.md#insn-005b7f54)

~~~diff
- 005b7f4c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b7f4c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b7f4c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 005b7f4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7f4c bytes fd7b03a9
- 005b7f50 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b7f50 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b7f50 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 005b7f50 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7f50 bytes f65704a9
- 005b7f54 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b7f54 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 005b7f54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 005b7f54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b7f54 bytes f44f05a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bfd27e6040ab755e4c79cc8ce9c2e30"></a>

### [`005b80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md) → [`005ba324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md) FUN_005ba324

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call, call_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 94.81% / 新版 94.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ba35c",
      "incomplete_value": false,
      "site": "005ba364",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8130",
      "incomplete_value": false,
      "site": "005b8138",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:8f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "005b81f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "005ba420"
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
      "005ba364",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "005ba41c",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b81f4",
      "COMPUTED_CALL",
      [
        "mapped_function",
        "005b9968"
      ]
    ]
  ],
  "added": [
    [
      "005ba364",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ],
    [
      "005ba41c",
      "READ",
      [
        "storage",
        "00c75220",
        null,
        "undefined *"
      ]
    ],
    [
      "005ba420",
      "COMPUTED_CALL",
      [
        "mapped_function",
        "005b9968"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b81f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md#insn-005b81f4) · [`005b8128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md#insn-005b8128)
- 新版 [`005ba420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md#insn-005ba420) · [`005ba354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md#insn-005ba354)

~~~diff
- 005b81f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b81f4 ["INT_ADD", "register:40f0:8", ["const:5b81f4:8", "const:4:8"]]
- 005b81f4 ["CALLIND", null, ["register:0:8"]]
- 005b81f4 bytes 00013fd6
+ 005ba420 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ba420 ["INT_ADD", "register:40f0:8", ["const:5ba420:8", "const:4:8"]]
+ 005ba420 ["CALLIND", null, ["register:0:8"]]
+ 005ba420 bytes 00013fd6
- 005b8128 ["INT_ADD", "register:40f0:8", ["const:5b8128:8", "const:4:8"]]
- 005b8128 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ba354 ["INT_ADD", "register:40f0:8", ["const:5ba354:8", "const:4:8"]]
+ 005ba354 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b8128 bytes 26841a94
+ 005ba354 bytes e3891a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-020224ced54eb541a5860d8853dbbf1b"></a>

### [`005b8270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8270.md) → [`005ba49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba49c.md) FUN_005ba49c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005ba4a8",
      "incomplete_value": false,
      "site": "005ba4b4",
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
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b827c",
      "incomplete_value": false,
      "site": "005b8288",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "005ba4b4",
      "DATA",
      [
        "storage",
        "00c71a50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba4b4",
      "DATA",
      [
        "storage",
        "00c75370",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8270.md#insn-005b8278) · [`005b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8270.md#insn-005b827c)
- 新版 [`005ba4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba49c.md#insn-005ba4a4) · [`005ba4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba49c.md#insn-005ba4a8)

~~~diff
- 005b8278 ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005ba4a4 ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b8278 bytes ca3500b0
+ 005ba4a4 bytes ca3500f0
- 005b827c ["COPY", "tmp:0:8", ["const:a50:8"]]
- 005b827c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b827c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b827c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005ba4a8 ["COPY", "tmp:0:8", ["const:370:8"]]
+ 005ba4a8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005ba4a8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005ba4a8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b827c bytes 4a412991
+ 005ba4a8 bytes 4ac10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87d8b2aafb914d50bdd090a3acc69817"></a>

### [`005b8398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8398.md) → [`005ba5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba5c4.md) FUN_005ba5c4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005ba5e0",
      "incomplete_value": false,
      "site": "005ba5e0",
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
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b83b4",
      "incomplete_value": false,
      "site": "005b83b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "005ba5e0",
      "DATA",
      [
        "storage",
        "00c71a50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba5e0",
      "DATA",
      [
        "storage",
        "00c75370",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b83ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8398.md#insn-005b83ac) · [`005b83b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8398.md#insn-005b83b0) · [`005b83d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8398.md#insn-005b83d4)
- 新版 [`005ba5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba5c4.md#insn-005ba5d8) · [`005ba5dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba5c4.md#insn-005ba5dc) · [`005ba600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba5c4.md#insn-005ba600)

~~~diff
- 005b83ac ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005ba5d8 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b83ac bytes c93500b0
+ 005ba5d8 bytes c93500f0
- 005b83b0 ["COPY", "tmp:0:8", ["const:a50:8"]]
- 005b83b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b83b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b83b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005ba5dc ["COPY", "tmp:0:8", ["const:370:8"]]
+ 005ba5dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005ba5dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005ba5dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b83b0 bytes 29412991
+ 005ba5dc bytes 29c10d91
- 005b83d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005b83d4 ["INT_ADD", "register:40f0:8", ["const:5b83d4:8", "const:4:8"]]
- 005b83d4 ["CALLIND", null, ["register:0:8"]]
+ 005ba600 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005ba600 ["INT_ADD", "register:40f0:8", ["const:5ba600:8", "const:4:8"]]
+ 005ba600 ["CALLIND", null, ["register:0:8"]]
- 005b83d4 bytes 20013fd6
+ 005ba600 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38f13af852e99ef76220b0316ee0a75a"></a>

### [`005b8494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8494.md) → [`005ba6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba6c0.md) FUN_005ba6c0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 37.50% / 新版 37.50%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8498"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "005ba6c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "CONDITIONAL_JUMP",
        "005b8498"
      ],
      [
        "CONDITIONAL_JUMP",
        "005ba6c4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005ba6c4",
      "incomplete_value": true,
      "site": "005ba6d4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8498",
      "incomplete_value": true,
      "site": "005b84a8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b8498",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba6d4"
      ]
    ]
  ],
  "added": [
    [
      "005ba6c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba6d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8494.md#insn-005b8498) · [`005b8494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8494.md#insn-005b8494)
- 新版 [`005ba6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba6c0.md#insn-005ba6c4)

~~~diff
- 005b8498 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b8498 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 005b8498 bytes 800000b4
+ 005ba6c4 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 005ba6c4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 005ba6c4 bytes 800000b4
- 005b8494 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:30:8"]]
- 005b8494 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005b8494 bytes 001840f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a86e973e26368afa156dce097be1af7"></a>

### [`005b84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md) → [`005ba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba708.md) FUN_005ba708

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b4d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4d88.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 31.58% / 新版 35.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b851c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005ba748"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8550"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b851c",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:005b8550",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba78c"
      ]
    ],
    [
      "005ba800",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba748",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ],
    [
      "005ba77c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba78c"
      ]
    ],
    [
      "005ba800",
      "READ",
      [
        "storage",
        "00c75220",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b851c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md#insn-005b851c) · [`005b8550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md#insn-005b8550) · [`005b855c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md#insn-005b855c)

~~~diff
- 005b851c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 005b851c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b851c bytes 080000f9
- 005b8550 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b8550 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 005b8550 bytes 800000b4
- 005b855c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b855c ["INT_ADD", "register:40f0:8", ["const:5b855c:8", "const:4:8"]]
- 005b855c ["CALLIND", null, ["register:0:8"]]
- 005b855c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37f92f0fd5f8a44ae8ffdf615ec6151d"></a>

### [`005b8654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8654.md) → [`005ba880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba880.md) FUN_005ba880

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ba88c",
      "incomplete_value": true,
      "site": "005ba898",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4050:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8660",
      "incomplete_value": false,
      "site": "005b866c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005ba898",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba898",
      "DATA",
      [
        "storage",
        "00c753f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8654.md#insn-005b865c) · [`005b8660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8654.md#insn-005b8660)
- 新版 [`005ba888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba880.md#insn-005ba888)

~~~diff
- 005b865c ["COPY", "register:4050:8", ["const:c71000:8"]]
- 005b865c bytes ca3500b0
- 005b8660 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005b8660 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b8660 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b8660 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b8660 bytes 4a412b91
+ 005ba888 ["COPY", "register:4050:8", ["const:c75000:8"]]
+ 005ba888 bytes ca3500f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-895fcf38b08061cba76030030f900901"></a>

### [`005b8698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8698.md) → [`005ba8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba8c4.md) FUN_005ba8c4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.61% / 新版 82.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ba8dc",
      "incomplete_value": true,
      "site": "005ba8e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b86b0",
      "incomplete_value": false,
      "site": "005b86bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005ba8e8",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba8e8",
      "DATA",
      [
        "storage",
        "00c753f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b86a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8698.md#insn-005b86a0) · [`005b86ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8698.md#insn-005b86ac) · [`005b86b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8698.md#insn-005b86b0)

~~~diff
- 005b86a0 ["COPY", "register:40e8:8", ["register:8:8"]]
- 005b86a0 bytes fd030091
- 005b86ac ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b86ac bytes c83500b0
- 005b86b0 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005b86b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b86b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b86b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b86b0 bytes 08412b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09f6db1c898fd46537988e047be96655"></a>

### [`005b86f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b86f4.md) → [`005ba920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba920.md) FUN_005ba920

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ba94c",
      "incomplete_value": true,
      "site": "005ba94c",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": {
      "definition_site": "005b8720",
      "incomplete_value": true,
      "site": "005b8720",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ba94c",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ba94c",
      "DATA",
      [
        "storage",
        "00c753f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b86f4.md#insn-005b8708) · [`005b8714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b86f4.md#insn-005b8714) · [`005b8718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b86f4.md#insn-005b8718)
- 新版 [`005ba934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba920.md#insn-005ba934) · [`005ba940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba920.md#insn-005ba940)

~~~diff
- 005b8708 ["INT_ADD", "register:40f0:8", ["const:5b8708:8", "const:4:8"]]
- 005b8708 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ba934 ["INT_ADD", "register:40f0:8", ["const:5ba934:8", "const:4:8"]]
+ 005ba934 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b8708 bytes ae821a94
+ 005ba934 bytes 6b881a94
- 005b8714 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005ba940 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b8714 bytes c83500b0
+ 005ba940 bytes c83500f0
- 005b8718 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005b8718 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b8718 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b8718 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b8718 bytes 08412b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2613be85d492a518e75caf91c8a1d1c"></a>

### [`005b877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b877c.md) → [`005ba9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba9a8.md) FUN_005ba9a8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 62.07% / 新版 62.07%

CFGの説明率　旧版 20.00% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8798"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005ba9c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b879c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b8798",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b879c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba9f0"
      ]
    ],
    [
      "unmatched:005b87a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005baa00"
      ]
    ]
  ],
  "added": [
    [
      "005ba9c4",
      "DATA",
      [
        "storage",
        "00c753f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005ba9c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005ba9f0"
      ]
    ],
    [
      "005ba9d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005baa00"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b877c.md#insn-005b8798) · [`005b879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b877c.md#insn-005b879c) · [`005b87a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b877c.md#insn-005b87a8)

~~~diff
- 005b8798 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 005b8798 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 005b8798 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 005b8798 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b8798 bytes 290401f8
- 005b879c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 005b879c ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 005b879c bytes 480100b4
- 005b87a8 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 005b87a8 bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6eab56459ba53b1b564bd16a9bfc7fe"></a>

### [`005b8878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8878.md) → [`005baaa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005baaa4.md) FUN_005baaa4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b887c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "005baaa8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "CONDITIONAL_JUMP",
        "005b887c"
      ],
      [
        "CONDITIONAL_JUMP",
        "005baaa8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005baaa8",
      "incomplete_value": true,
      "site": "005baab8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b887c",
      "incomplete_value": true,
      "site": "005b888c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b887c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005baab8"
      ]
    ]
  ],
  "added": [
    [
      "005baaa8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005baab8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b887c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8878.md#insn-005b887c) · [`005b8878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8878.md#insn-005b8878)
- 新版 [`005baaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005baaa4.md#insn-005baaa8)

~~~diff
- 005b887c ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b887c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 005b887c bytes 800000b4
+ 005baaa8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 005baaa8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 005baaa8 bytes 800000b4
- 005b8878 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:30:8"]]
- 005b8878 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005b8878 bytes 001840f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e2277a36526f4f6fef2624184a9f674"></a>

### [`005b88c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md) → [`005baaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005baaec.md) FUN_005baaec

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 35.00% / 新版 36.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b88ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8900"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005bab18"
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
      "unmatched:005b88ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b88f0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:005b8900",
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
      "005bab18",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "005bab1c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "005bab2c",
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

- 旧版 [`005b88ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md#insn-005b88ec) · [`005b88f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md#insn-005b88f0) · [`005b8900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md#insn-005b8900)

~~~diff
- 005b88ec ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 005b88ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b88ec bytes e80700f9
- 005b88f0 ["INT_ADD", "register:40f0:8", ["const:5b88f0:8", "const:4:8"]]
- 005b88f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b88f0 bytes 34821a94
- 005b8900 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 005b8900 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b8900 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d64d0e7311e35650b2c6b240876e51d8"></a>

### [`005b8a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8a38.md) → [`005bac64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bac64.md) FUN_005bac64

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 57.14% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005bac70",
      "incomplete_value": false,
      "site": "005bac7c",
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
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8a44",
      "incomplete_value": false,
      "site": "005b8a50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "005bac7c",
      "DATA",
      [
        "storage",
        "00c71b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bac7c",
      "DATA",
      [
        "storage",
        "00c75470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8a38.md#insn-005b8a40) · [`005b8a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8a38.md#insn-005b8a44) · [`005b8a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8a38.md#insn-005b8a54)
- 新版 [`005bac6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bac64.md#insn-005bac6c) · [`005bac70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bac64.md#insn-005bac70) · [`005bac80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bac64.md#insn-005bac80)

~~~diff
- 005b8a40 ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005bac6c ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b8a40 bytes ca3500b0
+ 005bac6c bytes ca3500f0
- 005b8a44 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b8a44 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b8a44 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b8a44 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005bac70 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 005bac70 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005bac70 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005bac70 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b8a44 bytes 4a412d91
+ 005bac70 bytes 4ac11191
- 005b8a54 ["CBRANCH", null, ["local:b4:8", "register:101:1"]]
+ 005bac80 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 005b8a54 bytes 80000054
+ 005bac80 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b4746cf0cc1219c9e0e4ece3f68afdd"></a>

### [`005b8ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8ad8.md) → [`005bad04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad04.md) FUN_005bad04

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bad30",
      "incomplete_value": false,
      "site": "005bad30",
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
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8b04",
      "incomplete_value": false,
      "site": "005b8b04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "005bad30",
      "DATA",
      [
        "storage",
        "00c71b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bad30",
      "DATA",
      [
        "storage",
        "00c75470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8ad8.md#insn-005b8aec) · [`005b8af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8ad8.md#insn-005b8af8) · [`005b8afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8ad8.md#insn-005b8afc)
- 新版 [`005bad18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad04.md#insn-005bad18) · [`005bad24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad04.md#insn-005bad24) · [`005bad28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad04.md#insn-005bad28)

~~~diff
- 005b8aec ["INT_ADD", "register:40f0:8", ["const:5b8aec:8", "const:4:8"]]
- 005b8aec ["CALL", null, ["callee:00c5cae0:8"]]
+ 005bad18 ["INT_ADD", "register:40f0:8", ["const:5bad18:8", "const:4:8"]]
+ 005bad18 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b8aec bytes b5811a94
+ 005bad18 bytes 72871a94
- 005b8af8 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bad24 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b8af8 bytes c83500b0
+ 005bad24 bytes c83500f0
- 005b8afc ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b8afc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b8afc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b8afc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bad28 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 005bad28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bad28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bad28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b8afc bytes 08412d91
+ 005bad28 bytes 08c11191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15019f52a924c3dab4ba5eb5c2d695cd"></a>

### [`005b8b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8b60.md) → [`005bad8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad8c.md) FUN_005bad8c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.76% / 新版 82.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005bada8",
      "incomplete_value": false,
      "site": "005bada8",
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
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8b7c",
      "incomplete_value": false,
      "site": "005b8b7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "005bada8",
      "DATA",
      [
        "storage",
        "00c71b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bada8",
      "DATA",
      [
        "storage",
        "00c75470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8b60.md#insn-005b8b74) · [`005b8b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8b60.md#insn-005b8b78) · [`005b8b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8b60.md#insn-005b8b9c)
- 新版 [`005bada0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad8c.md#insn-005bada0) · [`005bada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad8c.md#insn-005bada4) · [`005badc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bad8c.md#insn-005badc8)

~~~diff
- 005b8b74 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005bada0 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b8b74 bytes c93500b0
+ 005bada0 bytes c93500f0
- 005b8b78 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b8b78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b8b78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b8b78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005bada4 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 005bada4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005bada4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005bada4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b8b78 bytes 29412d91
+ 005bada4 bytes 29c11191
- 005b8b9c ["COPY", "register:0:8", ["register:4048:8"]]
- 005b8b9c ["INT_ADD", "register:40f0:8", ["const:5b8b9c:8", "const:4:8"]]
- 005b8b9c ["CALLIND", null, ["register:0:8"]]
+ 005badc8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005badc8 ["INT_ADD", "register:40f0:8", ["const:5badc8:8", "const:4:8"]]
+ 005badc8 ["CALLIND", null, ["register:0:8"]]
- 005b8b9c bytes 20013fd6
+ 005badc8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f90a6ce170635fb510ac9fc26a59b42b"></a>

### [`005b8c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md) → [`005bae88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bae88.md) FUN_005bae88

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.61% / 新版 88.61%

CFGの説明率　旧版 84.38% / 新版 84.38%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8c60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8c60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b8c64"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b8c60",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b8c64",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b8c68",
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
      "005bae8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005bae90",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005bae94",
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

- 旧版 [`005b8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8c60) · [`005b8c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8c64) · [`005b8c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c5c.md#insn-005b8c68)

~~~diff
- 005b8c60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b8c60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b8c60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 005b8c60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b8c60 bytes fd7b05a9
- 005b8c64 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b8c64 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b8c64 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 005b8c64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b8c64 bytes f65706a9
- 005b8c68 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b8c68 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 005b8c68 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 005b8c68 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b8c68 bytes f44f07a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64990e890e78a2d95b392abf9be47918"></a>

### [`005b8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fdc.md) → [`005bb208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb208.md) FUN_005bb208

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005bb20c",
      "incomplete_value": false,
      "site": "005bb210",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8fe0",
      "incomplete_value": false,
      "site": "005b8fe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:bd0:8"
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
      "005bb210",
      "DATA",
      [
        "storage",
        "00c71bd0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005bb210",
      "DATA",
      [
        "storage",
        "00c754f0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fdc.md#insn-005b8fdc) · [`005b8fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fdc.md#insn-005b8fe0)
- 新版 [`005bb208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb208.md#insn-005bb208) · [`005bb20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb208.md#insn-005bb20c)

~~~diff
- 005b8fdc ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb208 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b8fdc bytes c83500b0
+ 005bb208 bytes c83500d0
- 005b8fe0 ["COPY", "tmp:0:8", ["const:bd0:8"]]
- 005b8fe0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b8fe0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b8fe0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb20c ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 005bb20c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb20c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb20c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b8fe0 bytes 08412f91
+ 005bb20c bytes 08c11391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5df653abd59a681ba2831412339ecdbd"></a>

### [`005b8fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fec.md) → [`005bb218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb218.md) FUN_005bb218

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005bb228",
      "incomplete_value": false,
      "site": "005bb230",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b8ffc",
      "incomplete_value": false,
      "site": "005b9004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:bd0:8"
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
      "005bb230",
      "DATA",
      [
        "storage",
        "00c71bd0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005bb230",
      "DATA",
      [
        "storage",
        "00c754f0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b8ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fec.md#insn-005b8ff8) · [`005b8ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fec.md#insn-005b8ffc) · [`005b9008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8fec.md#insn-005b9008)
- 新版 [`005bb224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb218.md#insn-005bb224) · [`005bb228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb218.md#insn-005bb228) · [`005bb234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb218.md#insn-005bb234)

~~~diff
- 005b8ff8 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb224 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b8ff8 bytes c83500b0
+ 005bb224 bytes c83500d0
- 005b8ffc ["COPY", "tmp:0:8", ["const:bd0:8"]]
- 005b8ffc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b8ffc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b8ffc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb228 ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 005bb228 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb228 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b8ffc bytes 08412f91
+ 005bb228 bytes 08c11391
- 005b9008 ["INT_ADD", "register:40f0:8", ["const:5b9008:8", "const:4:8"]]
- 005b9008 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005bb234 ["INT_ADD", "register:40f0:8", ["const:5bb234:8", "const:4:8"]]
+ 005bb234 ["CALL", null, ["callee:00c5caf0:8"]]
- 005b9008 bytes 72801a94
+ 005bb234 bytes 2f861a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91f217a718520b0864a40e75ef4d1f40"></a>

### [`005b902c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b902c.md) → [`005bb258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb258.md) FUN_005bb258

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb264",
      "incomplete_value": false,
      "site": "005bb270",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9038",
      "incomplete_value": false,
      "site": "005b9044",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "005bb270",
      "DATA",
      [
        "storage",
        "00c71c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb270",
      "DATA",
      [
        "storage",
        "00c75540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b902c.md#insn-005b9034) · [`005b9038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b902c.md#insn-005b9038)
- 新版 [`005bb260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb258.md#insn-005bb260) · [`005bb264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb258.md#insn-005bb264)

~~~diff
- 005b9034 ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005bb260 ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b9034 bytes ca350090
+ 005bb260 bytes ca3500d0
- 005b9038 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 005b9038 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b9038 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b9038 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005bb264 ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005bb264 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005bb264 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005bb264 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b9038 bytes 4a813091
+ 005bb264 bytes 4a011591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2abbd06d5e2ec50b5a7483b1ade6682c"></a>

### [`005b9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9070.md) → [`005bb29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb29c.md) FUN_005bb29c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb2b4",
      "incomplete_value": false,
      "site": "005bb2c0",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9088",
      "incomplete_value": false,
      "site": "005b9094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "005bb2c0",
      "DATA",
      [
        "storage",
        "00c71c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb2c0",
      "DATA",
      [
        "storage",
        "00c75540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9070.md#insn-005b9084) · [`005b9088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9070.md#insn-005b9088) · [`005b90b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9070.md#insn-005b90b8)
- 新版 [`005bb2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb29c.md#insn-005bb2b0) · [`005bb2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb29c.md#insn-005bb2b4) · [`005bb2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb29c.md#insn-005bb2e4)

~~~diff
- 005b9084 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb2b0 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b9084 bytes c8350090
+ 005bb2b0 bytes c83500d0
- 005b9088 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 005b9088 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b9088 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b9088 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb2b4 ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005bb2b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb2b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb2b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b9088 bytes 08813091
+ 005bb2b4 bytes 08011591
- 005b90b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b90b8 ["INT_ADD", "register:40f0:8", ["const:5b90b8:8", "const:4:8"]]
- 005b90b8 ["CALLIND", null, ["register:0:8"]]
+ 005bb2e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb2e4 ["INT_ADD", "register:40f0:8", ["const:5bb2e4:8", "const:4:8"]]
+ 005bb2e4 ["CALLIND", null, ["register:0:8"]]
- 005b90b8 bytes 00013fd6
+ 005bb2e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5aa1bbff54076ba5355f70b4c6ee406"></a>

### [`005b90cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b90cc.md) → [`005bb2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb2f8.md) FUN_005bb2f8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb324",
      "incomplete_value": false,
      "site": "005bb324",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b90f8",
      "incomplete_value": false,
      "site": "005b90f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "005bb324",
      "DATA",
      [
        "storage",
        "00c71c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb324",
      "DATA",
      [
        "storage",
        "00c75540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b90e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b90cc.md#insn-005b90e0) · [`005b90ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b90cc.md#insn-005b90ec) · [`005b90f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b90cc.md#insn-005b90f0)
- 新版 [`005bb30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb2f8.md#insn-005bb30c) · [`005bb318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb2f8.md#insn-005bb318) · [`005bb31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb2f8.md#insn-005bb31c)

~~~diff
- 005b90e0 ["INT_ADD", "register:40f0:8", ["const:5b90e0:8", "const:4:8"]]
- 005b90e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005bb30c ["INT_ADD", "register:40f0:8", ["const:5bb30c:8", "const:4:8"]]
+ 005bb30c ["CALL", null, ["callee:00c5cae0:8"]]
- 005b90e0 bytes 38801a94
+ 005bb30c bytes f5851a94
- 005b90ec ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb318 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b90ec bytes c8350090
+ 005bb318 bytes c83500d0
- 005b90f0 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 005b90f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b90f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b90f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb31c ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005bb31c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb31c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb31c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b90f0 bytes 08813091
+ 005bb31c bytes 08011591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e8b46e37d575df167efc533e69a068a"></a>

### [`005b9154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9154.md) → [`005bb380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb380.md) FUN_005bb380

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb39c",
      "incomplete_value": false,
      "site": "005bb39c",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9170",
      "incomplete_value": false,
      "site": "005b9170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "005bb39c",
      "DATA",
      [
        "storage",
        "00c71c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb39c",
      "DATA",
      [
        "storage",
        "00c75540",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9154.md#insn-005b9168) · [`005b916c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9154.md#insn-005b916c) · [`005b9190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9154.md#insn-005b9190)
- 新版 [`005bb394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb380.md#insn-005bb394) · [`005bb398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb380.md#insn-005bb398) · [`005bb3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb380.md#insn-005bb3bc)

~~~diff
- 005b9168 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005bb394 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b9168 bytes c9350090
+ 005bb394 bytes c93500d0
- 005b916c ["COPY", "tmp:0:8", ["const:c20:8"]]
- 005b916c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b916c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b916c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005bb398 ["COPY", "tmp:0:8", ["const:540:8"]]
+ 005bb398 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005bb398 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005bb398 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b916c bytes 29813091
+ 005bb398 bytes 29011591
- 005b9190 ["COPY", "register:0:8", ["register:4048:8"]]
- 005b9190 ["INT_ADD", "register:40f0:8", ["const:5b9190:8", "const:4:8"]]
- 005b9190 ["CALLIND", null, ["register:0:8"]]
+ 005bb3bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005bb3bc ["INT_ADD", "register:40f0:8", ["const:5bb3bc:8", "const:4:8"]]
+ 005bb3bc ["CALLIND", null, ["register:0:8"]]
- 005b9190 bytes 20013fd6
+ 005bb3bc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17e5c1afdbea6952965dad12aa6bbb8d"></a>

### [`005b93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md) → [`005bb5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb5e0.md) FUN_005bb5e0

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`005b70c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b70c4.md) · 呼出先 7件 [`0059a470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a470.md) [`005b9968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9968.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005bb618",
      "incomplete_value": false,
      "site": "005bb620",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b93ec",
      "incomplete_value": false,
      "site": "005b93f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:8f0:8"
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
      "005bb620",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "005bb6d8",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb620",
      "DATA",
      [
        "storage",
        "00c75210",
        null,
        "pointer"
      ]
    ],
    [
      "005bb6d8",
      "READ",
      [
        "storage",
        "00c75220",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b93e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md#insn-005b93e4) · [`005b93e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md#insn-005b93e8) · [`005b93ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md#insn-005b93ec)
- 新版 [`005bb610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb5e0.md#insn-005bb610) · [`005bb614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb5e0.md#insn-005bb614) · [`005bb618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb5e0.md#insn-005bb618)

~~~diff
- 005b93e4 ["INT_ADD", "register:40f0:8", ["const:5b93e4:8", "const:4:8"]]
- 005b93e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005bb610 ["INT_ADD", "register:40f0:8", ["const:5bb610:8", "const:4:8"]]
+ 005bb610 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b93e4 bytes 777f1a94
+ 005bb610 bytes 34851a94
- 005b93e8 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb614 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b93e8 bytes c8350090
+ 005bb614 bytes c83500d0
- 005b93ec ["COPY", "tmp:0:8", ["const:8f0:8"]]
- 005b93ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b93ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b93ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb618 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005bb618 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb618 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb618 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b93ec bytes 08c12391
+ 005bb618 bytes 08410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a179b27aed9c37bb361fb4f7a01dec9"></a>

### [`005b952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b952c.md) → [`005bb758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb758.md) FUN_005bb758

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb764",
      "incomplete_value": false,
      "site": "005bb770",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9538",
      "incomplete_value": false,
      "site": "005b9544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "005bb770",
      "DATA",
      [
        "storage",
        "00c71ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb770",
      "DATA",
      [
        "storage",
        "00c755c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b952c.md#insn-005b9534) · [`005b9538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b952c.md#insn-005b9538)
- 新版 [`005bb760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb758.md#insn-005bb760) · [`005bb764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb758.md#insn-005bb764)

~~~diff
- 005b9534 ["COPY", "register:4050:8", ["const:c71000:8"]]
+ 005bb760 ["COPY", "register:4050:8", ["const:c75000:8"]]
- 005b9534 bytes ca350090
+ 005bb760 bytes ca3500d0
- 005b9538 ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 005b9538 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005b9538 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005b9538 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005bb764 ["COPY", "tmp:0:8", ["const:5c0:8"]]
+ 005bb764 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005bb764 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005bb764 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005b9538 bytes 4a813291
+ 005bb764 bytes 4a011791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0574902bfcba04f7cc00c1a49aef9877"></a>

### [`005b9570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9570.md) → [`005bb79c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb79c.md) FUN_005bb79c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb7b4",
      "incomplete_value": false,
      "site": "005bb7c0",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9588",
      "incomplete_value": false,
      "site": "005b9594",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "005bb7c0",
      "DATA",
      [
        "storage",
        "00c71ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb7c0",
      "DATA",
      [
        "storage",
        "00c755c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9570.md#insn-005b9584) · [`005b9588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9570.md#insn-005b9588) · [`005b95b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9570.md#insn-005b95b8)
- 新版 [`005bb7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb79c.md#insn-005bb7b0) · [`005bb7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb79c.md#insn-005bb7b4) · [`005bb7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb79c.md#insn-005bb7e4)

~~~diff
- 005b9584 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005bb7b0 ["COPY", "register:4040:8", ["const:c75000:8"]]
- 005b9584 bytes c8350090
+ 005bb7b0 bytes c83500d0
- 005b9588 ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 005b9588 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b9588 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b9588 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005bb7b4 ["COPY", "tmp:0:8", ["const:5c0:8"]]
+ 005bb7b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb7b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005bb7b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b9588 bytes 08813291
+ 005bb7b4 bytes 08011791
- 005b95b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b95b8 ["INT_ADD", "register:40f0:8", ["const:5b95b8:8", "const:4:8"]]
- 005b95b8 ["CALLIND", null, ["register:0:8"]]
+ 005bb7e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb7e4 ["INT_ADD", "register:40f0:8", ["const:5bb7e4:8", "const:4:8"]]
+ 005bb7e4 ["CALLIND", null, ["register:0:8"]]
- 005b95b8 bytes 00013fd6
+ 005bb7e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b2d15cc151b5fdf83f2e0cc4df96513"></a>

### [`005b95cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b95cc.md) → [`005bb7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb7f8.md) FUN_005bb7f8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005bb824",
      "incomplete_value": false,
      "site": "005bb824",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b95f8",
      "incomplete_value": false,
      "site": "005b95f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "site": "005b9614"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "005bb840"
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
      "005bb824",
      "DATA",
      [
        "storage",
        "00c71ca0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b9614",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "005bb824",
      "DATA",
      [
        "storage",
        "00c755c0",
        null,
        "undefined *"
      ]
    ],
    [
      "005bb840",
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

- 旧版 [`005b9614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b95cc.md#insn-005b9614) · [`005b95e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b95cc.md#insn-005b95e0)
- 新版 [`005bb840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb7f8.md#insn-005bb840) · [`005bb80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb7f8.md#insn-005bb80c)

~~~diff
- 005b9614 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b9614 ["INT_ADD", "register:40f0:8", ["const:5b9614:8", "const:4:8"]]
- 005b9614 ["CALLIND", null, ["register:0:8"]]
- 005b9614 bytes 00013fd6
+ 005bb840 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb840 ["INT_ADD", "register:40f0:8", ["const:5bb840:8", "const:4:8"]]
+ 005bb840 ["CALLIND", null, ["register:0:8"]]
+ 005bb840 bytes 00013fd6
- 005b95e0 ["INT_ADD", "register:40f0:8", ["const:5b95e0:8", "const:4:8"]]
- 005b95e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005bb80c ["INT_ADD", "register:40f0:8", ["const:5bb80c:8", "const:4:8"]]
+ 005bb80c ["CALL", null, ["callee:00c5cae0:8"]]
- 005b95e0 bytes f87e1a94
+ 005bb80c bytes b5841a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ce688cfd3e5b98167ceac74867a466e"></a>

### [`005b9654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9654.md) → [`005bb880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb880.md) FUN_005bb880

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "005bb89c",
      "incomplete_value": false,
      "site": "005bb89c",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b9670",
      "incomplete_value": false,
      "site": "005b9670",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "005bb89c",
      "DATA",
      [
        "storage",
        "00c71ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005bb89c",
      "DATA",
      [
        "storage",
        "00c755c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9654.md#insn-005b9668) · [`005b966c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9654.md#insn-005b966c) · [`005b9690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9654.md#insn-005b9690)
- 新版 [`005bb894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb880.md#insn-005bb894) · [`005bb898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb880.md#insn-005bb898) · [`005bb8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb880.md#insn-005bb8bc)

~~~diff
- 005b9668 ["COPY", "register:4048:8", ["const:c71000:8"]]
+ 005bb894 ["COPY", "register:4048:8", ["const:c75000:8"]]
- 005b9668 bytes c9350090
+ 005bb894 bytes c93500d0
- 005b966c ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 005b966c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b966c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b966c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005bb898 ["COPY", "tmp:0:8", ["const:5c0:8"]]
+ 005bb898 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005bb898 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005bb898 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b966c bytes 29813291
+ 005bb898 bytes 29011791
- 005b9690 ["COPY", "register:0:8", ["register:4048:8"]]
- 005b9690 ["INT_ADD", "register:40f0:8", ["const:5b9690:8", "const:4:8"]]
- 005b9690 ["CALLIND", null, ["register:0:8"]]
+ 005bb8bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005bb8bc ["INT_ADD", "register:40f0:8", ["const:5bb8bc:8", "const:4:8"]]
+ 005bb8bc ["CALLIND", null, ["register:0:8"]]
- 005b9690 bytes 20013fd6
+ 005bb8bc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52d039e946d2445b12fd3e4a5d9d4bd0"></a>

### [`005b9a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9a68.md) → [`005bbc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bbc94.md) _INIT_61

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 85.31% / 新版 85.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_value` 4件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005bbcd0",
      "incomplete_value": true,
      "site": "005bbcec",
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
      "definition_site": "005b9aa4",
      "incomplete_value": true,
      "site": "005b9ac0",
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
      "definition_site": "005bbcf4",
      "incomplete_value": true,
      "site": "005bbd10",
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
      "definition_site": "005b9ac8",
      "incomplete_value": true,
      "site": "005b9ae4",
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
      "definition_site": "005bbd14",
      "incomplete_value": true,
      "site": "005bbd30",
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
      "definition_site": "005b9ae8",
      "incomplete_value": true,
      "site": "005b9b04",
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
      "005bbcd0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005bbcf4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005bbd14",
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
      "005bbcd0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005bbcf4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005bbd14",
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

- 旧版 [`005b9b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9a68.md#insn-005b9b40) · [`005b9bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9a68.md#insn-005b9bb8) · [`005b9bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9a68.md#insn-005b9bdc)
- 新版 [`005bbe08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bbc94.md#insn-005bbe08)

~~~diff
- 005b9b40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:89:8"]]
- 005b9b40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b9b40 bytes 8092883c
- 005b9bb8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 005b9bb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 005b9bb8 bytes 610200f9
- 005b9bdc ["INT_ADD", "register:40f0:8", ["const:5b9bdc:8", "const:4:8"]]
- 005b9bdc ["CALL", null, ["callee:0043dd98:8"]]
+ 005bbe08 ["INT_ADD", "register:40f0:8", ["const:5bbe08:8", "const:4:8"]]
+ 005bbe08 ["CALL", null, ["callee:0043dd98:8"]]
- 005b9bdc bytes e307fa97
+ 005bbe08 bytes e407fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b409c0de2de820e55616f74ba5aec91"></a>

### [`005b9e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e98.md) → [`005bc0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc0c4.md) FUN_005bc0c4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md)
- 新版 呼出元 1件 [`008552c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00855/008552c8.md) · 呼出先 2件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md)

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
      "site": "005bc0e0",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b9eb4",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "005bc0e0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ],
  "added": [
    [
      "005bc0e0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e98.md#insn-005b9eb4) · [`005b9eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e98.md#insn-005b9eb8)
- 新版 [`005bc0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc0c4.md#insn-005bc0e0) · [`005bc0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc0c4.md#insn-005bc0e4)

~~~diff
- 005b9eb4 ["INT_ADD", "register:40f0:8", ["const:5b9eb4:8", "const:4:8"]]
- 005b9eb4 ["CALL", null, ["ram:48d068:8"]]
+ 005bc0e0 ["INT_ADD", "register:40f0:8", ["const:5bc0e0:8", "const:4:8"]]
+ 005bc0e0 ["CALL", null, ["ram:48f298:8"]]
- 005b9eb4 bytes 6d4cfb97
+ 005bc0e0 bytes 6e4cfb97
- 005b9eb8 ["INT_ADD", "register:40f0:8", ["const:5b9eb8:8", "const:4:8"]]
- 005b9eb8 ["CALL", null, ["callee:0048f424:8"]]
+ 005bc0e4 ["INT_ADD", "register:40f0:8", ["const:5bc0e4:8", "const:4:8"]]
+ 005bc0e4 ["CALL", null, ["callee:0048f424:8"]]
- 005b9eb8 bytes cf4cfb97
+ 005bc0e4 bytes d04cfb97
~~~


<a id="compare-65f203c47df79ac8ff7107613f78f9b9"></a>

### [`005b9ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9ee0.md) → [`005bc10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc10c.md) FUN_005bc10c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 3件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md)
- 新版 呼出元 1件 [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 3件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f424.md) [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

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
      "site": "005bc12c",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b9f00",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "005bc12c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ],
  "added": [
    [
      "005bc12c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b9f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9ee0.md#insn-005b9f00) · [`005b9f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9ee0.md#insn-005b9f04) · [`005b9f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9ee0.md#insn-005b9f2c)
- 新版 [`005bc12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc10c.md#insn-005bc12c) · [`005bc130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc10c.md#insn-005bc130) · [`005bc158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc10c.md#insn-005bc158)

~~~diff
- 005b9f00 ["INT_ADD", "register:40f0:8", ["const:5b9f00:8", "const:4:8"]]
- 005b9f00 ["CALL", null, ["ram:48d068:8"]]
+ 005bc12c ["INT_ADD", "register:40f0:8", ["const:5bc12c:8", "const:4:8"]]
+ 005bc12c ["CALL", null, ["ram:48f298:8"]]
- 005b9f00 bytes 5a4cfb97
+ 005bc12c bytes 5b4cfb97
- 005b9f04 ["INT_ADD", "register:40f0:8", ["const:5b9f04:8", "const:4:8"]]
- 005b9f04 ["CALL", null, ["callee:0048f424:8"]]
+ 005bc130 ["INT_ADD", "register:40f0:8", ["const:5bc130:8", "const:4:8"]]
+ 005bc130 ["CALL", null, ["callee:0048f424:8"]]
- 005b9f04 bytes bc4cfb97
+ 005bc130 bytes bd4cfb97
- 005b9f2c ["INT_ADD", "register:40f0:8", ["const:5b9f2c:8", "const:4:8"]]
- 005b9f2c ["CALL", null, ["callee:005bc180:8"]]
+ 005bc158 ["INT_ADD", "register:40f0:8", ["const:5bc158:8", "const:4:8"]]
+ 005bc158 ["CALL", null, ["callee:005bc180:8"]]
- 005b9f2c bytes 0a000094
+ 005bc158 bytes 0a000094
~~~


<a id="compare-fcf30ed71906b5d1361a43edd4f0b9de"></a>

### [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) → [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md) FUN_005bc180

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b9ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9ee0.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`005bc10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc10c.md) · 呼出先 18件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_return_alignment

命令の説明率　旧版 93.12% / 新版 93.12%

CFGの説明率　旧版 83.05% / 新版 84.48%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 4件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005bc1d0",
      "incomplete_value": false,
      "site": "005bc1d8",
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
      "definition_site": "005b9fa4",
      "incomplete_value": false,
      "site": "005b9fac",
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
      "definition_site": "005bc3c0",
      "incomplete_value": true,
      "site": "005bc3c4",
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
      "definition_site": "005ba194",
      "incomplete_value": true,
      "site": "005ba198",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005bc3bc",
      "incomplete_value": true,
      "site": "005bc3c8",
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
      "definition_site": "005ba190",
      "incomplete_value": true,
      "site": "005ba19c",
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
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005bc1d8",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "005bc200",
      "PARAM",
      [
        "storage",
        "00ca7bb0",
        null,
        null
      ]
    ],
    [
      "005bc3b0",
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
      "005bc1d8",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "005bc200",
      "PARAM",
      [
        "storage",
        "00cab8f0",
        null,
        null
      ]
    ],
    [
      "005bc3b0",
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

- 旧版 [`005b9fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md#insn-005b9fe0) · [`005ba210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md#insn-005ba210) · [`005ba240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md#insn-005ba240)
- 新版 [`005bc20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md#insn-005bc20c) · [`005bc43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md#insn-005bc43c)

~~~diff
- 005b9fe0 ["INT_ADD", "register:40f0:8", ["const:5b9fe0:8", "const:4:8"]]
- 005b9fe0 ["CALL", null, ["callee:004953a8:8"]]
+ 005bc20c ["INT_ADD", "register:40f0:8", ["const:5bc20c:8", "const:4:8"]]
+ 005bc20c ["CALL", null, ["callee:004953a8:8"]]
- 005b9fe0 bytes 6664fb97
+ 005bc20c bytes 6764fb97
- 005ba210 ["INT_ADD", "register:40f0:8", ["const:5ba210:8", "const:4:8"]]
- 005ba210 ["CALL", null, ["callee:005bc510:8"]]
+ 005bc43c ["INT_ADD", "register:40f0:8", ["const:5bc43c:8", "const:4:8"]]
+ 005bc43c ["CALL", null, ["callee:005bc510:8"]]
- 005ba210 bytes 35000094
+ 005bc43c bytes 35000094
- 005ba240 ["COPY", "register:0:8", ["register:40f0:8"]]
- 005ba240 ["RETURN", null, ["register:0:8"]]
- 005ba240 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


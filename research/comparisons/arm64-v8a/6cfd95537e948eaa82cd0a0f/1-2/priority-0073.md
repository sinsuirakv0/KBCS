# v16.0.4 → v16.1.0 · 最優先の変更候補 (73)

[一覧の目次](README.md)

<a id="compare-8083d2e07d0aebaf452dd3e44e46077a"></a>

### [`00bc3acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md) → [`00bc7408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7408.md) _ZN8firebase13remote_config8internal15config_settings13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3b0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7448"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3ae8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3ae0",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3ae8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc744c"
      ]
    ],
    [
      "unmatched:00bc3af0",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc741c",
      "READ",
      [
        "storage",
        "01156748",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7424",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc744c"
      ]
    ],
    [
      "00bc742c",
      "PARAM",
      [
        "storage",
        "002b991a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3ae8) · [`00bc3b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3b04) · [`00bc3b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3b0c)
- 新版 [`00bc7440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7408.md#insn-00bc7440)

~~~diff
- 00bc3ae8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3ae8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc3ae8 bytes 410100b5
- 00bc3b04 ["INT_ADD", "register:40f0:8", ["const:bc3b04:8", "const:4:8"]]
- 00bc3b04 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7440 ["INT_ADD", "register:40f0:8", ["const:bc7440:8", "const:4:8"]]
+ 00bc7440 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3b04 bytes cf610294
+ 00bc7440 bytes c8610294
- 00bc3b0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bc3b0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3b0c bytes 806e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbfa9ce3363a6d1c0b71fdb85ca8a21b"></a>

### [`00bc3b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md) → [`00bc7478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7478.md) _ZN8firebase13remote_config8internal15config_settings10GetFieldIdENS2_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7494",
      "incomplete_value": false,
      "site": "00bc7498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3b58",
      "incomplete_value": false,
      "site": "00bc3b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc74a4",
      "incomplete_value": true,
      "site": "00bc74b0",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3b68",
      "incomplete_value": true,
      "site": "00bc3b74",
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
              "INT_LEFT"
            ]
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
      "00bc7494",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc74a4",
      "DATA",
      [
        "storage",
        "011278f8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc7494",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc74a4",
      "DATA",
      [
        "storage",
        "01156768",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b5c) · [`00bc3b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b54) · [`00bc3b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b58)
- 新版 [`00bc7498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7478.md#insn-00bc7498) · [`00bc7490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7478.md#insn-00bc7490) · [`00bc7494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7478.md#insn-00bc7494)

~~~diff
- 00bc3b5c ["INT_ADD", "register:40f0:8", ["const:bc3b5c:8", "const:4:8"]]
- 00bc3b5c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc7498 ["INT_ADD", "register:40f0:8", ["const:bc7498:8", "const:4:8"]]
+ 00bc7498 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3b5c bytes f5610294
+ 00bc7498 bytes ee610294
- 00bc3b54 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc7490 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc3b54 bytes 20b7ffd0
+ 00bc7490 bytes 00b7fff0
- 00bc3b58 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc3b58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3b58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3b58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc7494 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc7494 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7494 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7494 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3b58 bytes 003c1691
+ 00bc7494 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62ec9104acd89841b62a396bf896a5ec"></a>

### [`00bc3b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md) → [`00bc74b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74b4.md) _ZN8firebase13remote_config8internal23config_settings_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3ba4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc74e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc74c8",
      "incomplete_value": true,
      "site": "00bc74c8",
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
      "definition_site": "00bc3b8c",
      "incomplete_value": true,
      "site": "00bc3b8c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc74c4",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3b98",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc3b9c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00bc74c4",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc74d4",
      "PARAM",
      [
        "storage",
        "002ba8f9",
        null,
        "string"
      ]
    ],
    [
      "00bc74d8",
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

- 旧版 [`00bc3b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3b8c) · [`00bc3b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3b9c) · [`00bc3ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3ba4)
- 新版 [`00bc74c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74b4.md#insn-00bc74c8)

~~~diff
- 00bc3b8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc3b8c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc74c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc74c8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc3b8c bytes e80000b5
+ 00bc74c8 bytes e80000b5
- 00bc3b9c ["INT_ADD", "register:40f0:8", ["const:bc3b9c:8", "const:4:8"]]
- 00bc3b9c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3b9c bytes a9610294
- 00bc3ba4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
- 00bc3ba4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3ba4 bytes 608204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33c6ab764a48a17761b5f0d31b1b06f3"></a>

### [`00bc3bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md) → [`00bc74f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74f4.md) _ZN8firebase13remote_config8internal23config_settings_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7520",
      "incomplete_value": true,
      "site": "00bc7520",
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
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3be4",
      "incomplete_value": true,
      "site": "00bc3be4",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7508",
      "incomplete_value": true,
      "site": "00bc7508",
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
      "definition_site": "00bc3bcc",
      "incomplete_value": true,
      "site": "00bc3bcc",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7510",
      "incomplete_value": false,
      "site": "00bc7518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:8f9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3bd4",
      "incomplete_value": false,
      "site": "00bc3bdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:bc5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7504",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7510",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc7520",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7504",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7510",
      "PARAM",
      [
        "storage",
        "002ba8f9",
        null,
        "string"
      ]
    ],
    [
      "00bc7520",
      "WRITE",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3bdc) · [`00bc3be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3be4) · [`00bc3bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3bc4)
- 新版 [`00bc7518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74f4.md#insn-00bc7518) · [`00bc7520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74f4.md#insn-00bc7520) · [`00bc7500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc74f4.md#insn-00bc7500)

~~~diff
- 00bc3bdc ["INT_ADD", "register:40f0:8", ["const:bc3bdc:8", "const:4:8"]]
- 00bc3bdc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7518 ["INT_ADD", "register:40f0:8", ["const:bc7518:8", "const:4:8"]]
+ 00bc7518 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3bdc bytes 99610294
+ 00bc7518 bytes 92610294
- 00bc3be4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
- 00bc3be4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7520 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:770:8"]]
+ 00bc7520 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3be4 bytes 608204f9
+ 00bc7520 bytes 60ba03f9
- 00bc3bc4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7500 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3bc4 bytes 332b0090
+ 00bc7500 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ee1d267df7591d70990387d64eff97c"></a>

### [`00bc3c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md) → [`00bc7578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7578.md) _ZN8firebase13remote_config8internal23config_settings_builder10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3c3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3c40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3c40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3c3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc3c40",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc7588",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7578",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc757c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc7588",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c3c) · [`00bc3c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c40) · [`00bc3c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c50)
- 新版 [`00bc758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7578.md#insn-00bc758c)

~~~diff
- 00bc3c3c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bc3c3c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc3c3c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc3c3c bytes f30f1ef8
- 00bc3c40 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc3c40 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc3c40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc3c40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc3c40 bytes fd7b01a9
- 00bc3c50 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc3c50 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bc758c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc758c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc3c50 bytes 080100b5
+ 00bc758c bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5a3d35fb29250764cf104004f50de55"></a>

### [`00bc3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md) → [`00bc75c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc75c8.md) _ZN8firebase13remote_config8internal23config_settings_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7620",
      "incomplete_value": true,
      "site": "00bc7620",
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
            "const:778:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ce4",
      "incomplete_value": true,
      "site": "00bc3ce4",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc75fc",
      "incomplete_value": true,
      "site": "00bc7608",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:770:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3cc0",
      "incomplete_value": true,
      "site": "00bc3ccc",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:900:8"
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
      "00bc75dc",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc75fc",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7620",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc75dc",
      "READ",
      [
        "storage",
        "01156778",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc75fc",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7620",
      "WRITE",
      [
        "storage",
        "01156778",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3ccc) · [`00bc3ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3ce4) · [`00bc3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3c9c)
- 新版 [`00bc7608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc75c8.md#insn-00bc7608) · [`00bc7620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc75c8.md#insn-00bc7620) · [`00bc75d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc75c8.md#insn-00bc75d8)

~~~diff
- 00bc3ccc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3ccc ["INT_ADD", "register:40f0:8", ["const:bc3ccc:8", "const:4:8"]]
- 00bc3ccc ["CALLIND", null, ["register:0:8"]]
+ 00bc7608 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc7608 ["INT_ADD", "register:40f0:8", ["const:bc7608:8", "const:4:8"]]
+ 00bc7608 ["CALLIND", null, ["register:0:8"]]
- 00bc3ccc bytes 00013fd6
+ 00bc7608 bytes 00013fd6
- 00bc3ce4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3ce4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:908:8"]]
- 00bc3ce4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc7620 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc7620 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:778:8"]]
+ 00bc7620 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3ce4 bytes a0222439
+ 00bc7620 bytes a0e21d39
- 00bc3c9c ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bc75d8 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bc3c9c bytes 352b0090
+ 00bc75d8 bytes 752c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1426eeb3fdf4a5172f1086e252c0492c"></a>

### [`00bc3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md) → [`00bc7634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7634.md) _ZN8firebase13remote_config8internal23config_settings_builder12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7670",
      "incomplete_value": true,
      "site": "00bc7670",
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
            "const:778:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3d34",
      "incomplete_value": true,
      "site": "00bc3d34",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7690",
      "incomplete_value": true,
      "site": "00bc7690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3d54",
      "incomplete_value": true,
      "site": "00bc3d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:900:8"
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
      "definition_site": "00bc764c",
      "incomplete_value": true,
      "site": "00bc764c",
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
      "definition_site": "00bc3d10",
      "incomplete_value": true,
      "site": "00bc3d10",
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
      "00bc7648",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7654",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7670",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7648",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7654",
      "READ",
      [
        "storage",
        "01156778",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7670",
      "WRITE",
      [
        "storage",
        "01156778",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d34) · [`00bc3d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d50) · [`00bc3d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d54)
- 新版 [`00bc7670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7634.md#insn-00bc7670) · [`00bc768c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7634.md#insn-00bc768c) · [`00bc7690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7634.md#insn-00bc7690)

~~~diff
- 00bc3d34 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3d34 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3d34 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:908:8"]]
- 00bc3d34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc7670 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc7670 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc7670 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:778:8"]]
+ 00bc7670 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3d34 bytes bf222439
+ 00bc7670 bytes bfe21d39
- 00bc3d50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3d50 ["INT_ADD", "register:40f0:8", ["const:bc3d50:8", "const:4:8"]]
- 00bc3d50 ["CALLIND", null, ["register:0:8"]]
+ 00bc768c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc768c ["INT_ADD", "register:40f0:8", ["const:bc768c:8", "const:4:8"]]
+ 00bc768c ["CALLIND", null, ["register:0:8"]]
- 00bc3d50 bytes 00013fd6
+ 00bc768c bytes 00013fd6
- 00bc3d54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
- 00bc3d54 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc3d54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc7690 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:770:8"]]
+ 00bc7690 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc7690 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc3d54 bytes 9f8204f9
+ 00bc7690 bytes 9fba03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59d3a3229e182f128fa732783baf17bb"></a>

### [`00bc3d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md) → [`00bc76a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc76a4.md) _ZN8firebase13remote_config8internal23config_settings_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3da8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc76e4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3d84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3d7c",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3d84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc76e8"
      ]
    ],
    [
      "unmatched:00bc3d8c",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc76b8",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc76c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc76e8"
      ]
    ],
    [
      "00bc76c8",
      "PARAM",
      [
        "storage",
        "002ba8f9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3d84) · [`00bc3da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3da0) · [`00bc3da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3da8)
- 新版 [`00bc76dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc76a4.md#insn-00bc76dc)

~~~diff
- 00bc3d84 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3d84 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc3d84 bytes 410100b5
- 00bc3da0 ["INT_ADD", "register:40f0:8", ["const:bc3da0:8", "const:4:8"]]
- 00bc3da0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc76dc ["INT_ADD", "register:40f0:8", ["const:bc76dc:8", "const:4:8"]]
+ 00bc76dc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3da0 bytes 28610294
+ 00bc76dc bytes 21610294
- 00bc3da8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
- 00bc3da8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3da8 bytes 808204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18ae7fb6491ba6a7a3d846b76fdf414c"></a>

### [`00bc3dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md) → [`00bc7714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7714.md) _ZN8firebase13remote_config8internal23config_settings_builder11GetMethodIdENS2_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7730",
      "incomplete_value": false,
      "site": "00bc7734",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3df4",
      "incomplete_value": false,
      "site": "00bc3df8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc7740",
      "incomplete_value": true,
      "site": "00bc774c",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3e04",
      "incomplete_value": true,
      "site": "00bc3e10",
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
              "INT_LEFT"
            ]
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
      "00bc7730",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc7740",
      "DATA",
      [
        "storage",
        "01127910",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7730",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bc7740",
      "DATA",
      [
        "storage",
        "01156780",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3df8) · [`00bc3df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3df0) · [`00bc3df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3df4)
- 新版 [`00bc7734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7714.md#insn-00bc7734) · [`00bc772c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7714.md#insn-00bc772c) · [`00bc7730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7714.md#insn-00bc7730)

~~~diff
- 00bc3df8 ["INT_ADD", "register:40f0:8", ["const:bc3df8:8", "const:4:8"]]
- 00bc3df8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc7734 ["INT_ADD", "register:40f0:8", ["const:bc7734:8", "const:4:8"]]
+ 00bc7734 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3df8 bytes 4e610294
+ 00bc7734 bytes 47610294
- 00bc3df0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bc772c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bc3df0 bytes 20b7ffb0
+ 00bc772c bytes 00b7ffd0
- 00bc3df4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bc3df4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3df4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3df4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc7730 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bc7730 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7730 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7730 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3df4 bytes 00600f91
+ 00bc7730 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4305b04ad9da2cca2f336d2f43517a12"></a>

### [`00bc3e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md) → [`00bc7750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7750.md) _ZN8firebase13remote_config8internal23config_settings_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3e54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7790"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc3e30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc3e28",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc3e30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7794"
      ]
    ],
    [
      "unmatched:00bc3e38",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc7764",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc776c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7794"
      ]
    ],
    [
      "00bc7774",
      "PARAM",
      [
        "storage",
        "002ba8f9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e30) · [`00bc3e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e4c) · [`00bc3e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e54)
- 新版 [`00bc7788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7750.md#insn-00bc7788)

~~~diff
- 00bc3e30 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc3e30 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc3e30 bytes 410100b5
- 00bc3e4c ["INT_ADD", "register:40f0:8", ["const:bc3e4c:8", "const:4:8"]]
- 00bc3e4c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7788 ["INT_ADD", "register:40f0:8", ["const:bc7788:8", "const:4:8"]]
+ 00bc7788 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3e4c bytes fd600294
+ 00bc7788 bytes f6600294
- 00bc3e54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
- 00bc3e54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3e54 bytes 808204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1388e1a26a06186537e7d8ef7adc5d6"></a>

### [`00bc3e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md) → [`00bc77c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77c0.md) _ZN8firebase13remote_config8internal23config_settings_builder10GetFieldIdENS2_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc77dc",
      "incomplete_value": false,
      "site": "00bc77e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ea0",
      "incomplete_value": false,
      "site": "00bc3ea4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc77ec",
      "incomplete_value": true,
      "site": "00bc77f8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3eb0",
      "incomplete_value": true,
      "site": "00bc3ebc",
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
              "INT_LEFT"
            ]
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
      "00bc77dc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc77ec",
      "DATA",
      [
        "storage",
        "01127930",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc77dc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc77ec",
      "DATA",
      [
        "storage",
        "011567a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3ea4) · [`00bc3e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3e9c) · [`00bc3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3ea0)
- 新版 [`00bc77e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77c0.md#insn-00bc77e0) · [`00bc77d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77c0.md#insn-00bc77d8) · [`00bc77dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77c0.md#insn-00bc77dc)

~~~diff
- 00bc3ea4 ["INT_ADD", "register:40f0:8", ["const:bc3ea4:8", "const:4:8"]]
- 00bc3ea4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc77e0 ["INT_ADD", "register:40f0:8", ["const:bc77e0:8", "const:4:8"]]
+ 00bc77e0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc3ea4 bytes 23610294
+ 00bc77e0 bytes 1c610294
- 00bc3e9c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc77d8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc3e9c bytes 20b7ffd0
+ 00bc77d8 bytes 00b7fff0
- 00bc3ea0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc3ea0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3ea0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3ea0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc77dc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc77dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc77dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc77dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3ea0 bytes 003c1691
+ 00bc77dc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c7b8def7df05f1cc56e44f37bea2f93"></a>

### [`00bc3ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md) → [`00bc77fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77fc.md) _ZN8firebase13remote_config8internal22custom_signals_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embed

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7828",
      "incomplete_value": true,
      "site": "00bc7828",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3eec",
      "incomplete_value": true,
      "site": "00bc3eec",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7810",
      "incomplete_value": true,
      "site": "00bc7810",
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
      "definition_site": "00bc3ed4",
      "incomplete_value": true,
      "site": "00bc3ed4",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc781c",
      "incomplete_value": false,
      "site": "00bc7820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ee0",
      "incomplete_value": false,
      "site": "00bc3ee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:3d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc780c",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc781c",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc7828",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc780c",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc781c",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ],
    [
      "00bc7828",
      "WRITE",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3ee4) · [`00bc3eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3eec) · [`00bc3ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3ecc)
- 新版 [`00bc7820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77fc.md#insn-00bc7820) · [`00bc7828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77fc.md#insn-00bc7828) · [`00bc7808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc77fc.md#insn-00bc7808)

~~~diff
- 00bc3ee4 ["INT_ADD", "register:40f0:8", ["const:bc3ee4:8", "const:4:8"]]
- 00bc3ee4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7820 ["INT_ADD", "register:40f0:8", ["const:bc7820:8", "const:4:8"]]
+ 00bc7820 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3ee4 bytes d7600294
+ 00bc7820 bytes d0600294
- 00bc3eec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bc3eec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7a8:8"]]
+ 00bc7828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3eec bytes 609e04f9
+ 00bc7828 bytes 60d603f9
- 00bc3ecc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7808 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3ecc bytes 332b0090
+ 00bc7808 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd96fab07f999af9a8bee464dfeba894"></a>

### [`00bc3f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md) → [`00bc783c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc783c.md) _ZN8firebase13remote_config8internal22custom_signals_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embed

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7868",
      "incomplete_value": true,
      "site": "00bc7868",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3f2c",
      "incomplete_value": true,
      "site": "00bc3f2c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7850",
      "incomplete_value": true,
      "site": "00bc7850",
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
      "definition_site": "00bc3f14",
      "incomplete_value": true,
      "site": "00bc3f14",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7858",
      "incomplete_value": false,
      "site": "00bc7860",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3f1c",
      "incomplete_value": false,
      "site": "00bc3f24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:3d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc784c",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7858",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc7868",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc784c",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7858",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ],
    [
      "00bc7868",
      "WRITE",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f24) · [`00bc3f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f2c) · [`00bc3f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f0c)
- 新版 [`00bc7860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc783c.md#insn-00bc7860) · [`00bc7868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc783c.md#insn-00bc7868) · [`00bc7848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc783c.md#insn-00bc7848)

~~~diff
- 00bc3f24 ["INT_ADD", "register:40f0:8", ["const:bc3f24:8", "const:4:8"]]
- 00bc3f24 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7860 ["INT_ADD", "register:40f0:8", ["const:bc7860:8", "const:4:8"]]
+ 00bc7860 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3f24 bytes c7600294
+ 00bc7860 bytes c0600294
- 00bc3f2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bc3f2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7868 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7a8:8"]]
+ 00bc7868 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3f2c bytes 609e04f9
+ 00bc7868 bytes 60d603f9
- 00bc3f0c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7848 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3f0c bytes 332b0090
+ 00bc7848 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16a2d330cf5475cfd22127b18d67caf7"></a>

### [`00bc3f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md) → [`00bc787c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc787c.md) _ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc78ac",
      "incomplete_value": true,
      "site": "00bc78ac",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3f70",
      "incomplete_value": true,
      "site": "00bc3f70",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7890",
      "incomplete_value": true,
      "site": "00bc7890",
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
      "definition_site": "00bc3f54",
      "incomplete_value": true,
      "site": "00bc3f54",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc789c",
      "incomplete_value": false,
      "site": "00bc78a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3f60",
      "incomplete_value": false,
      "site": "00bc3f68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:3d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc788c",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc789c",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc78ac",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc788c",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc789c",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ],
    [
      "00bc78ac",
      "WRITE",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f68) · [`00bc3f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f70) · [`00bc3f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f4c)
- 新版 [`00bc78a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc787c.md#insn-00bc78a4) · [`00bc78ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc787c.md#insn-00bc78ac) · [`00bc7888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc787c.md#insn-00bc7888)

~~~diff
- 00bc3f68 ["INT_ADD", "register:40f0:8", ["const:bc3f68:8", "const:4:8"]]
- 00bc3f68 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc78a4 ["INT_ADD", "register:40f0:8", ["const:bc78a4:8", "const:4:8"]]
+ 00bc78a4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3f68 bytes b6600294
+ 00bc78a4 bytes af600294
- 00bc3f70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bc3f70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc78ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7a8:8"]]
+ 00bc78ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3f70 bytes 609e04f9
+ 00bc78ac bytes 60d603f9
- 00bc3f4c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7888 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3f4c bytes 332b0090
+ 00bc7888 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36bc345277ca661e622e884f2bca0a39"></a>

### [`00bc3f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md) → [`00bc78c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc78c0.md) _ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc78f0",
      "incomplete_value": true,
      "site": "00bc78f0",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3fb4",
      "incomplete_value": true,
      "site": "00bc3fb4",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc78d4",
      "incomplete_value": true,
      "site": "00bc78d4",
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
      "definition_site": "00bc3f98",
      "incomplete_value": true,
      "site": "00bc3f98",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc78dc",
      "incomplete_value": false,
      "site": "00bc78e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3fa0",
      "incomplete_value": false,
      "site": "00bc3fac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:3d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc78d0",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc78dc",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc78f0",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc78d0",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc78dc",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ],
    [
      "00bc78f0",
      "WRITE",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3fac) · [`00bc3fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3fb4) · [`00bc3f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3f90)
- 新版 [`00bc78e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc78c0.md#insn-00bc78e8) · [`00bc78f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc78c0.md#insn-00bc78f0) · [`00bc78cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc78c0.md#insn-00bc78cc)

~~~diff
- 00bc3fac ["INT_ADD", "register:40f0:8", ["const:bc3fac:8", "const:4:8"]]
- 00bc3fac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc78e8 ["INT_ADD", "register:40f0:8", ["const:bc78e8:8", "const:4:8"]]
+ 00bc78e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc3fac bytes a5600294
+ 00bc78e8 bytes 9e600294
- 00bc3fb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bc3fb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc78f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7a8:8"]]
+ 00bc78f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3fb4 bytes 609e04f9
+ 00bc78f0 bytes 60d603f9
- 00bc3f90 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc78cc ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc3f90 bytes 332b0090
+ 00bc78cc bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da0f9dbf44d2304e0618d27e23ebcd00"></a>

### [`00bc3fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md) → [`00bc7910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7910.md) _ZN8firebase13remote_config8internal22custom_signals_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_return_alignment

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7968",
      "incomplete_value": true,
      "site": "00bc7968",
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
            "const:7b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc402c",
      "incomplete_value": true,
      "site": "00bc402c",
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
            "const:940:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7944",
      "incomplete_value": true,
      "site": "00bc7950",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:7a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4008",
      "incomplete_value": true,
      "site": "00bc4014",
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
                "const:1127000:8"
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
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc403c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7924",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7930",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc4030"
      ]
    ],
    [
      "00bc7944",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7924",
      "READ",
      [
        "storage",
        "011567b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7930",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc796c"
      ]
    ],
    [
      "00bc7944",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc4014) · [`00bc402c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc402c) · [`00bc403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc403c)
- 新版 [`00bc7950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7910.md#insn-00bc7950) · [`00bc7968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7910.md#insn-00bc7968)

~~~diff
- 00bc4014 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc4014 ["INT_ADD", "register:40f0:8", ["const:bc4014:8", "const:4:8"]]
- 00bc4014 ["CALLIND", null, ["register:0:8"]]
+ 00bc7950 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc7950 ["INT_ADD", "register:40f0:8", ["const:bc7950:8", "const:4:8"]]
+ 00bc7950 ["CALLIND", null, ["register:0:8"]]
- 00bc4014 bytes 00013fd6
+ 00bc7950 bytes 00013fd6
- 00bc402c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc402c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:940:8"]]
- 00bc402c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc7968 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc7968 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7b0:8"]]
+ 00bc7968 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc402c bytes a0022539
+ 00bc7968 bytes a0c21e39
- 00bc403c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bc403c ["RETURN", null, ["register:0:8"]]
- 00bc403c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea9f2a761d1340dd26e4c22775e0b1ad"></a>

### [`00bc4040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md) → [`00bc797c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc797c.md) _ZN8firebase13remote_config8internal22custom_signals_builder12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc407c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc409c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc79b8"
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
      "00bc7990",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc799c",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc79a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc4080"
      ]
    ]
  ],
  "added": [
    [
      "00bc7990",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc799c",
      "READ",
      [
        "storage",
        "011567b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc79a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc79bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc4058) · [`00bc4078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc4078) · [`00bc407c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc407c)
- 新版 [`00bc7994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc797c.md#insn-00bc7994)

~~~diff
- 00bc4058 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4058 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00bc7994 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc7994 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00bc4058 bytes 410200b4
+ 00bc7994 bytes 410200b4
- 00bc4078 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc4078 ["INT_ADD", "register:40f0:8", ["const:bc4078:8", "const:4:8"]]
- 00bc4078 ["CALLIND", null, ["register:0:8"]]
- 00bc4078 bytes 00013fd6
- 00bc407c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc407c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc407c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:940:8"]]
- 00bc407c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc407c bytes bf022539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbae8c11be6c80a9f758e0ba6924d973"></a>

### [`00bc40b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md) → [`00bc79ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc79ec.md) _ZN8firebase13remote_config8internal22custom_signals_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc40f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7a2c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc40cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc40c4",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc40cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7a30"
      ]
    ],
    [
      "unmatched:00bc40d4",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc7a00",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7a08",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7a30"
      ]
    ],
    [
      "00bc7a10",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc40cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40cc) · [`00bc40e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40e8) · [`00bc40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40f0)
- 新版 [`00bc7a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc79ec.md#insn-00bc7a24)

~~~diff
- 00bc40cc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc40cc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc40cc bytes 410100b5
- 00bc40e8 ["INT_ADD", "register:40f0:8", ["const:bc40e8:8", "const:4:8"]]
- 00bc40e8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7a24 ["INT_ADD", "register:40f0:8", ["const:bc7a24:8", "const:4:8"]]
+ 00bc7a24 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc40e8 bytes 56600294
+ 00bc7a24 bytes 4f600294
- 00bc40f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bc40f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc40f0 bytes 809e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17c63053e19054c33e0411e413f84ea7"></a>

### [`00bc4120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md) → [`00bc7a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a5c.md) _ZN8firebase13remote_config8internal22custom_signals_builder11GetMethodIdENS2_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7a78",
      "incomplete_value": false,
      "site": "00bc7a7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc413c",
      "incomplete_value": false,
      "site": "00bc4140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc7a88",
      "incomplete_value": true,
      "site": "00bc7a94",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc414c",
      "incomplete_value": true,
      "site": "00bc4158",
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
              "INT_LEFT"
            ]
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
      "00bc7a78",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc7a88",
      "DATA",
      [
        "storage",
        "01127948",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7a78",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bc7a88",
      "DATA",
      [
        "storage",
        "011567b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc4140) · [`00bc4138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc4138) · [`00bc413c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc413c)
- 新版 [`00bc7a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a5c.md#insn-00bc7a7c) · [`00bc7a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a5c.md#insn-00bc7a74) · [`00bc7a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a5c.md#insn-00bc7a78)

~~~diff
- 00bc4140 ["INT_ADD", "register:40f0:8", ["const:bc4140:8", "const:4:8"]]
- 00bc4140 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc7a7c ["INT_ADD", "register:40f0:8", ["const:bc7a7c:8", "const:4:8"]]
+ 00bc7a7c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc4140 bytes 7c600294
+ 00bc7a7c bytes 75600294
- 00bc4138 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bc7a74 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bc4138 bytes 20b7ff90
+ 00bc7a74 bytes 00b7ffd0
- 00bc413c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bc413c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc413c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc413c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc7a78 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bc7a78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7a78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc7a78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc413c bytes 00600f91
+ 00bc7a78 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da393cd1c202bad0316b646f12fa3f11"></a>

### [`00bc415c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md) → [`00bc7a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a98.md) _ZN8firebase13remote_config8internal22custom_signals_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc419c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7ad8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4178"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc4170",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4178",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7adc"
      ]
    ],
    [
      "unmatched:00bc4180",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc7aac",
      "READ",
      [
        "storage",
        "011567a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7ab4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7adc"
      ]
    ],
    [
      "00bc7abc",
      "PARAM",
      [
        "storage",
        "002af088",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc4178) · [`00bc4194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc4194) · [`00bc419c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc419c)
- 新版 [`00bc7ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7a98.md#insn-00bc7ad0)

~~~diff
- 00bc4178 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4178 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc4178 bytes 410100b5
- 00bc4194 ["INT_ADD", "register:40f0:8", ["const:bc4194:8", "const:4:8"]]
- 00bc4194 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7ad0 ["INT_ADD", "register:40f0:8", ["const:bc7ad0:8", "const:4:8"]]
+ 00bc7ad0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4194 bytes 2b600294
+ 00bc7ad0 bytes 24600294
- 00bc419c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bc419c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc419c bytes 809e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61d247a7f2232ee29961e1f93e01fded"></a>

### [`00bc4288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md) → [`00bc7bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7bc4.md) _ZN8firebase13remote_config8internal19throttled_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7bf4",
      "incomplete_value": true,
      "site": "00bc7bf4",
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
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc42b8",
      "incomplete_value": true,
      "site": "00bc42b8",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7bd8",
      "incomplete_value": true,
      "site": "00bc7bd8",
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
      "definition_site": "00bc429c",
      "incomplete_value": true,
      "site": "00bc429c",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7be4",
      "incomplete_value": false,
      "site": "00bc7bec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:943:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc42a8",
      "incomplete_value": false,
      "site": "00bc42b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c0f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7bd4",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7be4",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc7bf4",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7bd4",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7be4",
      "PARAM",
      [
        "storage",
        "002ba943",
        null,
        "string"
      ]
    ],
    [
      "00bc7bf4",
      "WRITE",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc42b0) · [`00bc42b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc42b8) · [`00bc4294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc4294)
- 新版 [`00bc7bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7bc4.md#insn-00bc7bec) · [`00bc7bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7bc4.md#insn-00bc7bf4) · [`00bc7bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7bc4.md#insn-00bc7bd0)

~~~diff
- 00bc42b0 ["INT_ADD", "register:40f0:8", ["const:bc42b0:8", "const:4:8"]]
- 00bc42b0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7bec ["INT_ADD", "register:40f0:8", ["const:bc7bec:8", "const:4:8"]]
+ 00bc7bec ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc42b0 bytes e45f0294
+ 00bc7bec bytes dd5f0294
- 00bc42b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
- 00bc42b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7bf4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
+ 00bc7bf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc42b8 bytes 60be04f9
+ 00bc7bf4 bytes 60f603f9
- 00bc4294 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7bd0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4294 bytes 132b00f0
+ 00bc7bd0 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8412d67a518491a00c9f6a0cd218a50"></a>

### [`00bc42cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md) → [`00bc7c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c08.md) _ZN8firebase13remote_config8internal19throttled_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc42fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7c38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7c1c",
      "incomplete_value": true,
      "site": "00bc7c1c",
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
      "definition_site": "00bc42e0",
      "incomplete_value": true,
      "site": "00bc42e0",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7c18",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc42e8",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc42fc",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7c18",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7c24",
      "PARAM",
      [
        "storage",
        "002ba943",
        null,
        "string"
      ]
    ],
    [
      "00bc7c38",
      "WRITE",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc42e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42e0) · [`00bc42f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42f4) · [`00bc42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42fc)
- 新版 [`00bc7c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c08.md#insn-00bc7c1c) · [`00bc7c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c08.md#insn-00bc7c30)

~~~diff
- 00bc42e0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc42e0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc7c1c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc7c1c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc42e0 bytes 080100b5
+ 00bc7c1c bytes 080100b5
- 00bc42f4 ["INT_ADD", "register:40f0:8", ["const:bc42f4:8", "const:4:8"]]
- 00bc42f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7c30 ["INT_ADD", "register:40f0:8", ["const:bc7c30:8", "const:4:8"]]
+ 00bc7c30 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc42f4 bytes d35f0294
+ 00bc7c30 bytes cc5f0294
- 00bc42fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
- 00bc42fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc42fc bytes 60be04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dcd10aa0cb91acd1cd3778bb53e84a7"></a>

### [`00bc431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md) → [`00bc7c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c58.md) _ZN8firebase13remote_config8internal19throttled_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7cb0",
      "incomplete_value": true,
      "site": "00bc7cb0",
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
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4374",
      "incomplete_value": true,
      "site": "00bc4374",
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
            "const:980:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7c8c",
      "incomplete_value": true,
      "site": "00bc7c98",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:7e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4350",
      "incomplete_value": true,
      "site": "00bc435c",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:978:8"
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
      "00bc7c6c",
      "READ",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7c8c",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7cb0",
      "WRITE",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7c6c",
      "READ",
      [
        "storage",
        "011567f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7c8c",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7cb0",
      "WRITE",
      [
        "storage",
        "011567f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc435c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc435c) · [`00bc4374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc4374) · [`00bc432c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc432c)
- 新版 [`00bc7c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c58.md#insn-00bc7c98) · [`00bc7cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c58.md#insn-00bc7cb0) · [`00bc7c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7c58.md#insn-00bc7c68)

~~~diff
- 00bc435c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc435c ["INT_ADD", "register:40f0:8", ["const:bc435c:8", "const:4:8"]]
- 00bc435c ["CALLIND", null, ["register:0:8"]]
+ 00bc7c98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc7c98 ["INT_ADD", "register:40f0:8", ["const:bc7c98:8", "const:4:8"]]
+ 00bc7c98 ["CALLIND", null, ["register:0:8"]]
- 00bc435c bytes 00013fd6
+ 00bc7c98 bytes 00013fd6
- 00bc4374 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc4374 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:980:8"]]
- 00bc4374 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc7cb0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc7cb0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7f0:8"]]
+ 00bc7cb0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc4374 bytes a0022639
+ 00bc7cb0 bytes a0c21f39
- 00bc432c ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bc7c68 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bc432c bytes 152b00f0
+ 00bc7c68 bytes 752c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c8cb847a5a9755a633b338a609e65f9"></a>

### [`00bc4388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md) → [`00bc7cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7cc4.md) _ZN8firebase13remote_config8internal19throttled_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 16.67% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc43c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc43e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7d00"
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
      "00bc7cd8",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7cdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc43e8"
      ]
    ],
    [
      "00bc7ce4",
      "READ",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7cd8",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7cdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7d24"
      ]
    ],
    [
      "00bc7ce4",
      "READ",
      [
        "storage",
        "011567f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc43c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43c4) · [`00bc43cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43cc) · [`00bc43e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43e0)

~~~diff
- 00bc43c4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc43c4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc43c4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:980:8"]]
- 00bc43c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc43c4 bytes bf022639
- 00bc43cc ["INT_ADD", "register:40f0:8", ["const:bc43cc:8", "const:4:8"]]
- 00bc43cc ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bc43cc bytes b15f0294
- 00bc43e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc43e0 ["INT_ADD", "register:40f0:8", ["const:bc43e0:8", "const:4:8"]]
- 00bc43e0 ["CALLIND", null, ["register:0:8"]]
- 00bc43e0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ea6cf4aacdff866e3756861c604bb30"></a>

### [`00bc43f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md) → [`00bc7d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7d34.md) _ZN8firebase13remote_config8internal19throttled_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4438"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7d74"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4414"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc440c",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4414",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7d78"
      ]
    ],
    [
      "unmatched:00bc441c",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc7d48",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7d50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc7d78"
      ]
    ],
    [
      "00bc7d58",
      "PARAM",
      [
        "storage",
        "002ba943",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc4414) · [`00bc4430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc4430) · [`00bc4438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc4438)
- 新版 [`00bc7d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7d34.md#insn-00bc7d6c)

~~~diff
- 00bc4414 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4414 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc4414 bytes 410100b5
- 00bc4430 ["INT_ADD", "register:40f0:8", ["const:bc4430:8", "const:4:8"]]
- 00bc4430 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7d6c ["INT_ADD", "register:40f0:8", ["const:bc7d6c:8", "const:4:8"]]
+ 00bc7d6c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4430 bytes 845f0294
+ 00bc7d6c bytes 7d5f0294
- 00bc4438 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
- 00bc4438 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4438 bytes 80be04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f1e8e5cacaf984506fe9b8ad317d021"></a>

### [`00bc44a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md) → [`00bc7de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7de0.md) _ZN8firebase13remote_config8internal19throttled_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7e20",
      "incomplete_value": true,
      "site": "00bc7e20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc44e4",
      "incomplete_value": true,
      "site": "00bc44e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:978:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7dfc",
      "incomplete_value": true,
      "site": "00bc7dfc",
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
      "definition_site": "00bc44c0",
      "incomplete_value": true,
      "site": "00bc44c0",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7e04",
      "incomplete_value": false,
      "site": "00bc7e18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:943:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc44c8",
      "incomplete_value": false,
      "site": "00bc44dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c0f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7df4",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7e04",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc7e20",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7df4",
      "READ",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7e04",
      "PARAM",
      [
        "storage",
        "002ba943",
        null,
        "string"
      ]
    ],
    [
      "00bc7e20",
      "WRITE",
      [
        "storage",
        "011567e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc44dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44dc) · [`00bc44e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44e4) · [`00bc44b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44b0)
- 新版 [`00bc7e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7de0.md#insn-00bc7e18) · [`00bc7e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7de0.md#insn-00bc7e20) · [`00bc7dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7de0.md#insn-00bc7dec)

~~~diff
- 00bc44dc ["INT_ADD", "register:40f0:8", ["const:bc44dc:8", "const:4:8"]]
- 00bc44dc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7e18 ["INT_ADD", "register:40f0:8", ["const:bc7e18:8", "const:4:8"]]
+ 00bc7e18 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc44dc bytes 595f0294
+ 00bc7e18 bytes 525f0294
- 00bc44e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
- 00bc44e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7e20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
+ 00bc7e20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc44e4 bytes 80be04f9
+ 00bc7e20 bytes 80f603f9
- 00bc44b0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc7dec ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc44b0 bytes 142b00f0
+ 00bc7dec bytes 742c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78f4a63b986a33ce136ab41e29b951ad"></a>

### [`00bc4550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md) → [`00bc7e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7e8c.md) _ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7eb8",
      "incomplete_value": true,
      "site": "00bc7eb8",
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
            "const:808:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc457c",
      "incomplete_value": true,
      "site": "00bc457c",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7ea0",
      "incomplete_value": true,
      "site": "00bc7ea0",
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
      "definition_site": "00bc4564",
      "incomplete_value": true,
      "site": "00bc4564",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7eac",
      "incomplete_value": false,
      "site": "00bc7eb0",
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
            "const:c2e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4570",
      "incomplete_value": false,
      "site": "00bc4574",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7e9c",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7eac",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc7eb8",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7e9c",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7eac",
      "PARAM",
      [
        "storage",
        "002b7c2e",
        null,
        "string"
      ]
    ],
    [
      "00bc7eb8",
      "WRITE",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc4574) · [`00bc457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc457c) · [`00bc455c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc455c)
- 新版 [`00bc7eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7e8c.md#insn-00bc7eb0) · [`00bc7eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7e8c.md#insn-00bc7eb8) · [`00bc7e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7e8c.md#insn-00bc7e98)

~~~diff
- 00bc4574 ["INT_ADD", "register:40f0:8", ["const:bc4574:8", "const:4:8"]]
- 00bc4574 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7eb0 ["INT_ADD", "register:40f0:8", ["const:bc7eb0:8", "const:4:8"]]
+ 00bc7eb0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4574 bytes 335f0294
+ 00bc7eb0 bytes 2c5f0294
- 00bc457c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
- 00bc457c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7eb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:808:8"]]
+ 00bc7eb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc457c bytes 60ce04f9
+ 00bc7eb8 bytes 600604f9
- 00bc455c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7e98 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc455c bytes 132b00f0
+ 00bc7e98 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdf184109b251dec7f19abe2398e62fa"></a>

### [`00bc4590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md) → [`00bc7ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7ecc.md) _ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12E

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7ef8",
      "incomplete_value": true,
      "site": "00bc7ef8",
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
            "const:808:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc45bc",
      "incomplete_value": true,
      "site": "00bc45bc",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7ee0",
      "incomplete_value": true,
      "site": "00bc7ee0",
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
      "definition_site": "00bc45a4",
      "incomplete_value": true,
      "site": "00bc45a4",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7ee8",
      "incomplete_value": false,
      "site": "00bc7ef0",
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
            "const:c2e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc45ac",
      "incomplete_value": false,
      "site": "00bc45b4",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7edc",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7ee8",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc7ef8",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7edc",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7ee8",
      "PARAM",
      [
        "storage",
        "002b7c2e",
        null,
        "string"
      ]
    ],
    [
      "00bc7ef8",
      "WRITE",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc45b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc45b4) · [`00bc45bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc45bc) · [`00bc459c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc459c)
- 新版 [`00bc7ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7ecc.md#insn-00bc7ef0) · [`00bc7ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7ecc.md#insn-00bc7ef8) · [`00bc7ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7ecc.md#insn-00bc7ed8)

~~~diff
- 00bc45b4 ["INT_ADD", "register:40f0:8", ["const:bc45b4:8", "const:4:8"]]
- 00bc45b4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7ef0 ["INT_ADD", "register:40f0:8", ["const:bc7ef0:8", "const:4:8"]]
+ 00bc7ef0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc45b4 bytes 235f0294
+ 00bc7ef0 bytes 1c5f0294
- 00bc45bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
- 00bc45bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc7ef8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:808:8"]]
+ 00bc7ef8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc45bc bytes 60ce04f9
+ 00bc7ef8 bytes 600604f9
- 00bc459c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc7ed8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc459c bytes 132b00f0
+ 00bc7ed8 bytes 732c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fc0be893c6d70d82deb450cfd8a5ded"></a>

### [`00bc45d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md) → [`00bc7f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7f0c.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 52.94% / 新版 52.94%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc45d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc45d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc45d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc45d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc45d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc7f1c",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7f0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc7f10",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc7f1c",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc45d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc45d0) · [`00bc45d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc45d4) · [`00bc45e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc45e4)
- 新版 [`00bc7f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7f0c.md#insn-00bc7f20)

~~~diff
- 00bc45d0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00bc45d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc45d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc45d0 bytes f30f1ef8
- 00bc45d4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc45d4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc45d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc45d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc45d4 bytes fd7b01a9
- 00bc45e4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc45e4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc7f20 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc7f20 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc45e4 bytes 080100b5
+ 00bc7f20 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35c71b2b2a321bf3f232dfdccce6e385"></a>

### [`00bc4614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md) → [`00bc7f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7f50.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4644"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc7f80"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc7f64",
      "incomplete_value": true,
      "site": "00bc7f64",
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
      "definition_site": "00bc4628",
      "incomplete_value": true,
      "site": "00bc4628",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7f60",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4630",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc4644",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7f60",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7f6c",
      "PARAM",
      [
        "storage",
        "002b7c2e",
        null,
        "string"
      ]
    ],
    [
      "00bc7f80",
      "WRITE",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc4628) · [`00bc463c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc463c) · [`00bc4644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc4644)
- 新版 [`00bc7f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7f50.md#insn-00bc7f64) · [`00bc7f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7f50.md#insn-00bc7f78)

~~~diff
- 00bc4628 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc4628 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00bc7f64 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc7f64 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc4628 bytes 080100b5
+ 00bc7f64 bytes 080100b5
- 00bc463c ["INT_ADD", "register:40f0:8", ["const:bc463c:8", "const:4:8"]]
- 00bc463c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc7f78 ["INT_ADD", "register:40f0:8", ["const:bc7f78:8", "const:4:8"]]
+ 00bc7f78 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc463c bytes 015f0294
+ 00bc7f78 bytes fa5e0294
- 00bc4644 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
- 00bc4644 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4644 bytes 60ce04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42ff676804be2872305f78566cd6efe0"></a>

### [`00bc4664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md) → [`00bc7fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7fa0.md) _ZN8firebase13remote_config8internal26jni_config_update_listener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 40.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc7ff8",
      "incomplete_value": true,
      "site": "00bc7ff8",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc46bc",
      "incomplete_value": true,
      "site": "00bc46bc",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7fd4",
      "incomplete_value": true,
      "site": "00bc7fe0",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:808:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4698",
      "incomplete_value": true,
      "site": "00bc46a4",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:998:8"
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
      "unmatched:00bc4678",
      "READ",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7fd4",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7ff8",
      "WRITE",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc7fb4",
      "READ",
      [
        "storage",
        "01156810",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc7fd4",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7ff8",
      "WRITE",
      [
        "storage",
        "01156810",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc46a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc46a4) · [`00bc46bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc46bc) · [`00bc4674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc4674)
- 新版 [`00bc7fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7fa0.md#insn-00bc7fe0) · [`00bc7ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7fa0.md#insn-00bc7ff8) · [`00bc7fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc7/00bc7fa0.md#insn-00bc7fb0)

~~~diff
- 00bc46a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc46a4 ["INT_ADD", "register:40f0:8", ["const:bc46a4:8", "const:4:8"]]
- 00bc46a4 ["CALLIND", null, ["register:0:8"]]
+ 00bc7fe0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc7fe0 ["INT_ADD", "register:40f0:8", ["const:bc7fe0:8", "const:4:8"]]
+ 00bc7fe0 ["CALLIND", null, ["register:0:8"]]
- 00bc46a4 bytes 00013fd6
+ 00bc7fe0 bytes 00013fd6
- 00bc46bc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc46bc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9a0:8"]]
- 00bc46bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc7ff8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc7ff8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:810:8"]]
+ 00bc7ff8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc46bc bytes a0822639
+ 00bc7ff8 bytes a0422039
- 00bc4674 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bc7fb0 ["COPY", "register:40a8:8", ["const:1156000:8"]]
- 00bc4674 bytes 152b00f0
+ 00bc7fb0 bytes 752c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d34de4c40015cc783db08b18ef4488ad"></a>

### [`00bc46d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md) → [`00bc800c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc800c.md) _ZN8firebase13remote_config8internal26jni_config_update_listener12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 7件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc46d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc46d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc46d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc46d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc46d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc46d8",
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
      "00bc800c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bc8010",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc8014",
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

- 旧版 [`00bc46d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc46d0) · [`00bc46d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc46d4) · [`00bc46d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc46d8)

~~~diff
- 00bc46d0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00bc46d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bc46d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc46d0 bytes f50f1df8
- 00bc46d4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bc46d4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bc46d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc46d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc46d4 bytes f44f01a9
- 00bc46d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc46d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc46d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bc46d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc46d8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44d441d370ae39afba9cb3a06639e917"></a>

### [`00bc4740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md) → [`00bc807c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc807c.md) _ZN8firebase13remote_config8internal26jni_config_update_listener14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4780"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc80bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc475c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc4754",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc475c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc80c0"
      ]
    ],
    [
      "unmatched:00bc4764",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc8090",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8098",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc80c0"
      ]
    ],
    [
      "00bc80a0",
      "PARAM",
      [
        "storage",
        "002b7c2e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc475c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc475c) · [`00bc4778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc4778) · [`00bc4780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc4780)
- 新版 [`00bc80b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc807c.md#insn-00bc80b4)

~~~diff
- 00bc475c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc475c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00bc475c bytes 410100b5
- 00bc4778 ["INT_ADD", "register:40f0:8", ["const:bc4778:8", "const:4:8"]]
- 00bc4778 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc80b4 ["INT_ADD", "register:40f0:8", ["const:bc80b4:8", "const:4:8"]]
+ 00bc80b4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4778 bytes b25e0294
+ 00bc80b4 bytes ab5e0294
- 00bc4780 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
- 00bc4780 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4780 bytes 80ce04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9aab9c63e48f871a24f6e03deedb078d"></a>

### [`00bc47ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md) → [`00bc8128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8128.md) _ZN8firebase13remote_config8internal26jni_config_update_listener13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc47ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc47ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc47f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc47ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc47f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc4800",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8128",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bc812c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bc813c",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc47ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc47ec) · [`00bc47f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc47f0) · [`00bc4808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc4808)

~~~diff
- 00bc47ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bc47ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bc47ec ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bc47ec ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bc47ec bytes f44fbea9
- 00bc47f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bc47f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bc47f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bc47f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc47f0 bytes fd7b01a9
- 00bc4808 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4808 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc4808 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2264d329bbe4481882a4c7e016d2276f"></a>

### [`00bc485c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md) → [`00bc8198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8198.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10GetFieldIdENS2_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc81b4",
      "incomplete_value": false,
      "site": "00bc81b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4878",
      "incomplete_value": false,
      "site": "00bc487c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc81c4",
      "incomplete_value": true,
      "site": "00bc81d0",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4888",
      "incomplete_value": true,
      "site": "00bc4894",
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
              "INT_LEFT"
            ]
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
      "00bc81b4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc81c4",
      "DATA",
      [
        "storage",
        "011279b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc81b4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc81c4",
      "DATA",
      [
        "storage",
        "01156820",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc487c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc487c) · [`00bc4874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc4874) · [`00bc4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc4878)
- 新版 [`00bc81b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8198.md#insn-00bc81b8) · [`00bc81b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8198.md#insn-00bc81b0) · [`00bc81b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8198.md#insn-00bc81b4)

~~~diff
- 00bc487c ["INT_ADD", "register:40f0:8", ["const:bc487c:8", "const:4:8"]]
- 00bc487c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc81b8 ["INT_ADD", "register:40f0:8", ["const:bc81b8:8", "const:4:8"]]
+ 00bc81b8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc487c bytes ad5e0294
+ 00bc81b8 bytes a65e0294
- 00bc4874 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc81b0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc4874 bytes 20b7ffb0
+ 00bc81b0 bytes 00b7ffd0
- 00bc4878 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc4878 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4878 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4878 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc81b4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc81b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc81b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc81b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4878 bytes 003c1691
+ 00bc81b4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a763cb72847905b438cdef3932d9caf"></a>

### [`00bc4898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md) → [`00bc81d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc81d4.md) _ZN8firebase13remote_config8internal13config_update19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc8200",
      "incomplete_value": true,
      "site": "00bc8200",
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
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc48c4",
      "incomplete_value": true,
      "site": "00bc48c4",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc81e8",
      "incomplete_value": true,
      "site": "00bc81e8",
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
      "definition_site": "00bc48ac",
      "incomplete_value": true,
      "site": "00bc48ac",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc81f4",
      "incomplete_value": false,
      "site": "00bc81f8",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc48b8",
      "incomplete_value": false,
      "site": "00bc48bc",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc81e4",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc81f4",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc8200",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc81e4",
      "READ",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc81f4",
      "PARAM",
      [
        "storage",
        "002bcdd6",
        null,
        "string"
      ]
    ],
    [
      "00bc8200",
      "WRITE",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc48bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48bc) · [`00bc48c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48c4) · [`00bc48a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48a4)
- 新版 [`00bc81f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc81d4.md#insn-00bc81f8) · [`00bc8200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc81d4.md#insn-00bc8200) · [`00bc81e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc81d4.md#insn-00bc81e0)

~~~diff
- 00bc48bc ["INT_ADD", "register:40f0:8", ["const:bc48bc:8", "const:4:8"]]
- 00bc48bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc81f8 ["INT_ADD", "register:40f0:8", ["const:bc81f8:8", "const:4:8"]]
+ 00bc81f8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc48bc bytes 615e0294
+ 00bc81f8 bytes 5a5e0294
- 00bc48c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00bc48c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc8200 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:828:8"]]
+ 00bc8200 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc48c4 bytes 60de04f9
+ 00bc8200 bytes 601604f9
- 00bc48a4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc81e0 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc48a4 bytes 132b00f0
+ 00bc81e0 bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cee70562ece9495dab3131fa923ebe7"></a>

### [`00bc4918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md) → [`00bc8254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8254.md) _ZN8firebase13remote_config8internal13config_update10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc8284",
      "incomplete_value": true,
      "site": "00bc8284",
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
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4948",
      "incomplete_value": true,
      "site": "00bc4948",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc8268",
      "incomplete_value": true,
      "site": "00bc8268",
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
      "definition_site": "00bc492c",
      "incomplete_value": true,
      "site": "00bc492c",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8274",
      "incomplete_value": false,
      "site": "00bc827c",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4938",
      "incomplete_value": false,
      "site": "00bc4940",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc8264",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8274",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc8284",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8264",
      "READ",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8274",
      "PARAM",
      [
        "storage",
        "002bcdd6",
        null,
        "string"
      ]
    ],
    [
      "00bc8284",
      "WRITE",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4940) · [`00bc4948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4948) · [`00bc4924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4924)
- 新版 [`00bc827c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8254.md#insn-00bc827c) · [`00bc8284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8254.md#insn-00bc8284) · [`00bc8260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8254.md#insn-00bc8260)

~~~diff
- 00bc4940 ["INT_ADD", "register:40f0:8", ["const:bc4940:8", "const:4:8"]]
- 00bc4940 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc827c ["INT_ADD", "register:40f0:8", ["const:bc827c:8", "const:4:8"]]
+ 00bc827c ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4940 bytes 405e0294
+ 00bc827c bytes 395e0294
- 00bc4948 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00bc4948 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc8284 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:828:8"]]
+ 00bc8284 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4948 bytes 60de04f9
+ 00bc8284 bytes 601604f9
- 00bc4924 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc8260 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4924 bytes 132b00f0
+ 00bc8260 bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e00da4197d856bdffb372627b27aa16a"></a>

### [`00bc495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md) → [`00bc8298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8298.md) _ZN8firebase13remote_config8internal13config_update10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc498c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc82c8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc82ac",
      "incomplete_value": true,
      "site": "00bc82ac",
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
      "definition_site": "00bc4970",
      "incomplete_value": true,
      "site": "00bc4970",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc82a8",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4978",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bc498c",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc82a8",
      "READ",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc82b4",
      "PARAM",
      [
        "storage",
        "002bcdd6",
        null,
        "string"
      ]
    ],
    [
      "00bc82c8",
      "WRITE",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc4970) · [`00bc4984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc4984) · [`00bc498c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc498c)
- 新版 [`00bc82ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8298.md#insn-00bc82ac) · [`00bc82c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8298.md#insn-00bc82c0)

~~~diff
- 00bc4970 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00bc4970 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bc82ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00bc82ac ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc4970 bytes 080100b5
+ 00bc82ac bytes 080100b5
- 00bc4984 ["INT_ADD", "register:40f0:8", ["const:bc4984:8", "const:4:8"]]
- 00bc4984 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc82c0 ["INT_ADD", "register:40f0:8", ["const:bc82c0:8", "const:4:8"]]
+ 00bc82c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4984 bytes 2f5e0294
+ 00bc82c0 bytes 285e0294
- 00bc498c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
- 00bc498c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc498c bytes 60de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4740bb7888edac8065bbbe47054ae37"></a>

### [`00bc4a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md) → [`00bc83c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc83c4.md) _ZN8firebase13remote_config8internal13config_update14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4ac8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc8404"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4aa4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc4a9c",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4aa4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc8408"
      ]
    ],
    [
      "unmatched:00bc4aac",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc83d8",
      "READ",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc83e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc8408"
      ]
    ],
    [
      "00bc83e8",
      "PARAM",
      [
        "storage",
        "002bcdd6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4aa4) · [`00bc4ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4ac0) · [`00bc4ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4ac8)
- 新版 [`00bc83fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc83c4.md#insn-00bc83fc)

~~~diff
- 00bc4aa4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4aa4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc4aa4 bytes 410100b5
- 00bc4ac0 ["INT_ADD", "register:40f0:8", ["const:bc4ac0:8", "const:4:8"]]
- 00bc4ac0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc83fc ["INT_ADD", "register:40f0:8", ["const:bc83fc:8", "const:4:8"]]
+ 00bc83fc ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4ac0 bytes e05d0294
+ 00bc83fc bytes d95d0294
- 00bc4ac8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
- 00bc4ac8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4ac8 bytes 80de04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-492a7e60d7037b8cba7793010210719e"></a>

### [`00bc4b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md) → [`00bc8470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8470.md) _ZN8firebase13remote_config8internal13config_update13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc84b0",
      "incomplete_value": true,
      "site": "00bc84b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:828:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4b74",
      "incomplete_value": true,
      "site": "00bc4b74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9b8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc848c",
      "incomplete_value": true,
      "site": "00bc848c",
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
      "definition_site": "00bc4b50",
      "incomplete_value": true,
      "site": "00bc4b50",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8494",
      "incomplete_value": false,
      "site": "00bc84a8",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4b58",
      "incomplete_value": false,
      "site": "00bc4b6c",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc8484",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8494",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc84b0",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8484",
      "READ",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8494",
      "PARAM",
      [
        "storage",
        "002bcdd6",
        null,
        "string"
      ]
    ],
    [
      "00bc84b0",
      "WRITE",
      [
        "storage",
        "01156828",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b6c) · [`00bc4b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b74) · [`00bc4b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b40)
- 新版 [`00bc84a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8470.md#insn-00bc84a8) · [`00bc84b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8470.md#insn-00bc84b0) · [`00bc847c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8470.md#insn-00bc847c)

~~~diff
- 00bc4b6c ["INT_ADD", "register:40f0:8", ["const:bc4b6c:8", "const:4:8"]]
- 00bc4b6c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc84a8 ["INT_ADD", "register:40f0:8", ["const:bc84a8:8", "const:4:8"]]
+ 00bc84a8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4b6c bytes b55d0294
+ 00bc84a8 bytes ae5d0294
- 00bc4b74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
- 00bc4b74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc84b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:828:8"]]
+ 00bc84b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4b74 bytes 80de04f9
+ 00bc84b0 bytes 801604f9
- 00bc4b40 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc847c ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc4b40 bytes 142b00f0
+ 00bc847c bytes 742c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0bf56ee32ffc467e326977a6c49d81e"></a>

### [`00bc4be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md) → [`00bc851c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc851c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8in

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc8548",
      "incomplete_value": true,
      "site": "00bc8548",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c0c",
      "incomplete_value": true,
      "site": "00bc4c0c",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc8530",
      "incomplete_value": true,
      "site": "00bc8530",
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
      "definition_site": "00bc4bf4",
      "incomplete_value": true,
      "site": "00bc4bf4",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc853c",
      "incomplete_value": false,
      "site": "00bc8540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:4ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c00",
      "incomplete_value": false,
      "site": "00bc4c04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc852c",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc853c",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc8548",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc852c",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc853c",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ],
    [
      "00bc8548",
      "WRITE",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4c04) · [`00bc4c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4c0c) · [`00bc4bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4bec)
- 新版 [`00bc8540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc851c.md#insn-00bc8540) · [`00bc8548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc851c.md#insn-00bc8548) · [`00bc8528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc851c.md#insn-00bc8528)

~~~diff
- 00bc4c04 ["INT_ADD", "register:40f0:8", ["const:bc4c04:8", "const:4:8"]]
- 00bc4c04 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc8540 ["INT_ADD", "register:40f0:8", ["const:bc8540:8", "const:4:8"]]
+ 00bc8540 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4c04 bytes 8f5d0294
+ 00bc8540 bytes 885d0294
- 00bc4c0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
- 00bc4c0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc8548 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:848:8"]]
+ 00bc8548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4c0c bytes 60ee04f9
+ 00bc8548 bytes 602604f9
- 00bc4bec ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc8528 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4bec bytes 132b00f0
+ 00bc8528 bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2399d5b0b5d2d21851e9773d3f3547e9"></a>

### [`00bc4c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md) → [`00bc855c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc855c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8in

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc8588",
      "incomplete_value": true,
      "site": "00bc8588",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c4c",
      "incomplete_value": true,
      "site": "00bc4c4c",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc8570",
      "incomplete_value": true,
      "site": "00bc8570",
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
      "definition_site": "00bc4c34",
      "incomplete_value": true,
      "site": "00bc4c34",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8578",
      "incomplete_value": false,
      "site": "00bc8580",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:4ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c3c",
      "incomplete_value": false,
      "site": "00bc4c44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc856c",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8578",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc8588",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc856c",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8578",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ],
    [
      "00bc8588",
      "WRITE",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c44) · [`00bc4c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c4c) · [`00bc4c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c2c)
- 新版 [`00bc8580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc855c.md#insn-00bc8580) · [`00bc8588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc855c.md#insn-00bc8588) · [`00bc8568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc855c.md#insn-00bc8568)

~~~diff
- 00bc4c44 ["INT_ADD", "register:40f0:8", ["const:bc4c44:8", "const:4:8"]]
- 00bc4c44 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc8580 ["INT_ADD", "register:40f0:8", ["const:bc8580:8", "const:4:8"]]
+ 00bc8580 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4c44 bytes 7f5d0294
+ 00bc8580 bytes 785d0294
- 00bc4c4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
- 00bc4c4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc8588 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:848:8"]]
+ 00bc8588 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4c4c bytes 60ee04f9
+ 00bc8588 bytes 602604f9
- 00bc4c2c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc8568 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4c2c bytes 132b00f0
+ 00bc8568 bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67d7a14c6666a8aded0af9c1d3d078f5"></a>

### [`00bc4c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md) → [`00bc859c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc859c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc85cc",
      "incomplete_value": true,
      "site": "00bc85cc",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c90",
      "incomplete_value": true,
      "site": "00bc4c90",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc85b0",
      "incomplete_value": true,
      "site": "00bc85b0",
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
      "definition_site": "00bc4c74",
      "incomplete_value": true,
      "site": "00bc4c74",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc85bc",
      "incomplete_value": false,
      "site": "00bc85c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:4ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c80",
      "incomplete_value": false,
      "site": "00bc4c88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc85ac",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc85bc",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc85cc",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc85ac",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc85bc",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ],
    [
      "00bc85cc",
      "WRITE",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c88) · [`00bc4c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c90) · [`00bc4c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c6c)
- 新版 [`00bc85c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc859c.md#insn-00bc85c4) · [`00bc85cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc859c.md#insn-00bc85cc) · [`00bc85a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc859c.md#insn-00bc85a8)

~~~diff
- 00bc4c88 ["INT_ADD", "register:40f0:8", ["const:bc4c88:8", "const:4:8"]]
- 00bc4c88 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc85c4 ["INT_ADD", "register:40f0:8", ["const:bc85c4:8", "const:4:8"]]
+ 00bc85c4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4c88 bytes 6e5d0294
+ 00bc85c4 bytes 675d0294
- 00bc4c90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
- 00bc4c90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc85cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:848:8"]]
+ 00bc85cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4c90 bytes 60ee04f9
+ 00bc85cc bytes 602604f9
- 00bc4c6c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc85a8 ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4c6c bytes 132b00f0
+ 00bc85a8 bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f9fb4c12441e674a301fb45ac1bc059"></a>

### [`00bc4ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md) → [`00bc85e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc85e0.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc8610",
      "incomplete_value": true,
      "site": "00bc8610",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4cd4",
      "incomplete_value": true,
      "site": "00bc4cd4",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc85f4",
      "incomplete_value": true,
      "site": "00bc85f4",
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
      "definition_site": "00bc4cb8",
      "incomplete_value": true,
      "site": "00bc4cb8",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc85fc",
      "incomplete_value": false,
      "site": "00bc8608",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:4ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4cc0",
      "incomplete_value": false,
      "site": "00bc4ccc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc85f0",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc85fc",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc8610",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc85f0",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc85fc",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ],
    [
      "00bc8610",
      "WRITE",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4ccc) · [`00bc4cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4cd4) · [`00bc4cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4cb0)
- 新版 [`00bc8608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc85e0.md#insn-00bc8608) · [`00bc8610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc85e0.md#insn-00bc8610) · [`00bc85ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc85e0.md#insn-00bc85ec)

~~~diff
- 00bc4ccc ["INT_ADD", "register:40f0:8", ["const:bc4ccc:8", "const:4:8"]]
- 00bc4ccc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc8608 ["INT_ADD", "register:40f0:8", ["const:bc8608:8", "const:4:8"]]
+ 00bc8608 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4ccc bytes 5d5d0294
+ 00bc8608 bytes 565d0294
- 00bc4cd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
- 00bc4cd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc8610 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:848:8"]]
+ 00bc8610 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4cd4 bytes 60ee04f9
+ 00bc8610 bytes 602604f9
- 00bc4cb0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bc85ec ["COPY", "register:4098:8", ["const:1156000:8"]]
- 00bc4cb0 bytes 132b00f0
+ 00bc85ec bytes 732c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9adb503454512f89f118f1205d28461"></a>

### [`00bc4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md) → [`00bc869c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc869c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 28.57% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4d9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4dbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc86d8"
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
      "00bc86b0",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc86bc",
      "READ",
      [
        "storage",
        "011279e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc86c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bc4da0"
      ]
    ]
  ],
  "added": [
    [
      "00bc86b0",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc86bc",
      "READ",
      [
        "storage",
        "01156850",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc86c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc86dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4d78) · [`00bc4d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4d9c) · [`00bc4da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4da4)
- 新版 [`00bc86b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc869c.md#insn-00bc86b4)

~~~diff
- 00bc4d78 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4d78 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00bc86b4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00bc86b4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00bc4d78 bytes 410200b4
+ 00bc86b4 bytes 410200b4
- 00bc4d9c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc4d9c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc4d9c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9e0:8"]]
- 00bc4d9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc4d9c bytes bf822739
- 00bc4da4 ["INT_ADD", "register:40f0:8", ["const:bc4da4:8", "const:4:8"]]
- 00bc4da4 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bc4da4 bytes 3b5d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a59cb86301b9089615a51a3afc4c9bc1"></a>

### [`00bc4dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md) → [`00bc870c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc870c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc874c",
      "incomplete_value": true,
      "site": "00bc874c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4e10",
      "incomplete_value": true,
      "site": "00bc4e10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9d8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc8728",
      "incomplete_value": true,
      "site": "00bc8728",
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
      "definition_site": "00bc4dec",
      "incomplete_value": true,
      "site": "00bc4dec",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8730",
      "incomplete_value": false,
      "site": "00bc8744",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:4ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4df4",
      "incomplete_value": false,
      "site": "00bc4e08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc8720",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8730",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc874c",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8720",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8730",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ],
    [
      "00bc874c",
      "WRITE",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4e08) · [`00bc4e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4e10) · [`00bc4ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4ddc)
- 新版 [`00bc8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc870c.md#insn-00bc8744) · [`00bc874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc870c.md#insn-00bc874c) · [`00bc8718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc870c.md#insn-00bc8718)

~~~diff
- 00bc4e08 ["INT_ADD", "register:40f0:8", ["const:bc4e08:8", "const:4:8"]]
- 00bc4e08 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc8744 ["INT_ADD", "register:40f0:8", ["const:bc8744:8", "const:4:8"]]
+ 00bc8744 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4e08 bytes 0e5d0294
+ 00bc8744 bytes 075d0294
- 00bc4e10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
- 00bc4e10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc874c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:848:8"]]
+ 00bc874c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4e10 bytes 80ee04f9
+ 00bc874c bytes 802604f9
- 00bc4ddc ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bc8718 ["COPY", "register:40a0:8", ["const:1156000:8"]]
- 00bc4ddc bytes 142b00f0
+ 00bc8718 bytes 742c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f06b625cfa7c0f901080564044c0756"></a>

### [`00bc4e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md) → [`00bc877c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc877c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration11GetMethodIdENS2_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8798",
      "incomplete_value": false,
      "site": "00bc879c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4e5c",
      "incomplete_value": false,
      "site": "00bc4e60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc87a8",
      "incomplete_value": true,
      "site": "00bc87b4",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4e6c",
      "incomplete_value": true,
      "site": "00bc4e78",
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
              "INT_LEFT"
            ]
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
      "00bc8798",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc87a8",
      "DATA",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8798",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00bc87a8",
      "DATA",
      [
        "storage",
        "01156858",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e60) · [`00bc4e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e58) · [`00bc4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e5c)
- 新版 [`00bc879c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc877c.md#insn-00bc879c) · [`00bc8794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc877c.md#insn-00bc8794) · [`00bc8798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc877c.md#insn-00bc8798)

~~~diff
- 00bc4e60 ["INT_ADD", "register:40f0:8", ["const:bc4e60:8", "const:4:8"]]
- 00bc4e60 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc879c ["INT_ADD", "register:40f0:8", ["const:bc879c:8", "const:4:8"]]
+ 00bc879c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc4e60 bytes 345d0294
+ 00bc879c bytes 2d5d0294
- 00bc4e58 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00bc8794 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00bc4e58 bytes 20b7ff90
+ 00bc8794 bytes 00b7ffb0
- 00bc4e5c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00bc4e5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4e5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4e5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc8798 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00bc8798 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc8798 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc8798 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4e5c bytes 00600f91
+ 00bc8798 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86a72293a850911a9e418c5a066c0e63"></a>

### [`00bc4e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md) → [`00bc87b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc87b8.md) _ZN8firebase13remote_config8internal35config_update_listener_registration13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4ebc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bc87f8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc4e98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc4e90",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc4e98",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc87fc"
      ]
    ],
    [
      "unmatched:00bc4ea0",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc87cc",
      "READ",
      [
        "storage",
        "01156848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc87d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bc87fc"
      ]
    ],
    [
      "00bc87dc",
      "PARAM",
      [
        "storage",
        "002aa4ff",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4e98) · [`00bc4eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4eb4) · [`00bc4ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4ebc)
- 新版 [`00bc87f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc87b8.md#insn-00bc87f0)

~~~diff
- 00bc4e98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00bc4e98 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bc4e98 bytes 410100b5
- 00bc4eb4 ["INT_ADD", "register:40f0:8", ["const:bc4eb4:8", "const:4:8"]]
- 00bc4eb4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00bc87f0 ["INT_ADD", "register:40f0:8", ["const:bc87f0:8", "const:4:8"]]
+ 00bc87f0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00bc4eb4 bytes e35c0294
+ 00bc87f0 bytes dc5c0294
- 00bc4ebc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
- 00bc4ebc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4ebc bytes 80ee04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce0eccd2f190c09f5140e684780d271f"></a>

### [`00bc4eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md) → [`00bc8828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8828.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10GetFieldIdENS2_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8844",
      "incomplete_value": false,
      "site": "00bc8848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4f08",
      "incomplete_value": false,
      "site": "00bc4f0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bc8854",
      "incomplete_value": true,
      "site": "00bc8860",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4f18",
      "incomplete_value": true,
      "site": "00bc4f24",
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
              "INT_LEFT"
            ]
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
      "00bc8844",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc8854",
      "DATA",
      [
        "storage",
        "011279f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc8844",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00bc8854",
      "DATA",
      [
        "storage",
        "01156860",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f0c) · [`00bc4f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f04) · [`00bc4f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f08)
- 新版 [`00bc8848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8828.md#insn-00bc8848) · [`00bc8840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8828.md#insn-00bc8840) · [`00bc8844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8828.md#insn-00bc8844)

~~~diff
- 00bc4f0c ["INT_ADD", "register:40f0:8", ["const:bc4f0c:8", "const:4:8"]]
- 00bc4f0c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bc8848 ["INT_ADD", "register:40f0:8", ["const:bc8848:8", "const:4:8"]]
+ 00bc8848 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bc4f0c bytes 095d0294
+ 00bc8848 bytes 025d0294
- 00bc4f04 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00bc8840 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00bc4f04 bytes 20b7ffb0
+ 00bc8840 bytes 00b7ffd0
- 00bc4f08 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00bc4f08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4f08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4f08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc8844 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00bc8844 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc8844 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc8844 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4f08 bytes 003c1691
+ 00bc8844 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2822fc0a1c0c3f62802e0d2011ad589a"></a>

### [`00bc4f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md) → [`00bc886c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc886c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternalC1ERKNS_3AppE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eba0.md) · 呼出先 22件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c624c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c624c0.md) · 呼出先 22件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.61% / 新版 43.61%

CFGの説明率　旧版 23.87% / 新版 23.72%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 32件, `unresolved_branch_alignment` 30件, `unresolved_call_alignment` 38件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 26件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 6件, `store_condition` 1件, `store_destination` 5件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc88f4",
      "incomplete_value": true,
      "site": "00bc88f4",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4fb8",
      "incomplete_value": true,
      "site": "00bc4fb8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ca8:8"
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
      "definition_site": "00bc88f4",
      "incomplete_value": true,
      "site": "00bc88f4",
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
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4fb8",
      "incomplete_value": true,
      "site": "00bc4fb8",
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
            "const:4:8"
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
      "definition_site": "00bc89f8",
      "incomplete_value": true,
      "site": "00bc8a10",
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
      "definition_site": "00bc50bc",
      "incomplete_value": true,
      "site": "00bc50d4",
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
    "ordinal": 36,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc88d4",
      "READ",
      [
        "storage",
        "00c9cca8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc88f4",
      "DATA",
      [
        "storage",
        "011279f8",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bc88f4",
      "DATA",
      [
        "storage",
        "011279fc",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc88d4",
      "READ",
      [
        "storage",
        "00ca09c8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc88f4",
      "DATA",
      [
        "storage",
        "01156868",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bc88f4",
      "DATA",
      [
        "storage",
        "0115686c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc5138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc5138) · [`00bc51b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc51b8) · [`00bc51e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc51e8)
- 新版 [`00bc8a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc886c.md#insn-00bc8a74) · [`00bc8af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc886c.md#insn-00bc8af4)

~~~diff
- 00bc5138 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:998:8"]]
- 00bc5138 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
+ 00bc8a74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:808:8"]]
+ 00bc8a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00bc5138 bytes 01cd04f9
+ 00bc8a74 bytes 010504f9
- 00bc51b8 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00bc51b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:9a0:8"]]
- 00bc51b8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc8af4 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00bc8af4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:810:8"]]
+ 00bc8af4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc51b8 bytes 28812639
+ 00bc8af4 bytes 28412039
- 00bc51e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00bc51e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00bc51e8 bytes 81de03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ddab5ebbffd26d97bfa81864c304b4e"></a>

### [`00bc5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md) → [`00bc9454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9454.md) _ZNSt6__ndk16vectorIN8firebase8internal12EmbeddedFileENS_9allocatorIS3_EEEC2ERKS6_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eca0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)
- 新版 呼出元 1件 [`00c625c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c625c0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 60.00% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5b3c) · [`00bc5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5b60) · [`00bc5b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5b68)
- 新版 [`00bc9478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9454.md#insn-00bc9478) · [`00bc949c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9454.md#insn-00bc949c) · [`00bc94a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9454.md#insn-00bc94a4)

~~~diff
- 00bc5b3c ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
+ 00bc9478 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00bc5b3c bytes c0030054
+ 00bc9478 bytes c0030054
- 00bc5b60 ["CBRANCH", null, ["local:b8:8", "register:102:1"]]
+ 00bc949c ["CBRANCH", null, ["local:b6:8", "register:102:1"]]
- 00bc5b60 bytes 22030054
+ 00bc949c bytes 22030054
- 00bc5b68 ["INT_ADD", "register:40f0:8", ["const:bc5b68:8", "const:4:8"]]
- 00bc5b68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bc94a4 ["INT_ADD", "register:40f0:8", ["const:bc94a4:8", "const:4:8"]]
+ 00bc94a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bc5b68 bytes 964d0294
+ 00bc94a4 bytes 8f4d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29f536ec1044ece55248ae3586c7e5fc"></a>

### [`00bc5ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md) → [`00bc961c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc961c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternalD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ebb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebb0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md)
- 新版 呼出元 1件 [`00c624d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c624d0.md) · 呼出先 7件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md) [`00c5f880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f880.md) [`00c5f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8a0.md) [`00c5fb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb50.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 88.57% / 新版 86.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5cfc) · [`00bc5d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5d04) · [`00bc5d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5d20)
- 新版 [`00bc9638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc961c.md#insn-00bc9638) · [`00bc9640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc961c.md#insn-00bc9640) · [`00bc965c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc961c.md#insn-00bc965c)

~~~diff
- 00bc5cfc ["INT_ADD", "register:40f0:8", ["const:bc5cfc:8", "const:4:8"]]
- 00bc5cfc ["CALL", null, ["callee:00c603e0:8"]]
+ 00bc9638 ["INT_ADD", "register:40f0:8", ["const:bc9638:8", "const:4:8"]]
+ 00bc9638 ["CALL", null, ["callee:00c603e0:8"]]
- 00bc5cfc bytes 715b0294
+ 00bc9638 bytes 6a5b0294
- 00bc5d04 ["INT_ADD", "register:40f0:8", ["const:bc5d04:8", "const:4:8"]]
- 00bc5d04 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00bc9640 ["INT_ADD", "register:40f0:8", ["const:bc9640:8", "const:4:8"]]
+ 00bc9640 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bc5d04 bytes ab590294
+ 00bc9640 bytes a4590294
- 00bc5d20 ["INT_ADD", "register:40f0:8", ["const:bc5d20:8", "const:4:8"]]
- 00bc5d20 ["CALL", null, ["callee:00c5fb50:8"]]
+ 00bc965c ["INT_ADD", "register:40f0:8", ["const:bc965c:8", "const:4:8"]]
+ 00bc965c ["CALL", null, ["callee:00c5fb50:8"]]
- 00bc5d20 bytes 44590294
+ 00bc965c bytes 3d590294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dccb70f3eec3dd6a0aafb2716d02a39a"></a>

### [`00bc5e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md) → [`00bc978c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc978c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal7CleanupEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb30.md) · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c62450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62450.md) · 呼出先 7件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc20.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 19.25% / 新版 19.25%

CFGの説明率　旧版 2.63% / 新版 2.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 20件, `unresolved_call_alignment` 30件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 23件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc5e78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc5e84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc5e84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc5e70",
      "READ",
      [
        "storage",
        "00c9cca8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00bc5e78",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc5e80",
      "PARAM",
      [
        "storage",
        "011279fc",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc97ac",
      "READ",
      [
        "storage",
        "00ca09c8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc97b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00bc97bc",
      "PARAM",
      [
        "storage",
        "0115686c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc5e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5e78) · [`00bc5e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5e84) · [`00bc5f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5f04)

~~~diff
- 00bc5e78 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00bc5e78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00bc5e78 bytes e80f00f9
- 00bc5e84 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bc5e84 ["COPY", "tmp:1:8", ["register:40a0:8"]]
- 00bc5e84 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:8:8"]]
- 00bc5e84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc5e84 bytes f6d300a9
- 00bc5f04 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc5f04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc5f04 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:9a0:8"]]
- 00bc5f04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc5f04 bytes df822639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e86cb687655bc433adff9d400f3704fc"></a>

### [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) → [`00bc9b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9b7c.md) _ZN8firebase13remote_config8internal25EnsureInitializedCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00bc69e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md) · 呼出先 6件 [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00bca324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca324.md) · 呼出先 6件 [`00bc9cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.96% / 新版 92.96%

CFGの説明率　旧版 72.73% / 新版 76.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9bd0",
      "incomplete_value": true,
      "site": "00bc9bd4",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6294",
      "incomplete_value": true,
      "site": "00bc6298",
      "value": [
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
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc6298) · [`00bc627c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc627c) · [`00bc6284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc6284)
- 新版 [`00bc9bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9b7c.md#insn-00bc9bd4) · [`00bc9bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9b7c.md#insn-00bc9bb8)

~~~diff
- 00bc6298 ["INT_ADD", "register:40f0:8", ["const:bc6298:8", "const:4:8"]]
- 00bc6298 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bc9bd4 ["INT_ADD", "register:40f0:8", ["const:bc9bd4:8", "const:4:8"]]
+ 00bc9bd4 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bc6298 bytes a6570294
+ 00bc9bd4 bytes 9f570294
- 00bc627c ["INT_ADD", "register:40f0:8", ["const:bc627c:8", "const:4:8"]]
- 00bc627c ["CALL", null, ["callee:00bc9cac:8"]]
+ 00bc9bb8 ["INT_ADD", "register:40f0:8", ["const:bc9bb8:8", "const:4:8"]]
+ 00bc9bb8 ["CALL", null, ["callee:00bc9cac:8"]]
- 00bc627c bytes 3d000094
+ 00bc9bb8 bytes 3d000094
- 00bc6284 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bc6284 ["INT_ADD", "register:40a0:8", ["register:40a0:8", "const:8:8"]]
- 00bc6284 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc6284 bytes 978640f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2becc55ecfcedb51a0f98deee3ebb310"></a>

### [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) → [`00bc9cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md) FUN_00bc9cac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) [`00bca488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca488.md) · 呼出先 4件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 2件 [`00bc9b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9b7c.md) [`00bcddc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcddc4.md) · 呼出先 4件 [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) [`00c5fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa30.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.67% / 新版 83.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9cc8",
      "incomplete_value": true,
      "site": "00bc9cd8",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:718:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc638c",
      "incomplete_value": true,
      "site": "00bc639c",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:8a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9ce4",
      "incomplete_value": true,
      "site": "00bc9cf0",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:728:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc63a8",
      "incomplete_value": true,
      "site": "00bc63b4",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:8b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9d48",
      "incomplete_value": false,
      "site": "00bc9d4c",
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
            "const:997:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc640c",
      "incomplete_value": false,
      "site": "00bc6410",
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
            "const:ccb:8"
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
      "00bc9cc8",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9ce4",
      "READ",
      [
        "storage",
        "011278b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9d04",
      "READ",
      [
        "storage",
        "011278c0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc9cc8",
      "READ",
      [
        "storage",
        "01156718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9ce4",
      "READ",
      [
        "storage",
        "01156728",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9d04",
      "READ",
      [
        "storage",
        "01156730",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc639c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc639c) · [`00bc63b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc63b4) · [`00bc6410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc6410)
- 新版 [`00bc9cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md#insn-00bc9cd8) · [`00bc9cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md#insn-00bc9cf0) · [`00bc9d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9cac.md#insn-00bc9d4c)

~~~diff
- 00bc639c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc639c ["INT_ADD", "register:40f0:8", ["const:bc639c:8", "const:4:8"]]
- 00bc639c ["CALLIND", null, ["register:0:8"]]
+ 00bc9cd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc9cd8 ["INT_ADD", "register:40f0:8", ["const:bc9cd8:8", "const:4:8"]]
+ 00bc9cd8 ["CALLIND", null, ["register:0:8"]]
- 00bc639c bytes 00013fd6
+ 00bc9cd8 bytes 00013fd6
- 00bc63b4 ["INT_ADD", "register:40f0:8", ["const:bc63b4:8", "const:4:8"]]
- 00bc63b4 ["CALL", null, ["callee:00591b3c:8"]]
+ 00bc9cf0 ["INT_ADD", "register:40f0:8", ["const:bc9cf0:8", "const:4:8"]]
+ 00bc9cf0 ["CALL", null, ["callee:00591b3c:8"]]
- 00bc63b4 bytes 5625e797
+ 00bc9cf0 bytes 931fe797
- 00bc6410 ["INT_ADD", "register:40f0:8", ["const:bc6410:8", "const:4:8"]]
- 00bc6410 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00bc9d4c ["INT_ADD", "register:40f0:8", ["const:bc9d4c:8", "const:4:8"]]
+ 00bc9d4c ["CALL", null, ["callee:00c5fa30:8"]]
- 00bc6410 bytes 40570294
+ 00bc9d4c bytes 39570294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-318547774e06349a0d5a8f5acbd9686b"></a>

### [`00bc69e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md) → [`00bca324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca324.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17EnsureInitializedEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea70.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) [`00bcaf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62390.md) · 呼出先 15件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc9b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9b7c.md) [`00bce864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce864.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca368",
      "incomplete_value": true,
      "site": "00bca37c",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6a2c",
      "incomplete_value": true,
      "site": "00bc6a40",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:cb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca3a4",
      "incomplete_value": true,
      "site": "00bca3ac",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:640:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6a68",
      "incomplete_value": true,
      "site": "00bc6a70",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca3d0",
      "incomplete_value": false,
      "site": "00bca3e4",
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
            "const:bbc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6a94",
      "incomplete_value": false,
      "site": "00bc6aa8",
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
            "const:ddc:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bca368",
      "READ",
      [
        "storage",
        "00c9ccb8",
        null,
        "pointer"
      ]
    ],
    [
      "00bca368",
      "PARAM",
      [
        "storage",
        "00bcaf28",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_13remote_config10ConfigInfoEEEvPv",
        null
      ]
    ],
    [
      "00bca3a4",
      "READ",
      [
        "storage",
        "011277d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bca368",
      "READ",
      [
        "storage",
        "00ca09d8",
        null,
        "pointer"
      ]
    ],
    [
      "00bca368",
      "PARAM",
      [
        "storage",
        "00bce864",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_13remote_config10ConfigInfoEEEvPv",
        null
      ]
    ],
    [
      "00bca3a4",
      "READ",
      [
        "storage",
        "01156640",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6a40) · [`00bc6a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6a70) · [`00bc6aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6aa8)
- 新版 [`00bca37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca324.md#insn-00bca37c) · [`00bca3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca324.md#insn-00bca3ac) · [`00bca3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca324.md#insn-00bca3e4)

~~~diff
- 00bc6a40 ["INT_ADD", "register:40f0:8", ["const:bc6a40:8", "const:4:8"]]
- 00bc6a40 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00bca37c ["INT_ADD", "register:40f0:8", ["const:bca37c:8", "const:4:8"]]
+ 00bca37c ["CALL", null, ["callee:00c5fa90:8"]]
- 00bc6a40 bytes cc550294
+ 00bca37c bytes c5550294
- 00bc6a70 ["INT_ADD", "register:40f0:8", ["const:bc6a70:8", "const:4:8"]]
- 00bc6a70 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bca3ac ["INT_ADD", "register:40f0:8", ["const:bca3ac:8", "const:4:8"]]
+ 00bca3ac ["CALL", null, ["callee:00499dd4:8"]]
- 00bc6a70 bytes 4d44e397
+ 00bca3ac bytes 8a3ee397
- 00bc6aa8 ["INT_ADD", "register:40f0:8", ["const:bc6aa8:8", "const:4:8"]]
- 00bc6aa8 ["CALL", null, ["callee:00c62540:8"]]
+ 00bca3e4 ["INT_ADD", "register:40f0:8", ["const:bca3e4:8", "const:4:8"]]
+ 00bca3e4 ["CALL", null, ["callee:00c62540:8"]]
- 00bc6aa8 bytes 5e600294
+ 00bca3e4 bytes 57600294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a48c5b36d5859b9f5ab60b20efa23f0"></a>

### [`00bc6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md) → [`00bca650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca650.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal8ActivateEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb70.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) [`00bcb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62490.md) · 呼出先 15件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc9d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md) [`00bcea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea18.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca694",
      "incomplete_value": true,
      "site": "00bca6a8",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6d58",
      "incomplete_value": true,
      "site": "00bc6d6c",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:cc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca6d0",
      "incomplete_value": true,
      "site": "00bca6d8",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:648:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6d94",
      "incomplete_value": true,
      "site": "00bc6d9c",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca6fc",
      "incomplete_value": false,
      "site": "00bca710",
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
            "const:be4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6dc0",
      "incomplete_value": false,
      "site": "00bc6dd4",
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
            "const:e04:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bca694",
      "READ",
      [
        "storage",
        "00c9ccc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bca694",
      "PARAM",
      [
        "storage",
        "00bcb0dc",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bca6d0",
      "READ",
      [
        "storage",
        "011277d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bca694",
      "READ",
      [
        "storage",
        "00ca09e0",
        null,
        "pointer"
      ]
    ],
    [
      "00bca694",
      "PARAM",
      [
        "storage",
        "00bcea18",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bca6d0",
      "READ",
      [
        "storage",
        "01156648",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6d6c) · [`00bc6d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6d9c) · [`00bc6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6dd4)
- 新版 [`00bca6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca650.md#insn-00bca6a8) · [`00bca6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca650.md#insn-00bca6d8) · [`00bca710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca650.md#insn-00bca710)

~~~diff
- 00bc6d6c ["INT_ADD", "register:40f0:8", ["const:bc6d6c:8", "const:4:8"]]
- 00bc6d6c ["CALL", null, ["callee:00c5fa90:8"]]
+ 00bca6a8 ["INT_ADD", "register:40f0:8", ["const:bca6a8:8", "const:4:8"]]
+ 00bca6a8 ["CALL", null, ["callee:00c5fa90:8"]]
- 00bc6d6c bytes 01550294
+ 00bca6a8 bytes fa540294
- 00bc6d9c ["INT_ADD", "register:40f0:8", ["const:bc6d9c:8", "const:4:8"]]
- 00bc6d9c ["CALL", null, ["callee:00499dd4:8"]]
+ 00bca6d8 ["INT_ADD", "register:40f0:8", ["const:bca6d8:8", "const:4:8"]]
+ 00bca6d8 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc6d9c bytes 8243e397
+ 00bca6d8 bytes bf3de397
- 00bc6dd4 ["INT_ADD", "register:40f0:8", ["const:bc6dd4:8", "const:4:8"]]
- 00bc6dd4 ["CALL", null, ["callee:00c62550:8"]]
+ 00bca710 ["INT_ADD", "register:40f0:8", ["const:bca710:8", "const:4:8"]]
+ 00bca710 ["CALL", null, ["callee:00c62550:8"]]
- 00bc6dd4 bytes 975f0294
+ 00bca710 bytes 905f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06d5d1055152894e2d76c605773ee060"></a>

### [`00bc7040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md) → [`00bca97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca97c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal16FetchAndActivateEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea50.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) [`00bcb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62370.md) · 呼出先 15件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc9d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md) [`00bcea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea18.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca9c0",
      "incomplete_value": true,
      "site": "00bca9d4",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7084",
      "incomplete_value": true,
      "site": "00bc7098",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:cc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca9fc",
      "incomplete_value": true,
      "site": "00bcaa04",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:650:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc70c0",
      "incomplete_value": true,
      "site": "00bc70c8",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcaa28",
      "incomplete_value": false,
      "site": "00bcaa3c",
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
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc70ec",
      "incomplete_value": false,
      "site": "00bc7100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b4000:8"
          ],
          [
            "leaf",
            "const:781:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bca9c0",
      "READ",
      [
        "storage",
        "00c9ccc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bca9c0",
      "PARAM",
      [
        "storage",
        "00bcb0dc",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bca9fc",
      "READ",
      [
        "storage",
        "011277e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bca9c0",
      "READ",
      [
        "storage",
        "00ca09e0",
        null,
        "pointer"
      ]
    ],
    [
      "00bca9c0",
      "PARAM",
      [
        "storage",
        "00bcea18",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bca9fc",
      "READ",
      [
        "storage",
        "01156650",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc7098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc7098) · [`00bc70c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc70c8) · [`00bc7100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc7100)
- 新版 [`00bca9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca97c.md#insn-00bca9d4) · [`00bcaa04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca97c.md#insn-00bcaa04) · [`00bcaa3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca97c.md#insn-00bcaa3c)

~~~diff
- 00bc7098 ["INT_ADD", "register:40f0:8", ["const:bc7098:8", "const:4:8"]]
- 00bc7098 ["CALL", null, ["callee:00c5fa90:8"]]
+ 00bca9d4 ["INT_ADD", "register:40f0:8", ["const:bca9d4:8", "const:4:8"]]
+ 00bca9d4 ["CALL", null, ["callee:00c5fa90:8"]]
- 00bc7098 bytes 36540294
+ 00bca9d4 bytes 2f540294
- 00bc70c8 ["INT_ADD", "register:40f0:8", ["const:bc70c8:8", "const:4:8"]]
- 00bc70c8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcaa04 ["INT_ADD", "register:40f0:8", ["const:bcaa04:8", "const:4:8"]]
+ 00bcaa04 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc70c8 bytes b742e397
+ 00bcaa04 bytes f43ce397
- 00bc7100 ["INT_ADD", "register:40f0:8", ["const:bc7100:8", "const:4:8"]]
- 00bc7100 ["CALL", null, ["callee:00c62550:8"]]
+ 00bcaa3c ["INT_ADD", "register:40f0:8", ["const:bcaa3c:8", "const:4:8"]]
+ 00bcaa3c ["CALL", null, ["callee:00c62550:8"]]
- 00bc7100 bytes cc5e0294
+ 00bcaa3c bytes c55e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58603ad3d2d2cd89d9e2c21c340128b9"></a>

### [`00bc736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md) → [`00bcaca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaca8.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal5FetchEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb10.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc666c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c62430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62430.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bc9fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9fa8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcad20",
      "incomplete_value": true,
      "site": "00bcad2c",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:6b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc73e4",
      "incomplete_value": true,
      "site": "00bc73f0",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:848:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcad50",
      "incomplete_value": false,
      "site": "00bcad64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:6e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7414",
      "incomplete_value": false,
      "site": "00bc7428",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:3a3:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcae20",
      "incomplete_value": true,
      "site": "00bcae30",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc74e4",
      "incomplete_value": true,
      "site": "00bc74f4",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcad20",
      "READ",
      [
        "storage",
        "01127848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcad50",
      "PARAM",
      [
        "storage",
        "002a73a3",
        null,
        "string"
      ]
    ],
    [
      "00bcae20",
      "READ",
      [
        "storage",
        "00c9cc88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bcad20",
      "READ",
      [
        "storage",
        "011566b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcad50",
      "PARAM",
      [
        "storage",
        "002a806e",
        null,
        "string"
      ]
    ],
    [
      "00bcae20",
      "READ",
      [
        "storage",
        "00ca09a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc73f0) · [`00bc7428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc7428) · [`00bc74f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc74f4)
- 新版 [`00bcad2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaca8.md#insn-00bcad2c) · [`00bcad64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaca8.md#insn-00bcad64) · [`00bcae30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaca8.md#insn-00bcae30)

~~~diff
- 00bc73f0 ["INT_ADD", "register:40f0:8", ["const:bc73f0:8", "const:4:8"]]
- 00bc73f0 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcad2c ["INT_ADD", "register:40f0:8", ["const:bcad2c:8", "const:4:8"]]
+ 00bcad2c ["CALL", null, ["callee:00499dd4:8"]]
- 00bc73f0 bytes ed41e397
+ 00bcad2c bytes 2a3ce397
- 00bc7428 ["INT_ADD", "register:40f0:8", ["const:bc7428:8", "const:4:8"]]
- 00bc7428 ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bcad64 ["INT_ADD", "register:40f0:8", ["const:bcad64:8", "const:4:8"]]
+ 00bcad64 ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bc7428 bytes 2a530294
+ 00bcad64 bytes 23530294
- 00bc74f4 ["INT_ADD", "register:40f0:8", ["const:bc74f4:8", "const:4:8"]]
- 00bc74f4 ["CALL", null, ["callee:00c5fb90:8"]]
+ 00bcae30 ["INT_ADD", "register:40f0:8", ["const:bcae30:8", "const:4:8"]]
+ 00bcae30 ["CALL", null, ["callee:00c5fb90:8"]]
- 00bc74f4 bytes 5f530294
+ 00bcae30 bytes 58530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7972bcdc22a326f6fdbf0726baf99237"></a>

### [`00bc7694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md) → [`00bcafd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcafd0.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea20.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc66ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c62340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62340.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bca028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca028.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb048",
      "incomplete_value": true,
      "site": "00bcb054",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:658:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc770c",
      "incomplete_value": true,
      "site": "00bc7718",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb078",
      "incomplete_value": false,
      "site": "00bcb08c",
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
            "const:911:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc773c",
      "incomplete_value": false,
      "site": "00bc7750",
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
            "const:c45:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb148",
      "incomplete_value": true,
      "site": "00bcb158",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc780c",
      "incomplete_value": true,
      "site": "00bc781c",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcb048",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcb078",
      "PARAM",
      [
        "storage",
        "002c0c45",
        null,
        "string"
      ]
    ],
    [
      "00bcb148",
      "READ",
      [
        "storage",
        "00c9cc98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bcb048",
      "READ",
      [
        "storage",
        "01156658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcb078",
      "PARAM",
      [
        "storage",
        "002c1911",
        null,
        "string"
      ]
    ],
    [
      "00bcb148",
      "READ",
      [
        "storage",
        "00ca09b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc7718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md#insn-00bc7718) · [`00bc7750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md#insn-00bc7750) · [`00bc781c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md#insn-00bc781c)
- 新版 [`00bcb054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcafd0.md#insn-00bcb054) · [`00bcb08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcafd0.md#insn-00bcb08c) · [`00bcb158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcafd0.md#insn-00bcb158)

~~~diff
- 00bc7718 ["INT_ADD", "register:40f0:8", ["const:bc7718:8", "const:4:8"]]
- 00bc7718 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcb054 ["INT_ADD", "register:40f0:8", ["const:bcb054:8", "const:4:8"]]
+ 00bcb054 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc7718 bytes 2341e397
+ 00bcb054 bytes 603be397
- 00bc7750 ["INT_ADD", "register:40f0:8", ["const:bc7750:8", "const:4:8"]]
- 00bc7750 ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bcb08c ["INT_ADD", "register:40f0:8", ["const:bcb08c:8", "const:4:8"]]
+ 00bcb08c ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bc7750 bytes 60520294
+ 00bcb08c bytes 59520294
- 00bc781c ["INT_ADD", "register:40f0:8", ["const:bc781c:8", "const:4:8"]]
- 00bc781c ["CALL", null, ["callee:00c5fb90:8"]]
+ 00bcb158 ["INT_ADD", "register:40f0:8", ["const:bcb158:8", "const:4:8"]]
+ 00bcb158 ["CALL", null, ["callee:00c5fb90:8"]]
- 00bc781c bytes 95520294
+ 00bcb158 bytes 8e520294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c4794d7042839cea1e6b89fdead12b2"></a>

### [`00bc792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md) → [`00bcb268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb268.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEPKNS0_21ConfigKeyValueVariantEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea10.md) · 呼出先 33件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc66ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62330.md) · 呼出先 33件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bca028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca028.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 98.38% / 新版 98.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb53c",
      "incomplete_value": false,
      "site": "00bcb540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:4e6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7c00",
      "incomplete_value": false,
      "site": "00bc7c04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:887:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb648",
      "incomplete_value": true,
      "site": "00bcb654",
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
                "const:1156000:8"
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
      "definition_site": "00bc7d0c",
      "incomplete_value": true,
      "site": "00bc7d18",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb67c",
      "incomplete_value": false,
      "site": "00bcb690",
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
            "const:911:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7d40",
      "incomplete_value": false,
      "site": "00bc7d54",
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
            "const:c45:8"
          ]
        ]
      ]
    },
    "ordinal": 44,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcb360",
      "DATA",
      [
        "storage",
        "0030ea1a",
        "switchD_00bc7a2c::switchdataD_0030ea1a",
        "byte"
      ]
    ],
    [
      "00bcb53c",
      "PARAM",
      [
        "storage",
        "002a8887",
        null,
        "string"
      ]
    ],
    [
      "00bcb648",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcb360",
      "DATA",
      [
        "storage",
        "0030ff72",
        "switchD_00bcb368::switchdataD_0030ff72",
        "byte"
      ]
    ],
    [
      "00bcb53c",
      "PARAM",
      [
        "storage",
        "002a94e6",
        null,
        "string"
      ]
    ],
    [
      "00bcb648",
      "READ",
      [
        "storage",
        "01156660",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7c04) · [`00bc7d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7d18) · [`00bc7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7d54)
- 新版 [`00bcb540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb268.md#insn-00bcb540) · [`00bcb654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb268.md#insn-00bcb654) · [`00bcb690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb268.md#insn-00bcb690)

~~~diff
- 00bc7c04 ["INT_ADD", "register:40f0:8", ["const:bc7c04:8", "const:4:8"]]
- 00bc7c04 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bcb540 ["INT_ADD", "register:40f0:8", ["const:bcb540:8", "const:4:8"]]
+ 00bcb540 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc7c04 bytes f3500294
+ 00bcb540 bytes ec500294
- 00bc7d18 ["INT_ADD", "register:40f0:8", ["const:bc7d18:8", "const:4:8"]]
- 00bc7d18 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcb654 ["INT_ADD", "register:40f0:8", ["const:bcb654:8", "const:4:8"]]
+ 00bcb654 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc7d18 bytes a33fe397
+ 00bcb654 bytes e039e397
- 00bc7d54 ["INT_ADD", "register:40f0:8", ["const:bc7d54:8", "const:4:8"]]
- 00bc7d54 ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bcb690 ["INT_ADD", "register:40f0:8", ["const:bcb690:8", "const:4:8"]]
+ 00bcb690 ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bc7d54 bytes df500294
+ 00bcb690 bytes d8500294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f5a0b96f349cdaf1c577d46817f8225"></a>

### [`00bc8040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8040.md) → [`00bcb97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb97c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEPKNS0_14ConfigKeyValueEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea00.md) · 呼出先 21件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc66ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62320.md) · 呼出先 21件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bca028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca028.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.60% / 新版 99.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcbb70",
      "incomplete_value": true,
      "site": "00bcbb7c",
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
                "const:1156000:8"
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
      "definition_site": "00bc8234",
      "incomplete_value": true,
      "site": "00bc8240",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:7f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcbba4",
      "incomplete_value": false,
      "site": "00bcbbb8",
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
            "const:911:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8268",
      "incomplete_value": false,
      "site": "00bc827c",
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
            "const:c45:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcbc78",
      "incomplete_value": true,
      "site": "00bcbc88",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc833c",
      "incomplete_value": true,
      "site": "00bc834c",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcbb70",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcbba4",
      "PARAM",
      [
        "storage",
        "002c0c45",
        null,
        "string"
      ]
    ],
    [
      "00bcbc78",
      "READ",
      [
        "storage",
        "00c9cc98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bcbb70",
      "READ",
      [
        "storage",
        "01156660",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcbba4",
      "PARAM",
      [
        "storage",
        "002c1911",
        null,
        "string"
      ]
    ],
    [
      "00bcbc78",
      "READ",
      [
        "storage",
        "00ca09b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc8240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8040.md#insn-00bc8240) · [`00bc827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8040.md#insn-00bc827c) · [`00bc834c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8040.md#insn-00bc834c)
- 新版 [`00bcbb7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb97c.md#insn-00bcbb7c) · [`00bcbbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb97c.md#insn-00bcbbb8) · [`00bcbc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcb97c.md#insn-00bcbc88)

~~~diff
- 00bc8240 ["INT_ADD", "register:40f0:8", ["const:bc8240:8", "const:4:8"]]
- 00bc8240 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcbb7c ["INT_ADD", "register:40f0:8", ["const:bcbb7c:8", "const:4:8"]]
+ 00bcbb7c ["CALL", null, ["callee:00499dd4:8"]]
- 00bc8240 bytes 593ee397
+ 00bcbb7c bytes 9638e397
- 00bc827c ["INT_ADD", "register:40f0:8", ["const:bc827c:8", "const:4:8"]]
- 00bc827c ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bcbbb8 ["INT_ADD", "register:40f0:8", ["const:bcbbb8:8", "const:4:8"]]
+ 00bcbbb8 ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bc827c bytes 954f0294
+ 00bcbbb8 bytes 8e4f0294
- 00bc834c ["INT_ADD", "register:40f0:8", ["const:bc834c:8", "const:4:8"]]
- 00bc834c ["CALL", null, ["callee:00c5fb90:8"]]
+ 00bcbc88 ["INT_ADD", "register:40f0:8", ["const:bcbc88:8", "const:4:8"]]
+ 00bcbc88 ["CALL", null, ["callee:00c5fb90:8"]]
- 00bc834c bytes c94f0294
+ 00bcbc88 bytes c24f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d4670ee126a5822888e2a56bd97943f"></a>

### [`00bc85fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md) → [`00bcbf38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbf38.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17SetConfigSettingsENS0_14ConfigSettingsE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ea90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea90.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c623b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623b0.md) · 呼出先 15件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bc9ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 89.29% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bc8654",
      "incomplete_value": true,
      "site": "00bc865c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bc8658",
      "incomplete_value": true,
      "site": "00bc865c",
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
            "const:58:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcbfb4",
      "incomplete_value": true,
      "site": "00bcbfc0",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:770:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8678",
      "incomplete_value": true,
      "site": "00bc8684",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:900:8"
              ]
            ]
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
      "unmatched:00bc8678",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc867c",
      "READ",
      [
        "storage",
        "01127910",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bc8698",
      "READ",
      [
        "storage",
        "01127920",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcbfb4",
      "READ",
      [
        "storage",
        "01156770",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcbfb8",
      "READ",
      [
        "storage",
        "01156780",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcbfd4",
      "READ",
      [
        "storage",
        "01156790",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc865c) · [`00bc8684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc8684) · [`00bc86b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc86b8)
- 新版 [`00bcbf98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbf38.md#insn-00bcbf98) · [`00bcbfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbf38.md#insn-00bcbfc0) · [`00bcbff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbf38.md#insn-00bcbff4)

~~~diff
- 00bc865c ["INT_ADD", "register:40f0:8", ["const:bc865c:8", "const:4:8"]]
- 00bc865c ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bcbf98 ["INT_ADD", "register:40f0:8", ["const:bcbf98:8", "const:4:8"]]
+ 00bcbf98 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bc865c bytes b54e0294
+ 00bcbf98 bytes ae4e0294
- 00bc8684 ["INT_ADD", "register:40f0:8", ["const:bc8684:8", "const:4:8"]]
- 00bc8684 ["CALL", null, ["callee:0058bc94:8"]]
+ 00bcbfc0 ["INT_ADD", "register:40f0:8", ["const:bcbfc0:8", "const:4:8"]]
+ 00bcbfc0 ["CALL", null, ["callee:0058bc94:8"]]
- 00bc8684 bytes f804e797
+ 00bcbfc0 bytes 35ffe697
- 00bc86b8 ["INT_ADD", "register:40f0:8", ["const:bc86b8:8", "const:4:8"]]
- 00bc86b8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcbff4 ["INT_ADD", "register:40f0:8", ["const:bcbff4:8", "const:4:8"]]
+ 00bcbff4 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc86b8 bytes 3b3de397
+ 00bcbff4 bytes 7837e397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-432f6a9443e1d7148cf6df4980eef948"></a>

### [`00bc8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md) → [`00bcc38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc38c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal16SetCustomSignalsERKNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ea60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea60.md) · 呼出先 18件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c62380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62380.md) · 呼出先 18件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bc9ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 94.49% / 新版 94.49%

CFGの説明率　旧版 85.58% / 新版 87.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 13件

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc8a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc8a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc8a58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc8a54",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc8a58",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc8a5c",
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
      "00bcc390",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bcc394",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bcc398",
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

- 旧版 [`00bc8a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8a54) · [`00bc8a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8a58) · [`00bc8a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8a5c)

~~~diff
- 00bc8a54 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00bc8a54 ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00bc8a54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00bc8a54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc8a54 bytes fc6f07a9
- 00bc8a58 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bc8a58 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bc8a58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00bc8a58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc8a58 bytes fa6708a9
- 00bc8a5c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bc8a5c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bc8a5c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00bc8a5c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc8a5c bytes f85f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81bf3229862a48c3a3010e38839d9672"></a>

### [`00bc9198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md) → [`00bccad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccad4.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17GetConfigSettingsEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea80.md) · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 1件 [`00c623a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623a0.md) · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.83% / 新版 94.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccafc",
      "incomplete_value": true,
      "site": "00bccb04",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:6b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc91c0",
      "incomplete_value": true,
      "site": "00bc91c8",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:840:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccb18",
      "incomplete_value": true,
      "site": "00bccb24",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:738:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc91dc",
      "incomplete_value": true,
      "site": "00bc91e8",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:8c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccb3c",
      "incomplete_value": true,
      "site": "00bccb48",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:758:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9200",
      "incomplete_value": true,
      "site": "00bc920c",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:8e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bccafc",
      "READ",
      [
        "storage",
        "01127840",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccb18",
      "READ",
      [
        "storage",
        "011278c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccb3c",
      "READ",
      [
        "storage",
        "011278e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bccafc",
      "READ",
      [
        "storage",
        "011566b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccb18",
      "READ",
      [
        "storage",
        "01156738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccb3c",
      "READ",
      [
        "storage",
        "01156758",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc91c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc91c8) · [`00bc91e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc91e8) · [`00bc920c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc920c)
- 新版 [`00bccb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccad4.md#insn-00bccb04) · [`00bccb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccad4.md#insn-00bccb24) · [`00bccb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccad4.md#insn-00bccb48)

~~~diff
- 00bc91c8 ["INT_ADD", "register:40f0:8", ["const:bc91c8:8", "const:4:8"]]
- 00bc91c8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bccb04 ["INT_ADD", "register:40f0:8", ["const:bccb04:8", "const:4:8"]]
+ 00bccb04 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc91c8 bytes 773ae397
+ 00bccb04 bytes b434e397
- 00bc91e8 ["INT_ADD", "register:40f0:8", ["const:bc91e8:8", "const:4:8"]]
- 00bc91e8 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bccb24 ["INT_ADD", "register:40f0:8", ["const:bccb24:8", "const:4:8"]]
+ 00bccb24 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc91e8 bytes 6f3ae397
+ 00bccb24 bytes ac34e397
- 00bc920c ["INT_ADD", "register:40f0:8", ["const:bc920c:8", "const:4:8"]]
- 00bc920c ["CALL", null, ["callee:00591b3c:8"]]
+ 00bccb48 ["INT_ADD", "register:40f0:8", ["const:bccb48:8", "const:4:8"]]
+ 00bccb48 ["CALL", null, ["callee:00591b3c:8"]]
- 00bc920c bytes c019e797
+ 00bccb48 bytes fd13e797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03532f4280dcc590c4a745e86bb7f6ad"></a>

### [`00bc9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md) → [`00bccbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccbbc.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal10GetBooleanEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9f0.md) · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 1件 [`00c62310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62310.md) · 呼出先 4件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccc00",
      "incomplete_value": true,
      "site": "00bccc10",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:700:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc92c4",
      "incomplete_value": true,
      "site": "00bc92d4",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:890:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccc58",
      "incomplete_value": false,
      "site": "00bccc64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc931c",
      "incomplete_value": false,
      "site": "00bc9328",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccc5c",
      "incomplete_value": false,
      "site": "00bccc64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:585:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9320",
      "incomplete_value": false,
      "site": "00bc9328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:905:8"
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
      "00bccc00",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccc58",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bccc5c",
      "PARAM",
      [
        "storage",
        "002aa905",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bccc00",
      "READ",
      [
        "storage",
        "01156700",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccc58",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bccc5c",
      "PARAM",
      [
        "storage",
        "002ab585",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc92d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc92d4) · [`00bc9328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc9328) · [`00bc92a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc92a4)
- 新版 [`00bccc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccbbc.md#insn-00bccc10) · [`00bccc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccbbc.md#insn-00bccc64) · [`00bccbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccbbc.md#insn-00bccbe0)

~~~diff
- 00bc92d4 ["INT_ADD", "register:40f0:8", ["const:bc92d4:8", "const:4:8"]]
- 00bc92d4 ["CALL", null, ["callee:00499fe8:8"]]
+ 00bccc10 ["INT_ADD", "register:40f0:8", ["const:bccc10:8", "const:4:8"]]
+ 00bccc10 ["CALL", null, ["callee:00499fe8:8"]]
- 00bc92d4 bytes b93ae397
+ 00bccc10 bytes f634e397
- 00bc9328 ["INT_ADD", "register:40f0:8", ["const:bc9328:8", "const:4:8"]]
- 00bc9328 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bccc64 ["INT_ADD", "register:40f0:8", ["const:bccc64:8", "const:4:8"]]
+ 00bccc64 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc9328 bytes 2a4b0294
+ 00bccc64 bytes 234b0294
- 00bc92a4 ["INT_ADD", "register:40f0:8", ["const:bc92a4:8", "const:4:8"]]
- 00bc92a4 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00bccbe0 ["INT_ADD", "register:40f0:8", ["const:bccbe0:8", "const:4:8"]]
+ 00bccbe0 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bc92a4 bytes 434c0294
+ 00bccbe0 bytes 3c4c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3348ca8264b4c5d5c838b8cf4dd9f08"></a>

### [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) → [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) FUN_00bcccb0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00bc9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md) [`00bc952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md) [`00bc9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md) [`00bc9720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md) [`00bc9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md) · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 5件 [`00bccbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccbbc.md) [`00bcce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcce68.md) [`00bccf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccf5c.md) [`00bcd05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd05c.md) [`00bcd1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd1cc.md) · 呼出先 4件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccce8",
      "incomplete_value": true,
      "site": "00bcccfc",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:698:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc93ac",
      "incomplete_value": true,
      "site": "00bc93c0",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:828:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccd58",
      "incomplete_value": false,
      "site": "00bccd64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc941c",
      "incomplete_value": false,
      "site": "00bc9428",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccd5c",
      "incomplete_value": false,
      "site": "00bccd64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:541:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9420",
      "incomplete_value": false,
      "site": "00bc9428",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00bccce8",
      "READ",
      [
        "storage",
        "01127828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccd58",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bccd5c",
      "PARAM",
      [
        "storage",
        "002a98e2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bccce8",
      "READ",
      [
        "storage",
        "01156698",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccd58",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bccd5c",
      "PARAM",
      [
        "storage",
        "002aa541",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc93c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc93c0) · [`00bc9428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc9428) · [`00bc9480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc9480)
- 新版 [`00bcccfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md#insn-00bcccfc) · [`00bccd64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md#insn-00bccd64) · [`00bccdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md#insn-00bccdbc)

~~~diff
- 00bc93c0 ["INT_ADD", "register:40f0:8", ["const:bc93c0:8", "const:4:8"]]
- 00bc93c0 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcccfc ["INT_ADD", "register:40f0:8", ["const:bcccfc:8", "const:4:8"]]
+ 00bcccfc ["CALL", null, ["callee:00499dd4:8"]]
- 00bc93c0 bytes f939e397
+ 00bcccfc bytes 3634e397
- 00bc9428 ["INT_ADD", "register:40f0:8", ["const:bc9428:8", "const:4:8"]]
- 00bc9428 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bccd64 ["INT_ADD", "register:40f0:8", ["const:bccd64:8", "const:4:8"]]
+ 00bccd64 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc9428 bytes ea4a0294
+ 00bccd64 bytes e34a0294
- 00bc9480 ["INT_ADD", "register:40f0:8", ["const:bc9480:8", "const:4:8"]]
- 00bc9480 ["CALL", null, ["callee:00578858:8"]]
+ 00bccdbc ["INT_ADD", "register:40f0:8", ["const:bccdbc:8", "const:4:8"]]
+ 00bccdbc ["CALL", null, ["callee:00578858:8"]]
- 00bc9480 bytes 6ab4e697
+ 00bccdbc bytes a7aee697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6760a2244b94e1261ba7a51c624d0ac6"></a>

### [`00bc952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md) → [`00bcce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcce68.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal7GetLongEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb60.md) · 呼出先 4件 [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)
- 新版 呼出元 1件 [`00c62480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62480.md) · 呼出先 4件 [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 91.80% / 新版 91.80%

CFGの説明率　旧版 30.00% / 新版 23.08%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcceac",
      "incomplete_value": true,
      "site": "00bccebc",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:6e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9570",
      "incomplete_value": true,
      "site": "00bc9580",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:870:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccf04",
      "incomplete_value": false,
      "site": "00bccf10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc95c8",
      "incomplete_value": false,
      "site": "00bc95d4",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccf08",
      "incomplete_value": false,
      "site": "00bccf10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:862:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc95cc",
      "incomplete_value": false,
      "site": "00bc95d4",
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
            "const:be2:8"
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
      "00bcceac",
      "READ",
      [
        "storage",
        "01127870",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccf04",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bccf08",
      "PARAM",
      [
        "storage",
        "002a0be2",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcceac",
      "READ",
      [
        "storage",
        "011566e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccf04",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bccf08",
      "PARAM",
      [
        "storage",
        "002a1862",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md#insn-00bc9580) · [`00bc95d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md#insn-00bc95d4) · [`00bc95f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md#insn-00bc95f4)
- 新版 [`00bccebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcce68.md#insn-00bccebc) · [`00bccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcce68.md#insn-00bccf10)

~~~diff
- 00bc9580 ["INT_ADD", "register:40f0:8", ["const:bc9580:8", "const:4:8"]]
- 00bc9580 ["CALL", null, ["callee:00591b3c:8"]]
+ 00bccebc ["INT_ADD", "register:40f0:8", ["const:bccebc:8", "const:4:8"]]
+ 00bccebc ["CALL", null, ["callee:00591b3c:8"]]
- 00bc9580 bytes e318e797
+ 00bccebc bytes 2013e797
- 00bc95d4 ["INT_ADD", "register:40f0:8", ["const:bc95d4:8", "const:4:8"]]
- 00bc95d4 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bccf10 ["INT_ADD", "register:40f0:8", ["const:bccf10:8", "const:4:8"]]
+ 00bccf10 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc95d4 bytes 7f4a0294
+ 00bccf10 bytes 784a0294
- 00bc95f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc95f4 ["INT_ADD", "register:40f0:8", ["const:bc95f4:8", "const:4:8"]]
- 00bc95f4 ["CALLIND", null, ["register:0:8"]]
- 00bc95f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-744682a9877dc57886353dd473aa927f"></a>

### [`00bc9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md) → [`00bccf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccf5c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal9GetDoubleEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb80.md) · 呼出先 4件 [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c560.md)
- 新版 呼出元 1件 [`00c624a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c624a0.md) · 呼出先 4件 [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fcd0.md) [`00c5fe80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fe80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 95.31% / 新版 95.31%

CFGの説明率　旧版 72.73% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccfa0",
      "incomplete_value": true,
      "site": "00bccfb0",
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:6e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9664",
      "incomplete_value": true,
      "site": "00bc9674",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:878:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccff8",
      "incomplete_value": false,
      "site": "00bcd004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc96bc",
      "incomplete_value": false,
      "site": "00bc96c8",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccffc",
      "incomplete_value": false,
      "site": "00bcd004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc96c0",
      "incomplete_value": false,
      "site": "00bc96c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:259:8"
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
      "unmatched:00bc9664",
      "READ",
      [
        "storage",
        "01127878",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccff8",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bccffc",
      "PARAM",
      [
        "storage",
        "002ae259",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bccfa0",
      "READ",
      [
        "storage",
        "011566e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bccff8",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bccffc",
      "PARAM",
      [
        "storage",
        "002aef10",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc9674) · [`00bc96c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc96c8) · [`00bc9644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc9644)
- 新版 [`00bccfb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccf5c.md#insn-00bccfb0) · [`00bcd004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccf5c.md#insn-00bcd004) · [`00bccf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bccf5c.md#insn-00bccf80)

~~~diff
- 00bc9674 ["INT_ADD", "register:40f0:8", ["const:bc9674:8", "const:4:8"]]
- 00bc9674 ["CALL", null, ["callee:00c5fe80:8"]]
+ 00bccfb0 ["INT_ADD", "register:40f0:8", ["const:bccfb0:8", "const:4:8"]]
+ 00bccfb0 ["CALL", null, ["callee:00c5fe80:8"]]
- 00bc9674 bytes bb4b0294
+ 00bccfb0 bytes b44b0294
- 00bc96c8 ["INT_ADD", "register:40f0:8", ["const:bc96c8:8", "const:4:8"]]
- 00bc96c8 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bcd004 ["INT_ADD", "register:40f0:8", ["const:bcd004:8", "const:4:8"]]
+ 00bcd004 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc96c8 bytes 424a0294
+ 00bcd004 bytes 3b4a0294
- 00bc9644 ["INT_ADD", "register:40f0:8", ["const:bc9644:8", "const:4:8"]]
- 00bc9644 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00bccf80 ["INT_ADD", "register:40f0:8", ["const:bccf80:8", "const:4:8"]]
+ 00bccf80 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bc9644 bytes 5b4b0294
+ 00bccf80 bytes 544b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e0f3cc61ecdd127fb2a2739444fe4ee"></a>

### [`00bc9720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md) → [`00bcd05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd05c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal9GetStringEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb90.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c624b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c624b0.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd0c4",
      "incomplete_value": true,
      "site": "00bcd0d0",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:6f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9788",
      "incomplete_value": true,
      "site": "00bc9794",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:880:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd128",
      "incomplete_value": false,
      "site": "00bcd134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc97ec",
      "incomplete_value": false,
      "site": "00bc97f8",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd12c",
      "incomplete_value": false,
      "site": "00bcd134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:27a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc97f0",
      "incomplete_value": false,
      "site": "00bc97f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61b:8"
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
      "00bcd0c4",
      "READ",
      [
        "storage",
        "01127880",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd128",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bcd12c",
      "PARAM",
      [
        "storage",
        "002a961b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcd0c4",
      "READ",
      [
        "storage",
        "011566f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd128",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bcd12c",
      "PARAM",
      [
        "storage",
        "002aa27a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc9794) · [`00bc97f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc97f8) · [`00bc9764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc9764)
- 新版 [`00bcd0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd05c.md#insn-00bcd0d0) · [`00bcd134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd05c.md#insn-00bcd134) · [`00bcd0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd05c.md#insn-00bcd0a0)

~~~diff
- 00bc9794 ["INT_ADD", "register:40f0:8", ["const:bc9794:8", "const:4:8"]]
- 00bc9794 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcd0d0 ["INT_ADD", "register:40f0:8", ["const:bcd0d0:8", "const:4:8"]]
+ 00bcd0d0 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc9794 bytes 0439e397
+ 00bcd0d0 bytes 4133e397
- 00bc97f8 ["INT_ADD", "register:40f0:8", ["const:bc97f8:8", "const:4:8"]]
- 00bc97f8 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bcd134 ["INT_ADD", "register:40f0:8", ["const:bcd134:8", "const:4:8"]]
+ 00bcd134 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc97f8 bytes f6490294
+ 00bcd134 bytes ef490294
- 00bc9764 ["INT_ADD", "register:40f0:8", ["const:bc9764:8", "const:4:8"]]
- 00bc9764 ["CALL", null, ["callee:00c5fcd0:8"]]
+ 00bcd0a0 ["INT_ADD", "register:40f0:8", ["const:bcd0a0:8", "const:4:8"]]
+ 00bcd0a0 ["CALL", null, ["callee:00c5fcd0:8"]]
- 00bc9764 bytes 134b0294
+ 00bcd0a0 bytes 0c4b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-831331bf418efbc6ceee042b21d4dbc9"></a>

### [`00bc9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md) → [`00bcd1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd1cc.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal7GetDataEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb40.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 1件 [`00c62460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62460.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00bcccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcccb0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8f0.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 91.95% / 新版 91.95%

CFGの説明率　旧版 64.29% / 新版 56.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd234",
      "incomplete_value": true,
      "site": "00bcd240",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:6f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc98f8",
      "incomplete_value": true,
      "site": "00bc9904",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd298",
      "incomplete_value": false,
      "site": "00bcd2a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:949:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc995c",
      "incomplete_value": false,
      "site": "00bc9968",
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
            "const:cc9:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd29c",
      "incomplete_value": false,
      "site": "00bcd2a4",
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
      "definition_site": "00bc9960",
      "incomplete_value": false,
      "site": "00bc9968",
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
      "00bcd234",
      "READ",
      [
        "storage",
        "01127888",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd298",
      "PARAM",
      [
        "storage",
        "002a0cc9",
        null,
        "string"
      ]
    ],
    [
      "00bcd29c",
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
      "00bcd234",
      "READ",
      [
        "storage",
        "011566f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd298",
      "PARAM",
      [
        "storage",
        "002a1949",
        null,
        "string"
      ]
    ],
    [
      "00bcd29c",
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

- 旧版 [`00bc9904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc9904) · [`00bc9968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc9968) · [`00bc9988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc9988)
- 新版 [`00bcd240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd1cc.md#insn-00bcd240) · [`00bcd2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd1cc.md#insn-00bcd2a4)

~~~diff
- 00bc9904 ["INT_ADD", "register:40f0:8", ["const:bc9904:8", "const:4:8"]]
- 00bc9904 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcd240 ["INT_ADD", "register:40f0:8", ["const:bcd240:8", "const:4:8"]]
+ 00bcd240 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc9904 bytes a838e397
+ 00bcd240 bytes e532e397
- 00bc9968 ["INT_ADD", "register:40f0:8", ["const:bc9968:8", "const:4:8"]]
- 00bc9968 ["CALL", null, ["callee:00c5f8f0:8"]]
+ 00bcd2a4 ["INT_ADD", "register:40f0:8", ["const:bcd2a4:8", "const:4:8"]]
+ 00bcd2a4 ["CALL", null, ["callee:00c5f8f0:8"]]
- 00bc9968 bytes 9a490294
+ 00bcd2a4 bytes 93490294
- 00bc9988 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc9988 ["INT_ADD", "register:40f0:8", ["const:bc9988:8", "const:4:8"]]
- 00bc9988 ["CALLIND", null, ["register:0:8"]]
- 00bc9988 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d84b2a6151bd9794914cd5858fa4abd3"></a>

### [`00bc9a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md) → [`00bcd33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd33c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal15GetKeysByPrefixEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ea40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea40.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) [`0054a864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a864.md) [`0054dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c62360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62360.md) · 呼出先 14件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00542e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md) [`0054ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054ca94.md) [`005501f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005501f0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.67% / 新版 84.67%

CFGの説明率　旧版 70.73% / 新版 70.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 18件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc9a04"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc9a08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc9a08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bc9a04",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc9a08",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bc9a0c",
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
      "00bcd340",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00bcd344",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00bcd348",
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

- 旧版 [`00bc9a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md#insn-00bc9a04) · [`00bc9a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md#insn-00bc9a08) · [`00bc9a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9a00.md#insn-00bc9a0c)

~~~diff
- 00bc9a04 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00bc9a04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 00bc9a04 bytes fb1300f9
- 00bc9a08 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00bc9a08 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00bc9a08 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bc9a08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc9a08 bytes fa6703a9
- 00bc9a0c ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bc9a0c ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bc9a0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bc9a0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bc9a0c bytes f85f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f20dfb0484435d3943f8b75381ad2035"></a>

### [`00bc9cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md) → [`00bcd628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd628.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal6GetAllEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5eb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb20.md) · 呼出先 26件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00880410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/00880410.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`00c62440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62440.md) · 呼出先 26件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`00591b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591b3c.md) [`00882bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882bf8.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 86.10% / 新版 86.10%

CFGの説明率　旧版 90.54% / 新版 93.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 11件

アドレスに依存する影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bc9fb4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bca02c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bcd8f0"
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
      "00bcd680",
      "READ",
      [
        "storage",
        "01127830",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7d0",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7f0",
      "READ",
      [
        "storage",
        "01127870",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd680",
      "READ",
      [
        "storage",
        "011566a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7d0",
      "READ",
      [
        "storage",
        "011566d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7f0",
      "READ",
      [
        "storage",
        "011566e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9d4c) · [`00bc9ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9ea4) · [`00bc9ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9ec0)
- 新版 [`00bcd688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd628.md#insn-00bcd688) · [`00bcd7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd628.md#insn-00bcd7e0) · [`00bcd7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd628.md#insn-00bcd7fc)

~~~diff
- 00bc9d4c ["INT_ADD", "register:40f0:8", ["const:bc9d4c:8", "const:4:8"]]
- 00bc9d4c ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcd688 ["INT_ADD", "register:40f0:8", ["const:bcd688:8", "const:4:8"]]
+ 00bcd688 ["CALL", null, ["callee:00499dd4:8"]]
- 00bc9d4c bytes 9637e397
+ 00bcd688 bytes d331e397
- 00bc9ea4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc9ea4 ["INT_ADD", "register:40f0:8", ["const:bc9ea4:8", "const:4:8"]]
- 00bc9ea4 ["CALLIND", null, ["register:0:8"]]
+ 00bcd7e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcd7e0 ["INT_ADD", "register:40f0:8", ["const:bcd7e0:8", "const:4:8"]]
+ 00bcd7e0 ["CALLIND", null, ["register:0:8"]]
- 00bc9ea4 bytes 00013fd6
+ 00bcd7e0 bytes 00013fd6
- 00bc9ec0 ["INT_ADD", "register:40f0:8", ["const:bc9ec0:8", "const:4:8"]]
- 00bc9ec0 ["CALL", null, ["callee:00591b3c:8"]]
+ 00bcd7fc ["INT_ADD", "register:40f0:8", ["const:bcd7fc:8", "const:4:8"]]
+ 00bcd7fc ["CALL", null, ["callee:00591b3c:8"]]
- 00bc9ec0 bytes 9316e797
+ 00bcd7fc bytes d010e797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bfe02c8dc65d247f7586634aca07bf2"></a>

### [`00bca508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md) → [`00bcde44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcde44.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal25AddOnConfigUpdateListenerENSt6__ndk18functionIFvONS0_12ConfigUpdateENS0_17Remote

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eac0.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bcacac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md) [`00bcb2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2e4.md) [`00bcb2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2e8.md)
- 新版 呼出元 1件 [`00c623e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623e0.md) · 呼出先 13件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00bce5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce5e8.md) [`00bcec20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec20.md) [`00bcec24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec24.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bcdffc",
      "incomplete_value": false,
      "site": "00bcdffc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca6c0",
      "incomplete_value": false,
      "site": "00bca6c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:b58:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcdf54",
      "incomplete_value": true,
      "site": "00bcdf64",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:808:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca618",
      "incomplete_value": true,
      "site": "00bca628",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:998:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcdf58",
      "incomplete_value": true,
      "site": "00bcdf64",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:818:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca61c",
      "incomplete_value": true,
      "site": "00bca628",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcdf54",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf58",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf7c",
      "PARAM",
      [
        "storage",
        "002a1c1b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcdf54",
      "READ",
      [
        "storage",
        "01156808",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf58",
      "READ",
      [
        "storage",
        "01156818",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf7c",
      "PARAM",
      [
        "storage",
        "002a289b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bca628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca628) · [`00bca644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca644) · [`00bca65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca65c)
- 新版 [`00bcdf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcde44.md#insn-00bcdf64) · [`00bcdf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcde44.md#insn-00bcdf80) · [`00bcdf98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcde44.md#insn-00bcdf98)

~~~diff
- 00bca628 ["INT_ADD", "register:40f0:8", ["const:bca628:8", "const:4:8"]]
- 00bca628 ["CALL", null, ["callee:0058bc94:8"]]
+ 00bcdf64 ["INT_ADD", "register:40f0:8", ["const:bcdf64:8", "const:4:8"]]
+ 00bcdf64 ["CALL", null, ["callee:0058bc94:8"]]
- 00bca628 bytes 0ffde697
+ 00bcdf64 bytes 4cf7e697
- 00bca644 ["INT_ADD", "register:40f0:8", ["const:bca644:8", "const:4:8"]]
- 00bca644 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcdf80 ["INT_ADD", "register:40f0:8", ["const:bcdf80:8", "const:4:8"]]
+ 00bcdf80 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bca644 bytes 3b470294
+ 00bcdf80 bytes 34470294
- 00bca65c ["INT_ADD", "register:40f0:8", ["const:bca65c:8", "const:4:8"]]
- 00bca65c ["CALL", null, ["callee:00499dd4:8"]]
+ 00bcdf98 ["INT_ADD", "register:40f0:8", ["const:bcdf98:8", "const:4:8"]]
+ 00bcdf98 ["CALL", null, ["callee:00499dd4:8"]]
- 00bca65c bytes 5235e397
+ 00bcdf98 bytes 8f2fe397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc68a2d16c0e37da4974654df0893e64"></a>

### [`00bca7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca7a4.md) → [`00bce0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce0e0.md) _ZN8firebase13remote_config8internal38JniConfigUpdateListener_nativeOnUpdateEP7_JNIEnvP8_jobjectlS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 90.48% / 新版 86.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce110",
      "incomplete_value": true,
      "site": "00bce11c",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:838:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca7d4",
      "incomplete_value": true,
      "site": "00bca7e0",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9c8:8"
              ]
            ]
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
      "00bce110",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce110",
      "READ",
      [
        "storage",
        "01156838",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bca7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca7a4.md#insn-00bca7e0) · [`00bca7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca7a4.md#insn-00bca7d0) · [`00bca7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca7a4.md#insn-00bca7d4)
- 新版 [`00bce11c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce0e0.md#insn-00bce11c) · [`00bce10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce0e0.md#insn-00bce10c) · [`00bce110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce0e0.md#insn-00bce110)

~~~diff
- 00bca7e0 ["INT_ADD", "register:40f0:8", ["const:bca7e0:8", "const:4:8"]]
- 00bca7e0 ["CALL", null, ["callee:00499dd4:8"]]
+ 00bce11c ["INT_ADD", "register:40f0:8", ["const:bce11c:8", "const:4:8"]]
+ 00bce11c ["CALL", null, ["callee:00499dd4:8"]]
- 00bca7e0 bytes f134e397
+ 00bce11c bytes 2e2fe397
- 00bca7d0 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bce10c ["COPY", "register:4040:8", ["const:1156000:8"]]
- 00bca7d0 bytes e82a00b0
+ 00bce10c bytes 482c0090
- 00bca7d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9c8:8"]]
- 00bca7d4 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce110 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:838:8"]]
+ 00bce110 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00bca7d4 bytes 02e544f9
+ 00bce110 bytes 021d44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05a0dda702fb112cda0c236d89015800"></a>

### [`00bca968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md) → [`00bce2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce2a4.md) _ZN8firebase13remote_config8internal37JniConfigUpdateListener_nativeOnErrorEP7_JNIEnvP8_jobjectli

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 66.67% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bca9f0",
      "incomplete_value": true,
      "site": "00bca9f4",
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:fffffffffffffff8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaa30"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00bce36c"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bca9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md#insn-00bca9f4) · [`00bcaa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md#insn-00bcaa30)
- 新版 [`00bce330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce2a4.md#insn-00bce330) · [`00bce36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce2a4.md#insn-00bce36c)

~~~diff
- 00bca9f4 ["INT_ADD", "register:40f0:8", ["const:bca9f4:8", "const:4:8"]]
- 00bca9f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bce330 ["INT_ADD", "register:40f0:8", ["const:bce330:8", "const:4:8"]]
+ 00bce330 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bca9f4 bytes fb390294
+ 00bce330 bytes f4390294
- 00bcaa30 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bcaa30 ["RETURN", null, ["register:0:8"]]
- 00bcaa30 bytes c0035fd6
+ 00bce36c ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00bce36c ["RETURN", null, ["register:0:8"]]
+ 00bce36c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc7165dc902ddcbcc389967c4c450ae6"></a>

### [`00bcaa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md) → [`00bce3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce3d8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compar

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec90.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5ec80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec80.md)
- 新版 呼出元 1件 [`00c625b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c625b0.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md) [`00c625a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c625a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 81.67% / 新版 81.67%

CFGの説明率　旧版 60.00% / 新版 46.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaaa0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaaa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaaa4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bcaaa0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcaaa4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcaaa8",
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
      "00bce3dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bce3e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bce3e4",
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

- 旧版 [`00bcaaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcaaa0) · [`00bcaaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcaaa4) · [`00bcaaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcaaa8)

~~~diff
- 00bcaaa0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00bcaaa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00bcaaa0 bytes f70b00f9
- 00bcaaa4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bcaaa4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bcaaa4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bcaaa4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcaaa4 bytes f65702a9
- 00bcaaa8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bcaaa8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bcaaa8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bcaaa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcaaa8 bytes f44f03a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a8389bb81f535cf5f9c6e88e0183368"></a>

### [`00bcacd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md) → [`00bce614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce614.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_13remote_config10ConfigInfoEZNS0_26CompleteWithResultInternalIS3_EEvRKNS_12Fut

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec00.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62520.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 89.33% / 新版 89.33%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcace8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcace8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bce624"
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
      "unmatched:00bcace8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bce658",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bcadd0"
      ]
    ],
    [
      "unmatched:00bcad3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bce688"
      ]
    ]
  ],
  "added": [
    [
      "00bce624",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bce658",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bce70c"
      ]
    ],
    [
      "00bce678",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bce688"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcace8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcace8) · [`00bcad0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcad0c) · [`00bcad3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcad3c)
- 新版 [`00bce648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce614.md#insn-00bce648)

~~~diff
- 00bcace8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bcace8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bcace8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bcace8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcace8 bytes fd7b04a9
- 00bcad0c ["INT_ADD", "register:40f0:8", ["const:bcad0c:8", "const:4:8"]]
- 00bcad0c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bce648 ["INT_ADD", "register:40f0:8", ["const:bce648:8", "const:4:8"]]
+ 00bce648 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcad0c bytes 09440294
+ 00bce648 bytes 02440294
- 00bcad3c ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 00bcad3c bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a2985ecc28fa9bfd070748c747d56ca"></a>

### [`00bcae04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md) → [`00bce740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce740.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIbZNS0_26CompleteWithResultInternalIbEEvRKNS_12FutureHandleEiPKcRKT_EUlPbE_EEvS5_i

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec10.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62530.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 89.04% / 新版 89.04%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce7ac",
      "incomplete_value": false,
      "site": "00bce7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:d93:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcae70",
      "incomplete_value": false,
      "site": "00bcae74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce800",
      "incomplete_value": true,
      "site": "00bce804",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaf24"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bce784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bcaef4"
      ]
    ],
    [
      "unmatched:00bcae70",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bcaee4",
      "READ",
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
      "00bce784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bce830"
      ]
    ],
    [
      "00bce7ac",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ],
    [
      "00bce820",
      "READ",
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

- 旧版 [`00bcae74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcae74) · [`00bcaec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcaec8) · [`00bcaf24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcaf24)
- 新版 [`00bce7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce740.md#insn-00bce7b0) · [`00bce804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce740.md#insn-00bce804)

~~~diff
- 00bcae74 ["INT_ADD", "register:40f0:8", ["const:bcae74:8", "const:4:8"]]
- 00bcae74 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bce7b0 ["INT_ADD", "register:40f0:8", ["const:bce7b0:8", "const:4:8"]]
+ 00bce7b0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcae74 bytes 2f450294
+ 00bce7b0 bytes 28450294
- 00bcaec8 ["INT_ADD", "register:40f0:8", ["const:bcaec8:8", "const:4:8"]]
- 00bcaec8 ["CALL", null, ["callee:00c5fcc0:8"]]
+ 00bce804 ["INT_ADD", "register:40f0:8", ["const:bce804:8", "const:4:8"]]
+ 00bce804 ["CALL", null, ["callee:00c5fcc0:8"]]
- 00bcaec8 bytes 36450294
+ 00bce804 bytes 2f450294
- 00bcaf24 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bcaf24 ["RETURN", null, ["register:0:8"]]
- 00bcaf24 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fab8402403b3a919dfd242bf224283b"></a>

### [`00bcaf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md) → [`00bce870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce870.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_13remote_config10ConfigInfoEEEvRKNS_12FutureHandleEiP

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec20.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62540.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.85% / 新版 84.85%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaf34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaf34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcaf38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bcaf34",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcaf38",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcaf3c",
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
      "00bce870",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00bce874",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bce878",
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

- 旧版 [`00bcaf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf34) · [`00bcaf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf38) · [`00bcaf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf3c)

~~~diff
- 00bcaf34 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00bcaf34 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00bcaf34 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 00bcaf34 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bcaf34 bytes f85fbca9
- 00bcaf38 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bcaf38 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bcaf38 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bcaf38 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcaf38 bytes f65701a9
- 00bcaf3c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bcaf3c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bcaf3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bcaf3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcaf3c bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-812258e39e88c1266b1c85eb5c027710"></a>

### [`00bcb0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md) → [`00bcea24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea24.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIbEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec30.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)
- 新版 呼出元 1件 [`00c62550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62550.md) · 呼出先 10件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa80.md) [`00c5faa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fab0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.42% / 新版 92.42%

CFGの説明率　旧版 50.00% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcea88",
      "incomplete_value": false,
      "site": "00bcea8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:d93:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb14c",
      "incomplete_value": false,
      "site": "00bcb150",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:c8:8"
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
      "00bcea88",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00bcb1b8",
      "READ",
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
      "00bcea88",
      "PARAM",
      [
        "storage",
        "002a7d93",
        null,
        "string"
      ]
    ],
    [
      "00bceaf4",
      "READ",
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

- 旧版 [`00bcb150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb150) · [`00bcb114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb114) · [`00bcb120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb120)
- 新版 [`00bcea8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea24.md#insn-00bcea8c) · [`00bcea50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea24.md#insn-00bcea50) · [`00bcea5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcea24.md#insn-00bcea5c)

~~~diff
- 00bcb150 ["INT_ADD", "register:40f0:8", ["const:bcb150:8", "const:4:8"]]
- 00bcb150 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcea8c ["INT_ADD", "register:40f0:8", ["const:bcea8c:8", "const:4:8"]]
+ 00bcea8c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcb150 bytes 78440294
+ 00bcea8c bytes 71440294
- 00bcb114 ["INT_ADD", "register:40f0:8", ["const:bcb114:8", "const:4:8"]]
- 00bcb114 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcea50 ["INT_ADD", "register:40f0:8", ["const:bcea50:8", "const:4:8"]]
+ 00bcea50 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcb114 bytes 07430294
+ 00bcea50 bytes 00430294
- 00bcb120 ["INT_ADD", "register:40f0:8", ["const:bcb120:8", "const:4:8"]]
- 00bcb120 ["CALL", null, ["callee:00c5fad0:8"]]
+ 00bcea5c ["INT_ADD", "register:40f0:8", ["const:bcea5c:8", "const:4:8"]]
+ 00bcea5c ["CALL", null, ["callee:00c5fad0:8"]]
- 00bcb120 bytes 24440294
+ 00bcea5c bytes 1d440294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2cf62eb3a864f5b4b659c22def480874"></a>

### [`00bcb1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md) → [`00bceb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bceb2c.md) _ZN8firebase6FutureIbEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ec50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec50.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 1件 [`00c62570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62570.md) · 呼出先 3件 [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5fa40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa40.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 16.67% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcb248"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00bceb84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bceb40",
      "incomplete_value": false,
      "site": "00bceb4c",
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
      "unmatched:00bcb248",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bceb98"
      ]
    ]
  ],
  "added": [
    [
      "00bceb84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bceb98"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md#insn-00bcb210) · [`00bcb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md#insn-00bcb248)
- 新版 [`00bceb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bceb2c.md#insn-00bceb4c) · [`00bceb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bceb2c.md#insn-00bceb84)

~~~diff
- 00bcb210 ["INT_ADD", "register:40f0:8", ["const:bcb210:8", "const:4:8"]]
- 00bcb210 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bceb4c ["INT_ADD", "register:40f0:8", ["const:bceb4c:8", "const:4:8"]]
+ 00bceb4c ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bcb210 bytes 64430294
+ 00bceb4c bytes 5d430294
- 00bcb248 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bcb248 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
- 00bcb248 bytes a00000b4
+ 00bceb84 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bceb84 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bceb84 bytes a00000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ec28b73c866f6c5b44704f2414fd47d"></a>

### [`00bcb2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md) → [`00bcec28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec28.md) FUN_00bcec28

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c670.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`00c5fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbb0.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c5ff90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff90.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcec44",
      "incomplete_value": true,
      "site": "00bcec4c",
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
                "const:1156000:8"
              ],
              [
                "leaf",
                "const:858:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb308",
      "incomplete_value": true,
      "site": "00bcb310",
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
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcec50",
      "incomplete_value": true,
      "site": "00bcec54",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcec60",
      "incomplete_value": false,
      "site": "00bcec64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:89b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb324",
      "incomplete_value": false,
      "site": "00bcb328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:c1b:8"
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
      "unmatched:00bcb308",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00bcb324",
      "PARAM",
      [
        "storage",
        "002a1c1b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcec44",
      "READ",
      [
        "storage",
        "01156858",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcec60",
      "PARAM",
      [
        "storage",
        "002a289b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb310) · [`00bcb318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb318) · [`00bcb328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb328)
- 新版 [`00bcec4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec28.md#insn-00bcec4c) · [`00bcec54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec28.md#insn-00bcec54) · [`00bcec64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcec28.md#insn-00bcec64)

~~~diff
- 00bcb310 ["INT_ADD", "register:40f0:8", ["const:bcb310:8", "const:4:8"]]
- 00bcb310 ["CALL", null, ["callee:0057728c:8"]]
+ 00bcec4c ["INT_ADD", "register:40f0:8", ["const:bcec4c:8", "const:4:8"]]
+ 00bcec4c ["CALL", null, ["callee:0057728c:8"]]
- 00bcb310 bytes 53a7e697
+ 00bcec4c bytes 90a1e697
- 00bcb318 ["INT_ADD", "register:40f0:8", ["const:bcb318:8", "const:4:8"]]
- 00bcb318 ["CALL", null, ["callee:00c5fbb0:8"]]
+ 00bcec54 ["INT_ADD", "register:40f0:8", ["const:bcec54:8", "const:4:8"]]
+ 00bcec54 ["CALL", null, ["callee:00c5fbb0:8"]]
- 00bcb318 bytes de430294
+ 00bcec54 bytes d7430294
- 00bcb328 ["INT_ADD", "register:40f0:8", ["const:bcb328:8", "const:4:8"]]
- 00bcb328 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcec64 ["INT_ADD", "register:40f0:8", ["const:bcec64:8", "const:4:8"]]
+ 00bcec64 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcb328 bytes 02440294
+ 00bcec64 bytes fb430294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53a5dc2b7e95dfded7acf15d028c0b09"></a>

### [`00bcb370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb370.md) → [`00bcecac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcecac.md) _INIT_289

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bc4f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f28.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bc8864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc8/00bc8864.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8d0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bcecc8",
      "incomplete_value": true,
      "site": "00bcecc8",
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
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:9c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb38c",
      "incomplete_value": true,
      "site": "00bcb38c",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ca8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcecc8",
      "incomplete_value": true,
      "site": "00bceccc",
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
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb38c",
      "incomplete_value": true,
      "site": "00bcb390",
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
            "const:4:8"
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
      "00bcecbc",
      "READ",
      [
        "storage",
        "00c9cca8",
        null,
        "pointer"
      ]
    ],
    [
      "00bcecc8",
      "WRITE",
      [
        "storage",
        "011279f8",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bcecc8",
      "PARAM",
      [
        "storage",
        "011279fc",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcecbc",
      "READ",
      [
        "storage",
        "00ca09c8",
        null,
        "pointer"
      ]
    ],
    [
      "00bcecc8",
      "WRITE",
      [
        "storage",
        "01156868",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bcecc8",
      "PARAM",
      [
        "storage",
        "0115686c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb370.md#insn-00bcb390) · [`00bcb37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb370.md#insn-00bcb37c) · [`00bcb380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb370.md#insn-00bcb380)
- 新版 [`00bceccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcecac.md#insn-00bceccc) · [`00bcecb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcecac.md#insn-00bcecb8) · [`00bcecbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcecac.md#insn-00bcecbc)

~~~diff
- 00bcb390 ["INT_ADD", "register:40f0:8", ["const:bcb390:8", "const:4:8"]]
- 00bcb390 ["CALL", null, ["callee:00c5f8d0:8"]]
+ 00bceccc ["INT_ADD", "register:40f0:8", ["const:bceccc:8", "const:4:8"]]
+ 00bceccc ["CALL", null, ["callee:00c5f8d0:8"]]
- 00bcb390 bytes 08430294
+ 00bceccc bytes 01430294
- 00bcb37c ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00bcecb8 ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00bcb37c bytes 930600b0
+ 00bcecb8 bytes 930600d0
- 00bcb380 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
- 00bcb380 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcecbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
+ 00bcecbc ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcb380 bytes 735646f9
+ 00bcecbc bytes 73e644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9477ebb82f654b8a312d4ce0ec938ce"></a>

### [`00bcb7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md) → [`00bcf134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf134.md) _ZN8firebase4auth4Auth7GetAuthEPNS_3AppEPNS_10InitResultE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bcf0.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)
- 新版 呼出元 1件 [`00c5f610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f610.md) · 呼出先 8件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md) [`00c60230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60230.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.17% / 新版 99.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bcf180",
      "incomplete_value": true,
      "site": "00bcf180",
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
      "definition_site": "00bcb844",
      "incomplete_value": true,
      "site": "00bcb844",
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
      "definition_site": "00bcf160",
      "incomplete_value": true,
      "site": "00bcf164",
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
      "definition_site": "00bcb824",
      "incomplete_value": true,
      "site": "00bcb828",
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
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcf228",
      "incomplete_value": false,
      "site": "00bcf234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:fd5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb8ec",
      "incomplete_value": false,
      "site": "00bcb8f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:334:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcf150",
      "READ",
      [
        "storage",
        "00c9ccd0",
        null,
        "pointer"
      ]
    ],
    [
      "00bcf15c",
      "READ",
      [
        "storage",
        "01127a60",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "00bcf168",
      "READ",
      [
        "storage",
        "01127a60",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcf150",
      "READ",
      [
        "storage",
        "00ca09f0",
        null,
        "pointer"
      ]
    ],
    [
      "00bcf15c",
      "READ",
      [
        "storage",
        "011568d0",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "00bcf168",
      "READ",
      [
        "storage",
        "011568d0",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb828) · [`00bcb8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb8f8) · [`00bcb810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb810)
- 新版 [`00bcf164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf134.md#insn-00bcf164) · [`00bcf234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf134.md#insn-00bcf234) · [`00bcf14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf134.md#insn-00bcf14c)

~~~diff
- 00bcb828 ["INT_ADD", "register:40f0:8", ["const:bcb828:8", "const:4:8"]]
- 00bcb828 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcf164 ["INT_ADD", "register:40f0:8", ["const:bcf164:8", "const:4:8"]]
+ 00bcf164 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcb828 bytes 42410294
+ 00bcf164 bytes 3b410294
- 00bcb8f8 ["INT_ADD", "register:40f0:8", ["const:bcb8f8:8", "const:4:8"]]
- 00bcb8f8 ["CALL", null, ["callee:00c5fd80:8"]]
+ 00bcf234 ["INT_ADD", "register:40f0:8", ["const:bcf234:8", "const:4:8"]]
+ 00bcf234 ["CALL", null, ["callee:00c5fd80:8"]]
- 00bcb8f8 bytes da420294
+ 00bcf234 bytes d3420294
- 00bcb810 ["COPY", "register:40a8:8", ["const:c9c000:8"]]
+ 00bcf14c ["COPY", "register:40a8:8", ["const:ca0000:8"]]
- 00bcb810 bytes 950600b0
+ 00bcf14c bytes 950600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2c4d40bddb03caa78b89e03a7b706d7"></a>

### [`00bcbaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md) → [`00bcf3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf3e0.md) _ZN8firebase4auth4AuthC1EPNS_3AppEPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5edc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edc0.md) · 呼出先 10件 [`00bcd0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0c0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md)
- 新版 呼出元 1件 [`00c626e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c626e0.md) · 呼出先 10件 [`00bd09fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd09fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f840.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcf430",
      "incomplete_value": false,
      "site": "00bcf434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:1b9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcbaf4",
      "incomplete_value": false,
      "site": "00bcbaf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:502:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcf454",
      "incomplete_value": false,
      "site": "00bcf460",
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
            "const:e09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcbb18",
      "incomplete_value": false,
      "site": "00bcbb24",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcf4b8",
      "incomplete_value": false,
      "site": "00bcf4c0",
      "value": [
        "leaf",
        "const:bd09fc:8"
      ]
    },
    "old": {
      "definition_site": "00bcbb7c",
      "incomplete_value": false,
      "site": "00bcbb84",
      "value": [
        "leaf",
        "const:bcd0c0:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcf430",
      "PARAM",
      [
        "storage",
        "002af502",
        null,
        "string"
      ]
    ],
    [
      "00bcf454",
      "PARAM",
      [
        "storage",
        "002bc0f6",
        null,
        null
      ]
    ],
    [
      "00bcf4b8",
      "PARAM",
      [
        "storage",
        "00bcd0c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcf430",
      "PARAM",
      [
        "storage",
        "002b01b9",
        null,
        "string"
      ]
    ],
    [
      "00bcf454",
      "PARAM",
      [
        "storage",
        "002bce09",
        null,
        null
      ]
    ],
    [
      "00bcf4b8",
      "PARAM",
      [
        "storage",
        "00bd09fc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbaf8) · [`00bcbb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbb24) · [`00bcbb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbb84)
- 新版 [`00bcf434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf3e0.md#insn-00bcf434) · [`00bcf460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf3e0.md#insn-00bcf460) · [`00bcf4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf3e0.md#insn-00bcf4c0)

~~~diff
- 00bcbaf8 ["INT_ADD", "register:40f0:8", ["const:bcbaf8:8", "const:4:8"]]
- 00bcbaf8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcf434 ["INT_ADD", "register:40f0:8", ["const:bcf434:8", "const:4:8"]]
+ 00bcf434 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcbaf8 bytes 0e420294
+ 00bcf434 bytes 07420294
- 00bcbb24 ["INT_ADD", "register:40f0:8", ["const:bcbb24:8", "const:4:8"]]
- 00bcbb24 ["CALL", null, ["callee:00c609b0:8"]]
+ 00bcf460 ["INT_ADD", "register:40f0:8", ["const:bcf460:8", "const:4:8"]]
+ 00bcf460 ["CALL", null, ["callee:00c609b0:8"]]
- 00bcbb24 bytes 5b450294
+ 00bcf460 bytes 54450294
- 00bcbb84 ["INT_ADD", "register:40f0:8", ["const:bcbb84:8", "const:4:8"]]
- 00bcbb84 ["CALL", null, ["callee:00c5f850:8"]]
+ 00bcf4c0 ["INT_ADD", "register:40f0:8", ["const:bcf4c0:8", "const:4:8"]]
+ 00bcf4c0 ["CALL", null, ["callee:00c5f850:8"]]
- 00bcbb84 bytes eb400294
+ 00bcf4c0 bytes e4400294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-837c0678cd487654958425c9c6476de0"></a>

### [`00bcbd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbd50.md) → [`00bcf68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf68c.md) _ZN8firebase4auth4Auth14DeleteInternalEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed60.md) · 呼出先 14件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c62680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62680.md) · 呼出先 14件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f840.md) [`00c5f860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f860.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 78.10% / 新版 78.10%

CFGの説明率　旧版 53.85% / 新版 45.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbde8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbe08"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbe4c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcf6a0",
      "READ",
      [
        "storage",
        "00c9ccd0",
        null,
        "pointer"
      ]
    ],
    [
      "00bcf6a8",
      "READ",
      [
        "storage",
        "01127a60",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "unmatched:00bcbdd8",
      "READ",
      [
        "storage",
        "00c9ccd8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bcf6a0",
      "READ",
      [
        "storage",
        "00ca09f0",
        null,
        "pointer"
      ]
    ],
    [
      "00bcf6a8",
      "READ",
      [
        "storage",
        "011568d0",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "00bcf714",
      "READ",
      [
        "storage",
        "00ca09f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcbd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbd50.md#insn-00bcbd74) · [`00bcbde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbd50.md#insn-00bcbde8) · [`00bcbe08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbd50.md#insn-00bcbe08)
- 新版 [`00bcf6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf68c.md#insn-00bcf6b0)

~~~diff
- 00bcbd74 ["INT_ADD", "register:40f0:8", ["const:bcbd74:8", "const:4:8"]]
- 00bcbd74 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcf6b0 ["INT_ADD", "register:40f0:8", ["const:bcf6b0:8", "const:4:8"]]
+ 00bcf6b0 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcbd74 bytes ef3f0294
+ 00bcf6b0 bytes e83f0294
- 00bcbde8 ["CBRANCH", null, ["local:b23:8", "register:101:1"]]
- 00bcbde8 bytes 80070054
- 00bcbe08 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00bcbe08 bytes 60020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3e048f139df89aa4db6ad344efd9b97"></a>

### [`00bcbfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md) → [`00bcf8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf8e8.md) _ZN8firebase4auth8AuthDataD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ede0.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecd0.md)
- 新版 呼出元 1件 [`00c62700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62700.md) · 呼出先 8件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6a0.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md) [`00c5f8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8a0.md) [`00c625f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c625f0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 42.11% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbfac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbfac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcbfb0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bcbfac",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcbfb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcc048",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcf990"
      ]
    ]
  ],
  "added": [
    [
      "00bcf8e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bcf8ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00bcf984",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcf990"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcbfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcbfac) · [`00bcbfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcbfb0) · [`00bcc020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcc020)
- 新版 [`00bcf95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf8e8.md#insn-00bcf95c)

~~~diff
- 00bcbfac ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bcbfac ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bcbfac ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00bcbfac ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bcbfac bytes f44fbea9
- 00bcbfb0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bcbfb0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bcbfb0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bcbfb0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcbfb0 bytes fd7b01a9
- 00bcc020 ["INT_ADD", "register:40f0:8", ["const:bcc020:8", "const:4:8"]]
- 00bcc020 ["CALL", null, ["callee:00c5f6f0:8"]]
+ 00bcf95c ["INT_ADD", "register:40f0:8", ["const:bcf95c:8", "const:4:8"]]
+ 00bcf95c ["CALL", null, ["callee:00c5f6f0:8"]]
- 00bcc020 bytes 6c3f0294
+ 00bcf95c bytes 653f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5266ea35425d4a2fb37836a05c4b1f5"></a>

### [`00bcc110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md) → [`00bcfa4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa4c.md) _ZN8firebase4auth4Auth3appEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5edb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edb0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c626d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c626d0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcfa68",
      "incomplete_value": false,
      "site": "00bcfa6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:3ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc12c",
      "incomplete_value": false,
      "site": "00bcc130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:6f8:8"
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
      "00bcfa68",
      "PARAM",
      [
        "storage",
        "002b16f8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcfa68",
      "PARAM",
      [
        "storage",
        "002b23ba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md#insn-00bcc130) · [`00bcc128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md#insn-00bcc128) · [`00bcc12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md#insn-00bcc12c)
- 新版 [`00bcfa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa4c.md#insn-00bcfa6c) · [`00bcfa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa4c.md#insn-00bcfa64) · [`00bcfa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa4c.md#insn-00bcfa68)

~~~diff
- 00bcc130 ["INT_ADD", "register:40f0:8", ["const:bcc130:8", "const:4:8"]]
- 00bcc130 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcfa6c ["INT_ADD", "register:40f0:8", ["const:bcfa6c:8", "const:4:8"]]
+ 00bcfa6c ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcc130 bytes 80400294
+ 00bcfa6c bytes 79400294
- 00bcc128 ["COPY", "register:4000:8", ["const:2b1000:8"]]
+ 00bcfa64 ["COPY", "register:4000:8", ["const:2b2000:8"]]
- 00bcc128 bytes 20b7ffb0
+ 00bcfa64 bytes 00b7fff0
- 00bcc12c ["COPY", "tmp:0:8", ["const:6f8:8"]]
- 00bcc12c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcc12c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcc12c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcfa68 ["COPY", "tmp:0:8", ["const:3ba:8"]]
+ 00bcfa68 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcfa68 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcfa68 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcc12c bytes 00e01b91
+ 00bcfa68 bytes 00e80e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-006eacdff5204264601d3b9b78203dbd"></a>

### [`00bcc148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md) → [`00bcfa84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa84.md) _ZN8firebase4auth4Auth20AddAuthStateListenerEPNS0_17AuthStateListenerE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ee20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee20.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c62740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62740.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.08% / 新版 99.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcfbfc",
      "incomplete_value": false,
      "site": "00bcfc00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:966:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc2c0",
      "incomplete_value": false,
      "site": "00bcc2c4",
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
            "const:c53:8"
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
      "00bcfbfc",
      "PARAM",
      [
        "storage",
        "002b8c53",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcfbfc",
      "PARAM",
      [
        "storage",
        "002b9966",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc2c4) · [`00bcc184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc184) · [`00bcc208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc208)
- 新版 [`00bcfc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa84.md#insn-00bcfc00) · [`00bcfac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa84.md#insn-00bcfac0) · [`00bcfb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa84.md#insn-00bcfb44)

~~~diff
- 00bcc2c4 ["INT_ADD", "register:40f0:8", ["const:bcc2c4:8", "const:4:8"]]
- 00bcc2c4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00bcfc00 ["INT_ADD", "register:40f0:8", ["const:bcfc00:8", "const:4:8"]]
+ 00bcfc00 ["CALL", null, ["callee:00c5fc50:8"]]
- 00bcc2c4 bytes 1b400294
+ 00bcfc00 bytes 14400294
- 00bcc184 ["INT_ADD", "register:40f0:8", ["const:bcc184:8", "const:4:8"]]
- 00bcc184 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcfac0 ["INT_ADD", "register:40f0:8", ["const:bcfac0:8", "const:4:8"]]
+ 00bcfac0 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcc184 bytes eb3e0294
+ 00bcfac0 bytes e43e0294
- 00bcc208 ["INT_ADD", "register:40f0:8", ["const:bcc208:8", "const:4:8"]]
- 00bcc208 ["CALL", null, ["callee:00c62740:8"]]
+ 00bcfb44 ["INT_ADD", "register:40f0:8", ["const:bcfb44:8", "const:4:8"]]
+ 00bcfb44 ["CALL", null, ["callee:00c62740:8"]]
- 00bcc208 bytes 064b0294
+ 00bcfb44 bytes ff4a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31fdcad38e6b1c8eed60e992ca6d91a8"></a>

### [`00bcc318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md) → [`00bcfc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfc54.md) _ZN8firebase4auth4Auth18AddIdTokenListenerEPNS0_15IdTokenListenerE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ed10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed10.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md) [`00c62630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62630.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.08% / 新版 81.08%

CFGの説明率　旧版 24.19% / 新版 28.30%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 2件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcc44c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00bcfd88"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcc3b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcfcc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bcc3b8"
      ]
    ],
    [
      "00bcfcdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bcc3b8"
      ]
    ],
    [
      "unmatched:00bcc3b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcfce0"
      ]
    ]
  ],
  "added": [
    [
      "00bcfcc0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcfcf4"
      ]
    ],
    [
      "00bcfcdc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcfcf4"
      ]
    ],
    [
      "00bcfcf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bcfce0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc354) · [`00bcc3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc3b4) · [`00bcc3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc3c0)
- 新版 [`00bcfc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfc54.md#insn-00bcfc90)

~~~diff
- 00bcc354 ["INT_ADD", "register:40f0:8", ["const:bcc354:8", "const:4:8"]]
- 00bcc354 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcfc90 ["INT_ADD", "register:40f0:8", ["const:bcfc90:8", "const:4:8"]]
+ 00bcfc90 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcc354 bytes 773e0294
+ 00bcfc90 bytes 703e0294
- 00bcc3b4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00bcc3b4 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00bcc3b4 bytes 81ffff54
- 00bcc3c0 ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
- 00bcc3c0 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df856fb49504645b33360b732c16a1d1"></a>

### [`00bcc868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md) → [`00bd01a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd01a4.md) _ZN8firebase4auth24NotifyAuthStateListenersEPNS0_8AuthDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ed40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed40.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c62660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62660.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 71.43% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd01f4",
      "incomplete_value": false,
      "site": "00bd01f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2be000:8"
          ],
          [
            "leaf",
            "const:1c2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc8b8",
      "incomplete_value": false,
      "site": "00bcc8bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:420:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bcc8d0",
      "incomplete_value": true,
      "site": "00bcc8d8",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bcc8dc",
      "incomplete_value": true,
      "site": "00bcc8e0",
      "value": [
        "live",
        "register:4098:8"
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
      "00bd01f4",
      "PARAM",
      [
        "storage",
        "002bd420",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd01f4",
      "PARAM",
      [
        "storage",
        "002be1c2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc8bc) · [`00bcc8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc8d8) · [`00bcc8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc8e0)
- 新版 [`00bd01f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd01a4.md#insn-00bd01f8) · [`00bd0214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd01a4.md#insn-00bd0214) · [`00bd021c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd01a4.md#insn-00bd021c)

~~~diff
- 00bcc8bc ["INT_ADD", "register:40f0:8", ["const:bcc8bc:8", "const:4:8"]]
- 00bcc8bc ["CALL", null, ["callee:00c5fd80:8"]]
+ 00bd01f8 ["INT_ADD", "register:40f0:8", ["const:bd01f8:8", "const:4:8"]]
+ 00bd01f8 ["CALL", null, ["callee:00c5fd80:8"]]
- 00bcc8bc bytes e93e0294
+ 00bd01f8 bytes e23e0294
- 00bcc8d8 ["INT_ADD", "register:40f0:8", ["const:bcc8d8:8", "const:4:8"]]
- 00bcc8d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bd0214 ["INT_ADD", "register:40f0:8", ["const:bd0214:8", "const:4:8"]]
+ 00bd0214 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bcc8d8 bytes 42320294
+ 00bd0214 bytes 3b320294
- 00bcc8e0 ["INT_ADD", "register:40f0:8", ["const:bcc8e0:8", "const:4:8"]]
- 00bcc8e0 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bd021c ["INT_ADD", "register:40f0:8", ["const:bd021c:8", "const:4:8"]]
+ 00bd021c ["CALL", null, ["callee:00c5f660:8"]]
- 00bcc8e0 bytes 183d0294
+ 00bd021c bytes 113d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae23a0ef3e0fbad26d544c63c56a1a41"></a>

### [`00bcc9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md) → [`00bd030c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd030c.md) _ZNSt6__ndk16vectorIPN8firebase4auth17AuthStateListenerENS_9allocatorIS4_EEEC2ERKS7_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee30.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)
- 新版 呼出元 1件 [`00c62750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62750.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcc9d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcc9d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcc9d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bcc9d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcc9d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcc9d8",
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
      "00bd030c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd0310",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd0314",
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

- 旧版 [`00bcc9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcc9d0) · [`00bcc9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcc9d4) · [`00bcc9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcc9d8)

~~~diff
- 00bcc9d0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bcc9d0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bcc9d0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00bcc9d0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00bcc9d0 bytes f657bda9
- 00bcc9d4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bcc9d4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bcc9d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00bcc9d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcc9d4 bytes f44f01a9
- 00bcc9d8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bcc9d8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bcc9d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bcc9d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcc9d8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6b660725d18ed5e32e670c9f9c8e140"></a>

### [`00bcca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md) → [`00bd03cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd03cc.md) _ZN8firebase4auth22NotifyIdTokenListenersEPNS0_8AuthDataE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed20.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c62640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62640.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 82.14% / 新版 76.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcca94"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcca94"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00bcca98"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00bcca94",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcca98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00bcca9c",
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
      "00bd03d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00bd03d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00bd03d8",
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

- 旧版 [`00bcca94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bcca94) · [`00bcca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bcca98) · [`00bcca9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bcca9c)

~~~diff
- 00bcca94 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00bcca94 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00bcca94 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00bcca94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcca94 bytes f65702a9
- 00bcca98 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00bcca98 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00bcca98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00bcca98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcca98 bytes f44f03a9
- 00bcca9c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00bcca9c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00bcca9c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00bcca9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00bcca9c bytes fd7b04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-877d85ce27e94d36d5cb8420c9851ba0"></a>

### [`00bccca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccca0.md) → [`00bd05dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05dc.md) FUN_00bd05dc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccca0.md#insn-00bccca8)
- 新版 [`00bd05e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05dc.md#insn-00bd05e4)

~~~diff
- 00bccca8 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 00bccca8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00bd05e4 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
+ 00bd05e4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00bccca8 bytes 600000b4
+ 00bd05e4 bytes 600000b4
~~~


<a id="compare-399f95c8367138aef979ea2457ea704c"></a>

### [`00bcccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md) → [`00bd05f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05f4.md) _ZNK8firebase4auth4Auth32FetchProvidersForEmailLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0638",
      "incomplete_value": true,
      "site": "00bd063c",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "old": {
      "definition_site": "00bcccfc",
      "incomplete_value": true,
      "site": "00bccd00",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bccd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bccd00) · [`00bcccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bcccd8) · [`00bccce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bccce4)
- 新版 [`00bd063c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05f4.md#insn-00bd063c) · [`00bd0614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05f4.md#insn-00bd0614) · [`00bd0620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd05f4.md#insn-00bd0620)

~~~diff
- 00bccd00 ["INT_ADD", "register:40f0:8", ["const:bccd00:8", "const:4:8"]]
- 00bccd00 ["CALL", null, ["callee:00c5fa60:8"]]
+ 00bd063c ["INT_ADD", "register:40f0:8", ["const:bd063c:8", "const:4:8"]]
+ 00bd063c ["CALL", null, ["callee:00c5fa60:8"]]
- 00bccd00 bytes 103d0294
+ 00bd063c bytes 093d0294
- 00bcccd8 ["INT_ADD", "register:40f0:8", ["const:bcccd8:8", "const:4:8"]]
- 00bcccd8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd0614 ["INT_ADD", "register:40f0:8", ["const:bd0614:8", "const:4:8"]]
+ 00bd0614 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcccd8 bytes 163c0294
+ 00bd0614 bytes 0f3c0294
- 00bccce4 ["INT_ADD", "register:40f0:8", ["const:bccce4:8", "const:4:8"]]
- 00bccce4 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bd0620 ["INT_ADD", "register:40f0:8", ["const:bd0620:8", "const:4:8"]]
+ 00bd0620 ["CALL", null, ["callee:00c5f660:8"]]
- 00bccce4 bytes 173c0294
+ 00bd0620 bytes 103c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-132222a1c370716a87a052b23db252c2"></a>

### [`00bcce68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md) → [`00bd07a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd07a4.md) _ZNK8firebase4auth4Auth45SignInAndRetrieveDataWithCredentialLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd07e8",
      "incomplete_value": true,
      "site": "00bd07ec",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd07f4",
      "incomplete_value": true,
      "site": "00bd07f8",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd07f0",
      "incomplete_value": true,
      "site": "00bd07f8",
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
            "const:c0:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 4,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bcceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bcceb0) · [`00bccebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bccebc) · [`00bcce88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bcce88)
- 新版 [`00bd07ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd07a4.md#insn-00bd07ec) · [`00bd07f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd07a4.md#insn-00bd07f8) · [`00bd07c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd07a4.md#insn-00bd07c4)

~~~diff
- 00bcceb0 ["INT_ADD", "register:40f0:8", ["const:bcceb0:8", "const:4:8"]]
- 00bcceb0 ["CALL", null, ["callee:00c5fa60:8"]]
+ 00bd07ec ["INT_ADD", "register:40f0:8", ["const:bd07ec:8", "const:4:8"]]
+ 00bd07ec ["CALL", null, ["callee:00c5fa60:8"]]
- 00bcceb0 bytes a43c0294
+ 00bd07ec bytes 9d3c0294
- 00bccebc ["INT_ADD", "register:40f0:8", ["const:bccebc:8", "const:4:8"]]
- 00bccebc ["CALL", null, ["callee:00c5f9a0:8"]]
+ 00bd07f8 ["INT_ADD", "register:40f0:8", ["const:bd07f8:8", "const:4:8"]]
+ 00bd07f8 ["CALL", null, ["callee:00c5f9a0:8"]]
- 00bccebc bytes 713c0294
+ 00bd07f8 bytes 6a3c0294
- 00bcce88 ["INT_ADD", "register:40f0:8", ["const:bcce88:8", "const:4:8"]]
- 00bcce88 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd07c4 ["INT_ADD", "register:40f0:8", ["const:bd07c4:8", "const:4:8"]]
+ 00bd07c4 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcce88 bytes aa3b0294
+ 00bd07c4 bytes a33b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5396985eb615d6cb59ef52a1f2335bbc"></a>

### [`00bccef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md) → [`00bd0834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0834.md) _ZNK8firebase4auth4Auth27SignInAnonymouslyLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, local_def_use, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0850",
      "incomplete_value": true,
      "site": "00bd0854",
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
              [
                "live",
                "register:4000:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bccf14",
      "incomplete_value": true,
      "site": "00bccf18",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0878",
      "incomplete_value": true,
      "site": "00bd087c",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bccf3c",
      "incomplete_value": true,
      "site": "00bccf40",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00bccf48",
      "incomplete_value": true,
      "site": "00bccf4c",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bccf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf18) · [`00bccf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf40) · [`00bccf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf4c)
- 新版 [`00bd0854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0834.md#insn-00bd0854) · [`00bd087c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0834.md#insn-00bd087c) · [`00bd0888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0834.md#insn-00bd0888)

~~~diff
- 00bccf18 ["INT_ADD", "register:40f0:8", ["const:bccf18:8", "const:4:8"]]
- 00bccf18 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd0854 ["INT_ADD", "register:40f0:8", ["const:bd0854:8", "const:4:8"]]
+ 00bd0854 ["CALL", null, ["callee:00c5f650:8"]]
- 00bccf18 bytes 863b0294
+ 00bd0854 bytes 7f3b0294
- 00bccf40 ["INT_ADD", "register:40f0:8", ["const:bccf40:8", "const:4:8"]]
- 00bccf40 ["CALL", null, ["callee:00c5fa60:8"]]
+ 00bd087c ["INT_ADD", "register:40f0:8", ["const:bd087c:8", "const:4:8"]]
+ 00bd087c ["CALL", null, ["callee:00c5fa60:8"]]
- 00bccf40 bytes 803c0294
+ 00bd087c bytes 793c0294
- 00bccf4c ["INT_ADD", "register:40f0:8", ["const:bccf4c:8", "const:4:8"]]
- 00bccf4c ["CALL", null, ["callee:00c5f9a0:8"]]
+ 00bd0888 ["INT_ADD", "register:40f0:8", ["const:bd0888:8", "const:4:8"]]
+ 00bd0888 ["CALL", null, ["callee:00c5f9a0:8"]]
- 00bccf4c bytes 4d3c0294
+ 00bd0888 bytes 463c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22a0c6e6a5b71f680fc73591fa11ebc1"></a>

### [`00bccf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md) → [`00bd08c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd08c4.md) _ZNK8firebase4auth4Auth36SignInWithEmailAndPasswordLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd08e0",
      "incomplete_value": true,
      "site": "00bd08e4",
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
              [
                "live",
                "register:4000:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd08ec",
      "incomplete_value": true,
      "site": "00bd08f0",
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

- 旧版 [`00bccfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfa8) · [`00bccfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfb4) · [`00bccfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfc0)
- 新版 [`00bd08e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd08c4.md#insn-00bd08e4) · [`00bd08f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd08c4.md#insn-00bd08f0) · [`00bd08fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd08c4.md#insn-00bd08fc)

~~~diff
- 00bccfa8 ["INT_ADD", "register:40f0:8", ["const:bccfa8:8", "const:4:8"]]
- 00bccfa8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd08e4 ["INT_ADD", "register:40f0:8", ["const:bd08e4:8", "const:4:8"]]
+ 00bd08e4 ["CALL", null, ["callee:00c5f650:8"]]
- 00bccfa8 bytes 623b0294
+ 00bd08e4 bytes 5b3b0294
- 00bccfb4 ["INT_ADD", "register:40f0:8", ["const:bccfb4:8", "const:4:8"]]
- 00bccfb4 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bd08f0 ["INT_ADD", "register:40f0:8", ["const:bd08f0:8", "const:4:8"]]
+ 00bd08f0 ["CALL", null, ["callee:00c5f660:8"]]
- 00bccfb4 bytes 633b0294
+ 00bd08f0 bytes 5c3b0294
- 00bccfc0 ["INT_ADD", "register:40f0:8", ["const:bccfc0:8", "const:4:8"]]
- 00bccfc0 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bd08fc ["INT_ADD", "register:40f0:8", ["const:bd08fc:8", "const:4:8"]]
+ 00bd08fc ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bccfc0 bytes f83b0294
+ 00bd08fc bytes f13b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cfa5cee61cd57f7899e61cf45b3900f"></a>

### [`00bcd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md) → [`00bd0954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0954.md) _ZNK8firebase4auth4Auth40CreateUserWithEmailAndPasswordLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0970",
      "incomplete_value": true,
      "site": "00bd0974",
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
              [
                "live",
                "register:4000:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd034",
      "incomplete_value": true,
      "site": "00bcd038",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd09a4",
      "incomplete_value": true,
      "site": "00bd09a8",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd09a0",
      "incomplete_value": true,
      "site": "00bd09a8",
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
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 4,
    "slot": 2
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd038) · [`00bcd06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd06c) · [`00bcd07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd07c)
- 新版 [`00bd0974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0954.md#insn-00bd0974) · [`00bd09a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0954.md#insn-00bd09a8)

~~~diff
- 00bcd038 ["INT_ADD", "register:40f0:8", ["const:bcd038:8", "const:4:8"]]
- 00bcd038 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd0974 ["INT_ADD", "register:40f0:8", ["const:bd0974:8", "const:4:8"]]
+ 00bd0974 ["CALL", null, ["callee:00c5f650:8"]]
- 00bcd038 bytes 3e3b0294
+ 00bd0974 bytes 373b0294
- 00bcd06c ["INT_ADD", "register:40f0:8", ["const:bcd06c:8", "const:4:8"]]
- 00bcd06c ["CALL", null, ["callee:00c5f9a0:8"]]
+ 00bd09a8 ["INT_ADD", "register:40f0:8", ["const:bd09a8:8", "const:4:8"]]
+ 00bd09a8 ["CALL", null, ["callee:00c5f9a0:8"]]
- 00bcd06c bytes 053c0294
+ 00bd09a8 bytes fe3b0294
- 00bcd07c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00bcd07c ["RETURN", null, ["register:0:8"]]
- 00bcd07c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。


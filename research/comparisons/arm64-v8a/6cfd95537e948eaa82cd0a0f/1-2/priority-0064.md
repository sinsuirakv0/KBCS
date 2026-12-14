# v16.0.4 → v16.1.0 · 最優先の変更候補 (64)

[一覧の目次](README.md)

<a id="compare-fc7aea9337b7898b8aa1a839691d6d09"></a>

### [`00b49278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49278.md) → [`00b4cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cbb4.md) _ZN8firebase4util13boolean_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b492a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4cbe4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4cbc8",
      "incomplete_value": true,
      "site": "00b4cbc8",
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
      "definition_site": "00b4928c",
      "incomplete_value": true,
      "site": "00b4928c",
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
      "00b4cbc4",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cbc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b492ac"
      ]
    ],
    [
      "unmatched:00b49298",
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
      "00b4cbc4",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cbc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4cbe8"
      ]
    ],
    [
      "00b4cbd4",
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

- 旧版 [`00b492a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49278.md#insn-00b492a0) · [`00b492a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49278.md#insn-00b492a8) · [`00b492b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49278.md#insn-00b492b8)

~~~diff
- 00b492a0 ["INT_ADD", "register:40f0:8", ["const:b492a0:8", "const:4:8"]]
- 00b492a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b492a0 bytes e84b0494
- 00b492a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
- 00b492a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b492a8 bytes 60e205f9
- 00b492b8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b492b8 ["RETURN", null, ["register:0:8"]]
- 00b492b8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4267d9a1f585f4d632dad903741315d3"></a>

### [`00b492bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md) → [`00b4cbf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cbf8.md) _ZN8firebase4util13boolean_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cc28",
      "incomplete_value": true,
      "site": "00b4cc28",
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
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b492ec",
      "incomplete_value": true,
      "site": "00b492ec",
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
            "const:bc0:8"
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
      "definition_site": "00b4cc0c",
      "incomplete_value": true,
      "site": "00b4cc0c",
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
      "definition_site": "00b492d0",
      "incomplete_value": true,
      "site": "00b492d0",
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
      "definition_site": "00b4cc14",
      "incomplete_value": false,
      "site": "00b4cc20",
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
            "const:cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b492d8",
      "incomplete_value": false,
      "site": "00b492e4",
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
            "const:46d:8"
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
      "00b4cc08",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cc14",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b4cc28",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cc08",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cc14",
      "PARAM",
      [
        "storage",
        "002a90cc",
        null,
        "string"
      ]
    ],
    [
      "00b4cc28",
      "WRITE",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b492e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492e4) · [`00b492ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492ec) · [`00b492c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492c8)
- 新版 [`00b4cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cbf8.md#insn-00b4cc20) · [`00b4cc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cbf8.md#insn-00b4cc28) · [`00b4cc04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cbf8.md#insn-00b4cc04)

~~~diff
- 00b492e4 ["INT_ADD", "register:40f0:8", ["const:b492e4:8", "const:4:8"]]
- 00b492e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cc20 ["INT_ADD", "register:40f0:8", ["const:b4cc20:8", "const:4:8"]]
+ 00b4cc20 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b492e4 bytes d74b0494
+ 00b4cc20 bytes d04b0494
- 00b492ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
- 00b492ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cc28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a30:8"]]
+ 00b4cc28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b492ec bytes 60e205f9
+ 00b4cc28 bytes 601a05f9
- 00b492c8 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4cc04 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b492c8 bytes f32e00b0
+ 00b4cc04 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d8d44d8c3f0027487ca30f9fbc2067a"></a>

### [`00b4930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md) → [`00b4cc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cc48.md) _ZN8firebase4util13boolean_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ccd0",
      "incomplete_value": true,
      "site": "00b4ccd0",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49394",
      "incomplete_value": true,
      "site": "00b49394",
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
            "const:bc8:8"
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
      "definition_site": "00b4cc7c",
      "incomplete_value": true,
      "site": "00b4cc88",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:a30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49340",
      "incomplete_value": true,
      "site": "00b4934c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:bc0:8"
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
      "00b4cc5c",
      "READ",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cc7c",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ccd0",
      "WRITE",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4cc5c",
      "READ",
      [
        "storage",
        "01155a38",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cc7c",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ccd0",
      "WRITE",
      [
        "storage",
        "01155a38",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b4934c) · [`00b49394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b49394) · [`00b4931c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b4931c)
- 新版 [`00b4cc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cc48.md#insn-00b4cc88) · [`00b4ccd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cc48.md#insn-00b4ccd0) · [`00b4cc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cc48.md#insn-00b4cc58)

~~~diff
- 00b4934c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4934c ["INT_ADD", "register:40f0:8", ["const:b4934c:8", "const:4:8"]]
- 00b4934c ["CALLIND", null, ["register:0:8"]]
+ 00b4cc88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4cc88 ["INT_ADD", "register:40f0:8", ["const:b4cc88:8", "const:4:8"]]
+ 00b4cc88 ["CALLIND", null, ["register:0:8"]]
- 00b4934c bytes 00013fd6
+ 00b4cc88 bytes 00013fd6
- 00b49394 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49394 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bc8:8"]]
- 00b49394 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ccd0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ccd0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a38:8"]]
+ 00b4ccd0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49394 bytes a0222f39
+ 00b4ccd0 bytes a0e22839
- 00b4931c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4cc58 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4931c bytes f52e00b0
+ 00b4cc58 bytes 553000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83354b61d236c276edc281e8f5f04bb9"></a>

### [`00b493a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md) → [`00b4cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cce4.md) _ZN8firebase4util13boolean_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4cd20",
      "incomplete_value": true,
      "site": "00b4cd20",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b493e4",
      "incomplete_value": true,
      "site": "00b493e4",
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
            "const:bc8:8"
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
      "definition_site": "00b4cd70",
      "incomplete_value": true,
      "site": "00b4cd70",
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
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49434",
      "incomplete_value": true,
      "site": "00b49434",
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
            "const:bc0:8"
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
      "definition_site": "00b4ccfc",
      "incomplete_value": true,
      "site": "00b4ccfc",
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
      "definition_site": "00b493c0",
      "incomplete_value": true,
      "site": "00b493c0",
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
      "00b4ccf8",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd04",
      "READ",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cd20",
      "WRITE",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ccf8",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd04",
      "READ",
      [
        "storage",
        "01155a38",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cd20",
      "WRITE",
      [
        "storage",
        "01155a38",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b493e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b493e4) · [`00b49430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b49430) · [`00b49434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b49434)
- 新版 [`00b4cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cce4.md#insn-00b4cd20) · [`00b4cd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cce4.md#insn-00b4cd6c) · [`00b4cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cce4.md#insn-00b4cd70)

~~~diff
- 00b493e4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b493e4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b493e4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bc8:8"]]
- 00b493e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4cd20 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4cd20 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4cd20 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a38:8"]]
+ 00b4cd20 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b493e4 bytes bf222f39
+ 00b4cd20 bytes bfe22839
- 00b49430 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49430 ["INT_ADD", "register:40f0:8", ["const:b49430:8", "const:4:8"]]
- 00b49430 ["CALLIND", null, ["register:0:8"]]
+ 00b4cd6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4cd6c ["INT_ADD", "register:40f0:8", ["const:b4cd6c:8", "const:4:8"]]
+ 00b4cd6c ["CALLIND", null, ["register:0:8"]]
- 00b49430 bytes 00013fd6
+ 00b4cd6c bytes 00013fd6
- 00b49434 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
- 00b49434 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b49434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4cd70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a30:8"]]
+ 00b4cd70 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4cd70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b49434 bytes 9fe205f9
+ 00b4cd70 bytes 9f1a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9704e9ae8693dc443935bd43ed860f0b"></a>

### [`00b49448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md) → [`00b4cd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cd84.md) _ZN8firebase4util13boolean_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cdc4",
      "incomplete_value": true,
      "site": "00b4cdc4",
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
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49488",
      "incomplete_value": true,
      "site": "00b49488",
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
            "const:bc0:8"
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
      "definition_site": "00b4cda0",
      "incomplete_value": true,
      "site": "00b4cda0",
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
      "definition_site": "00b49464",
      "incomplete_value": true,
      "site": "00b49464",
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
      "definition_site": "00b4cda8",
      "incomplete_value": false,
      "site": "00b4cdbc",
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
            "const:cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4946c",
      "incomplete_value": false,
      "site": "00b49480",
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
            "const:46d:8"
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
      "00b4cd98",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cda8",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b4cdc4",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cd98",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cda8",
      "PARAM",
      [
        "storage",
        "002a90cc",
        null,
        "string"
      ]
    ],
    [
      "00b4cdc4",
      "WRITE",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b49480) · [`00b49488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b49488) · [`00b49454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b49454)
- 新版 [`00b4cdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cd84.md#insn-00b4cdbc) · [`00b4cdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cd84.md#insn-00b4cdc4) · [`00b4cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cd84.md#insn-00b4cd90)

~~~diff
- 00b49480 ["INT_ADD", "register:40f0:8", ["const:b49480:8", "const:4:8"]]
- 00b49480 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cdbc ["INT_ADD", "register:40f0:8", ["const:b4cdbc:8", "const:4:8"]]
+ 00b4cdbc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49480 bytes 704b0494
+ 00b4cdbc bytes 694b0494
- 00b49488 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
- 00b49488 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cdc4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a30:8"]]
+ 00b4cdc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49488 bytes 80e205f9
+ 00b4cdc4 bytes 801a05f9
- 00b49454 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4cd90 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b49454 bytes f42e00b0
+ 00b4cd90 bytes 543000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c3b9effdd91912c7319c522d6113f34"></a>

### [`00b494f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md) → [`00b4ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ce30.md) _ZN8firebase4util13boolean_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ce70",
      "incomplete_value": true,
      "site": "00b4ce70",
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
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49534",
      "incomplete_value": true,
      "site": "00b49534",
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
            "const:bc0:8"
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
      "definition_site": "00b4ce4c",
      "incomplete_value": true,
      "site": "00b4ce4c",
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
      "definition_site": "00b49510",
      "incomplete_value": true,
      "site": "00b49510",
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
      "definition_site": "00b4ce54",
      "incomplete_value": false,
      "site": "00b4ce68",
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
            "const:cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49518",
      "incomplete_value": false,
      "site": "00b4952c",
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
            "const:46d:8"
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
      "00b4ce44",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce54",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b4ce70",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ce44",
      "READ",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce54",
      "PARAM",
      [
        "storage",
        "002a90cc",
        null,
        "string"
      ]
    ],
    [
      "00b4ce70",
      "WRITE",
      [
        "storage",
        "01155a30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b4952c) · [`00b49534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b49534) · [`00b49500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b49500)
- 新版 [`00b4ce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ce30.md#insn-00b4ce68) · [`00b4ce70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ce30.md#insn-00b4ce70) · [`00b4ce3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4ce30.md#insn-00b4ce3c)

~~~diff
- 00b4952c ["INT_ADD", "register:40f0:8", ["const:b4952c:8", "const:4:8"]]
- 00b4952c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ce68 ["INT_ADD", "register:40f0:8", ["const:b4ce68:8", "const:4:8"]]
+ 00b4ce68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4952c bytes 454b0494
+ 00b4ce68 bytes 3e4b0494
- 00b49534 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
- 00b49534 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ce70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a30:8"]]
+ 00b4ce70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49534 bytes 80e205f9
+ 00b4ce70 bytes 801a05f9
- 00b49500 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ce3c ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b49500 bytes f42e00b0
+ 00b4ce3c bytes 543000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c1e365cfd761b4cdf1a08d635c6c913"></a>

### [`00b49564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md) → [`00b4cea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cea0.md) _ZN8firebase4util13boolean_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4cebc",
      "incomplete_value": false,
      "site": "00b4cec0",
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
      "definition_site": "00b49580",
      "incomplete_value": false,
      "site": "00b49584",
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
      "definition_site": "00b4cecc",
      "incomplete_value": true,
      "site": "00b4ced8",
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
      "definition_site": "00b49590",
      "incomplete_value": true,
      "site": "00b4959c",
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
      "00b4cebc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4cecc",
      "DATA",
      [
        "storage",
        "01126be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cebc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4cecc",
      "DATA",
      [
        "storage",
        "01155a50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b49584) · [`00b4957c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b4957c) · [`00b49580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b49580)
- 新版 [`00b4cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cea0.md#insn-00b4cec0) · [`00b4ceb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cea0.md#insn-00b4ceb8) · [`00b4cebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cea0.md#insn-00b4cebc)

~~~diff
- 00b49584 ["INT_ADD", "register:40f0:8", ["const:b49584:8", "const:4:8"]]
- 00b49584 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4cec0 ["INT_ADD", "register:40f0:8", ["const:b4cec0:8", "const:4:8"]]
+ 00b4cec0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49584 bytes 6b4b0494
+ 00b4cec0 bytes 644b0494
- 00b4957c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4ceb8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4957c bytes 00bbff90
+ 00b4ceb8 bytes e0baffd0
- 00b49580 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b49580 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49580 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49580 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4cebc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4cebc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cebc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cebc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49580 bytes 003c1691
+ 00b4cebc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0eb26579c8aa21c1cf1eac4fdeb12b57"></a>

### [`00b495a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md) → [`00b4cedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cedc.md) _ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4cf08",
      "incomplete_value": true,
      "site": "00b4cf08",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b495cc",
      "incomplete_value": true,
      "site": "00b495cc",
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
            "const:be8:8"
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
      "definition_site": "00b4cef0",
      "incomplete_value": true,
      "site": "00b4cef0",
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
      "definition_site": "00b495b4",
      "incomplete_value": true,
      "site": "00b495b4",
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
      "definition_site": "00b4cefc",
      "incomplete_value": false,
      "site": "00b4cf00",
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
            "const:6b6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b495c0",
      "incomplete_value": false,
      "site": "00b495c4",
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
            "const:982:8"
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
      "00b4ceec",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cefc",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b4cf08",
      "WRITE",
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
      "00b4ceec",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cefc",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ],
    [
      "00b4cf08",
      "WRITE",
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

- 旧版 [`00b495c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md#insn-00b495c4) · [`00b495cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md#insn-00b495cc) · [`00b495ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md#insn-00b495ac)
- 新版 [`00b4cf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cedc.md#insn-00b4cf00) · [`00b4cf08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cedc.md#insn-00b4cf08) · [`00b4cee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cedc.md#insn-00b4cee8)

~~~diff
- 00b495c4 ["INT_ADD", "register:40f0:8", ["const:b495c4:8", "const:4:8"]]
- 00b495c4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cf00 ["INT_ADD", "register:40f0:8", ["const:b4cf00:8", "const:4:8"]]
+ 00b4cf00 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b495c4 bytes 1f4b0494
+ 00b4cf00 bytes 184b0494
- 00b495cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00b495cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cf08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a58:8"]]
+ 00b4cf08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b495cc bytes 60f605f9
+ 00b4cf08 bytes 602e05f9
- 00b495ac ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4cee8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b495ac bytes f32e00b0
+ 00b4cee8 bytes 533000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2b452676a2c5439c63cdbcbdbc8bcc6"></a>

### [`00b495e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md) → [`00b4cf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cf1c.md) _ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 33.33% / 新版 25.00%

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
      "site": "00b4960c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4cf48"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4cf30",
      "incomplete_value": true,
      "site": "00b4cf30",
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
      "definition_site": "00b495f4",
      "incomplete_value": true,
      "site": "00b495f4",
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
      "00b4cf2c",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b495fc",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49604",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4cf2c",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf38",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ],
    [
      "00b4cf40",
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

- 旧版 [`00b495f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md#insn-00b495f4) · [`00b49604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md#insn-00b49604) · [`00b4960c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md#insn-00b4960c)
- 新版 [`00b4cf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cf1c.md#insn-00b4cf30)

~~~diff
- 00b495f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b495f4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4cf30 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4cf30 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b495f4 bytes e80000b5
+ 00b4cf30 bytes e80000b5
- 00b49604 ["INT_ADD", "register:40f0:8", ["const:b49604:8", "const:4:8"]]
- 00b49604 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49604 bytes 0f4b0494
- 00b4960c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00b4960c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4960c bytes 60f605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ad0c0b9f1fe8493a59117e49738c391"></a>

### [`00b49620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md) → [`00b4cf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cf5c.md) _ZN8firebase4util6bundle10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4cf8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4cf70",
      "incomplete_value": true,
      "site": "00b4cf70",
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
      "definition_site": "00b49634",
      "incomplete_value": true,
      "site": "00b49634",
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
      "00b4cf6c",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49654"
      ]
    ],
    [
      "unmatched:00b49640",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4cf6c",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4cf90"
      ]
    ],
    [
      "00b4cf7c",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49648) · [`00b49650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49650) · [`00b49660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49660)

~~~diff
- 00b49648 ["INT_ADD", "register:40f0:8", ["const:b49648:8", "const:4:8"]]
- 00b49648 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49648 bytes fe4a0494
- 00b49650 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00b49650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49650 bytes 60f605f9
- 00b49660 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49660 ["RETURN", null, ["register:0:8"]]
- 00b49660 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b37b67931aa13afc495a300edc6ab99"></a>

### [`00b49664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md) → [`00b4cfa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cfa0.md) _ZN8firebase4util6bundle10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b49694"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4cfd0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4cfb4",
      "incomplete_value": true,
      "site": "00b4cfb4",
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
      "definition_site": "00b49678",
      "incomplete_value": true,
      "site": "00b49678",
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
      "00b4cfb0",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49680",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49694",
      "WRITE",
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
      "00b4cfb0",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cfbc",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ],
    [
      "00b4cfd0",
      "WRITE",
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

- 旧版 [`00b49678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md#insn-00b49678) · [`00b4968c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md#insn-00b4968c) · [`00b49694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md#insn-00b49694)
- 新版 [`00b4cfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cfa0.md#insn-00b4cfb4) · [`00b4cfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4c/00b4cfa0.md#insn-00b4cfc8)

~~~diff
- 00b49678 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49678 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4cfb4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4cfb4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b49678 bytes 080100b5
+ 00b4cfb4 bytes 080100b5
- 00b4968c ["INT_ADD", "register:40f0:8", ["const:b4968c:8", "const:4:8"]]
- 00b4968c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4cfc8 ["INT_ADD", "register:40f0:8", ["const:b4cfc8:8", "const:4:8"]]
+ 00b4cfc8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4968c bytes ed4a0494
+ 00b4cfc8 bytes e64a0494
- 00b49694 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00b49694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49694 bytes 60f605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80d39d9e1904c3dcf462e713b26e7918"></a>

### [`00b49750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49750.md) → [`00b4d08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d08c.md) _ZN8firebase4util6bundle12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.50% / 新版 67.50%

CFGの説明率　旧版 9.09% / 新版 10.00%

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
      "site": "00b49750"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49754"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49754"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49750",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b49754",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b49758",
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
      "00b4d08c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4d090",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4d094",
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

- 旧版 [`00b49750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49750.md#insn-00b49750) · [`00b49754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49750.md#insn-00b49754) · [`00b49758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49750.md#insn-00b49758)

~~~diff
- 00b49750 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b49750 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b49750 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b49750 bytes f50f1df8
- 00b49754 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b49754 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b49754 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b49754 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b49754 bytes f44f01a9
- 00b49758 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b49758 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b49758 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b49758 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b49758 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82b52d1742c31733559685a0d461b717"></a>

### [`00b497f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md) → [`00b4d12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d12c.md) _ZN8firebase4util6bundle14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d16c",
      "incomplete_value": true,
      "site": "00b4d16c",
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
            "const:a58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49830",
      "incomplete_value": true,
      "site": "00b49830",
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
            "const:be8:8"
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
      "definition_site": "00b4d148",
      "incomplete_value": true,
      "site": "00b4d148",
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
      "definition_site": "00b4980c",
      "incomplete_value": true,
      "site": "00b4980c",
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
      "definition_site": "00b4d150",
      "incomplete_value": false,
      "site": "00b4d164",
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
            "const:6b6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49814",
      "incomplete_value": false,
      "site": "00b49828",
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
            "const:982:8"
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
      "00b4d140",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d150",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b4d16c",
      "WRITE",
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
      "00b4d140",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d150",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ],
    [
      "00b4d16c",
      "WRITE",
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

- 旧版 [`00b49828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b49828) · [`00b49830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b49830) · [`00b497fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b497fc)
- 新版 [`00b4d164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d12c.md#insn-00b4d164) · [`00b4d16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d12c.md#insn-00b4d16c) · [`00b4d138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d12c.md#insn-00b4d138)

~~~diff
- 00b49828 ["INT_ADD", "register:40f0:8", ["const:b49828:8", "const:4:8"]]
- 00b49828 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d164 ["INT_ADD", "register:40f0:8", ["const:b4d164:8", "const:4:8"]]
+ 00b4d164 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49828 bytes 864a0494
+ 00b4d164 bytes 7f4a0494
- 00b49830 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00b49830 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d16c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a58:8"]]
+ 00b4d16c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49830 bytes 80f605f9
+ 00b4d16c bytes 802e05f9
- 00b497fc ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4d138 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b497fc bytes f42e00b0
+ 00b4d138 bytes 54300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38937037b09a050ac8c6c0274e0f241c"></a>

### [`00b4989c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md) → [`00b4d1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d1d8.md) _ZN8firebase4util6bundle13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b498dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d218"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b498b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b498b0",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b498b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d21c"
      ]
    ],
    [
      "unmatched:00b498c0",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d1ec",
      "READ",
      [
        "storage",
        "01155a58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d1f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d21c"
      ]
    ],
    [
      "00b4d1fc",
      "PARAM",
      [
        "storage",
        "002ba6b6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b498b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md#insn-00b498b8) · [`00b498d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md#insn-00b498d4) · [`00b498dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md#insn-00b498dc)
- 新版 [`00b4d210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d1d8.md#insn-00b4d210)

~~~diff
- 00b498b8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b498b8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b498b8 bytes 410100b5
- 00b498d4 ["INT_ADD", "register:40f0:8", ["const:b498d4:8", "const:4:8"]]
- 00b498d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d210 ["INT_ADD", "register:40f0:8", ["const:b4d210:8", "const:4:8"]]
+ 00b4d210 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b498d4 bytes 5b4a0494
+ 00b4d210 bytes 544a0494
- 00b498dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00b498dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b498dc bytes 80f605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7aab603724757b61ac68a3ae57fdf168"></a>

### [`00b4990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md) → [`00b4d248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d248.md) _ZN8firebase4util6bundle10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d264",
      "incomplete_value": false,
      "site": "00b4d268",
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
      "definition_site": "00b49928",
      "incomplete_value": false,
      "site": "00b4992c",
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
      "definition_site": "00b4d274",
      "incomplete_value": true,
      "site": "00b4d280",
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
      "definition_site": "00b49938",
      "incomplete_value": true,
      "site": "00b49944",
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
      "00b4d264",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d274",
      "DATA",
      [
        "storage",
        "01126c40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d264",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4d274",
      "DATA",
      [
        "storage",
        "01155ab0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4992c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b4992c) · [`00b49924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b49924) · [`00b49928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b49928)
- 新版 [`00b4d268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d248.md#insn-00b4d268) · [`00b4d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d248.md#insn-00b4d260) · [`00b4d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d248.md#insn-00b4d264)

~~~diff
- 00b4992c ["INT_ADD", "register:40f0:8", ["const:b4992c:8", "const:4:8"]]
- 00b4992c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d268 ["INT_ADD", "register:40f0:8", ["const:b4d268:8", "const:4:8"]]
+ 00b4d268 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4992c bytes 814a0494
+ 00b4d268 bytes 7a4a0494
- 00b49924 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4d260 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b49924 bytes 00bbff90
+ 00b4d260 bytes e0baffb0
- 00b49928 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b49928 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49928 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49928 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d264 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4d264 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d264 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d264 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49928 bytes 003c1691
+ 00b4d264 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30ea3f6542dd1ab66c01f984050918b6"></a>

### [`00b49948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md) → [`00b4d284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d284.md) _ZN8firebase4util10byte_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 33.33% / 新版 25.00%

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
      "site": "00b49974"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d2b0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4d298",
      "incomplete_value": true,
      "site": "00b4d298",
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
      "definition_site": "00b4995c",
      "incomplete_value": true,
      "site": "00b4995c",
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
      "00b4d294",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49968",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4996c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4d294",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d2a4",
      "PARAM",
      [
        "storage",
        "002a6cf6",
        null,
        "string"
      ]
    ],
    [
      "00b4d2a8",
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

- 旧版 [`00b4995c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b4995c) · [`00b4996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b4996c) · [`00b49974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b49974)
- 新版 [`00b4d298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d284.md#insn-00b4d298)

~~~diff
- 00b4995c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4995c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4d298 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4d298 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4995c bytes e80000b5
+ 00b4d298 bytes e80000b5
- 00b4996c ["INT_ADD", "register:40f0:8", ["const:b4996c:8", "const:4:8"]]
- 00b4996c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4996c bytes 354a0494
- 00b49974 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00b49974 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49974 bytes 602606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d86e1301037bd2ae49828ed803cb2c90"></a>

### [`00b49988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md) → [`00b4d2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d2c4.md) _ZN8firebase4util10byte_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4d2f0",
      "incomplete_value": true,
      "site": "00b4d2f0",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b499b4",
      "incomplete_value": true,
      "site": "00b499b4",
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
            "const:c48:8"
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
      "definition_site": "00b4d2d8",
      "incomplete_value": true,
      "site": "00b4d2d8",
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
      "definition_site": "00b4999c",
      "incomplete_value": true,
      "site": "00b4999c",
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
      "definition_site": "00b4d2e0",
      "incomplete_value": false,
      "site": "00b4d2e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:cf6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b499a4",
      "incomplete_value": false,
      "site": "00b499ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:2b:8"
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
      "00b4d2d4",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d2e0",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "00b4d2f0",
      "WRITE",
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
      "00b4d2d4",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d2e0",
      "PARAM",
      [
        "storage",
        "002a6cf6",
        null,
        "string"
      ]
    ],
    [
      "00b4d2f0",
      "WRITE",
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

- 旧版 [`00b499ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b499ac) · [`00b499b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b499b4) · [`00b49994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b49994)
- 新版 [`00b4d2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d2c4.md#insn-00b4d2e8) · [`00b4d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d2c4.md#insn-00b4d2f0) · [`00b4d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d2c4.md#insn-00b4d2d0)

~~~diff
- 00b499ac ["INT_ADD", "register:40f0:8", ["const:b499ac:8", "const:4:8"]]
- 00b499ac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d2e8 ["INT_ADD", "register:40f0:8", ["const:b4d2e8:8", "const:4:8"]]
+ 00b4d2e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b499ac bytes 254a0494
+ 00b4d2e8 bytes 1e4a0494
- 00b499b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00b499b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d2f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00b4d2f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b499b4 bytes 602606f9
+ 00b4d2f0 bytes 605e05f9
- 00b49994 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4d2d0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b49994 bytes f32e00b0
+ 00b4d2d0 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dea06dbd06d830a54fb30220f0bbaec"></a>

### [`00b49a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md) → [`00b4d348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d348.md) _ZN8firebase4util10byte_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d378",
      "incomplete_value": true,
      "site": "00b4d378",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49a3c",
      "incomplete_value": true,
      "site": "00b49a3c",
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
            "const:c48:8"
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
      "definition_site": "00b4d35c",
      "incomplete_value": true,
      "site": "00b4d35c",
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
      "definition_site": "00b49a20",
      "incomplete_value": true,
      "site": "00b49a20",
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
      "definition_site": "00b4d364",
      "incomplete_value": false,
      "site": "00b4d370",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:cf6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49a28",
      "incomplete_value": false,
      "site": "00b49a34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:2b:8"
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
      "00b4d358",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d364",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "00b4d378",
      "WRITE",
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
      "00b4d358",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d364",
      "PARAM",
      [
        "storage",
        "002a6cf6",
        null,
        "string"
      ]
    ],
    [
      "00b4d378",
      "WRITE",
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

- 旧版 [`00b49a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a34) · [`00b49a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a3c) · [`00b49a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a18)
- 新版 [`00b4d370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d348.md#insn-00b4d370) · [`00b4d378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d348.md#insn-00b4d378) · [`00b4d354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d348.md#insn-00b4d354)

~~~diff
- 00b49a34 ["INT_ADD", "register:40f0:8", ["const:b49a34:8", "const:4:8"]]
- 00b49a34 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d370 ["INT_ADD", "register:40f0:8", ["const:b4d370:8", "const:4:8"]]
+ 00b4d370 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49a34 bytes 034a0494
+ 00b4d370 bytes fc490494
- 00b49a3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
- 00b49a3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d378 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ab8:8"]]
+ 00b4d378 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49a3c bytes 602606f9
+ 00b4d378 bytes 605e05f9
- 00b49a18 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4d354 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b49a18 bytes f32e00b0
+ 00b4d354 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12a21eb3285fd651980b3b3abb508912"></a>

### [`00b49a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md) → [`00b4d398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d398.md) _ZN8firebase4util10byte_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d420",
      "incomplete_value": true,
      "site": "00b4d420",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49ae4",
      "incomplete_value": true,
      "site": "00b49ae4",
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
            "const:c50:8"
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
      "definition_site": "00b4d3cc",
      "incomplete_value": true,
      "site": "00b4d3d8",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:ab8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49a90",
      "incomplete_value": true,
      "site": "00b49a9c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:c48:8"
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
      "00b4d3ac",
      "READ",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d3cc",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d420",
      "WRITE",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d3ac",
      "READ",
      [
        "storage",
        "01155ac0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d3cc",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d420",
      "WRITE",
      [
        "storage",
        "01155ac0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49a9c) · [`00b49ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49ae4) · [`00b49a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49a6c)
- 新版 [`00b4d3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d398.md#insn-00b4d3d8) · [`00b4d420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d398.md#insn-00b4d420) · [`00b4d3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d398.md#insn-00b4d3a8)

~~~diff
- 00b49a9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49a9c ["INT_ADD", "register:40f0:8", ["const:b49a9c:8", "const:4:8"]]
- 00b49a9c ["CALLIND", null, ["register:0:8"]]
+ 00b4d3d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d3d8 ["INT_ADD", "register:40f0:8", ["const:b4d3d8:8", "const:4:8"]]
+ 00b4d3d8 ["CALLIND", null, ["register:0:8"]]
- 00b49a9c bytes 00013fd6
+ 00b4d3d8 bytes 00013fd6
- 00b49ae4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49ae4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c50:8"]]
- 00b49ae4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4d420 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4d420 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ac0:8"]]
+ 00b4d420 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49ae4 bytes a0423139
+ 00b4d420 bytes a0022b39
- 00b49a6c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4d3a8 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b49a6c bytes f52e00b0
+ 00b4d3a8 bytes 55300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3fd5f9b1123bdb4d121b78889978600"></a>

### [`00b49af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md) → [`00b4d434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d434.md) _ZN8firebase4util10byte_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4d470",
      "incomplete_value": true,
      "site": "00b4d470",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49b34",
      "incomplete_value": true,
      "site": "00b49b34",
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
            "const:c50:8"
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
      "definition_site": "00b4d4c0",
      "incomplete_value": true,
      "site": "00b4d4c0",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49b84",
      "incomplete_value": true,
      "site": "00b49b84",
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
            "const:c48:8"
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
      "definition_site": "00b4d44c",
      "incomplete_value": true,
      "site": "00b4d44c",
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
      "definition_site": "00b49b10",
      "incomplete_value": true,
      "site": "00b49b10",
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
      "00b4d448",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d454",
      "READ",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d470",
      "WRITE",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d448",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d454",
      "READ",
      [
        "storage",
        "01155ac0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d470",
      "WRITE",
      [
        "storage",
        "01155ac0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md#insn-00b49b34) · [`00b49b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md#insn-00b49b80) · [`00b49b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md#insn-00b49b84)
- 新版 [`00b4d470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d434.md#insn-00b4d470) · [`00b4d4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d434.md#insn-00b4d4bc) · [`00b4d4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d434.md#insn-00b4d4c0)

~~~diff
- 00b49b34 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b49b34 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b49b34 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c50:8"]]
- 00b49b34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4d470 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4d470 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4d470 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ac0:8"]]
+ 00b4d470 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b49b34 bytes bf423139
+ 00b4d470 bytes bf022b39
- 00b49b80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49b80 ["INT_ADD", "register:40f0:8", ["const:b49b80:8", "const:4:8"]]
- 00b49b80 ["CALLIND", null, ["register:0:8"]]
+ 00b4d4bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d4bc ["INT_ADD", "register:40f0:8", ["const:b4d4bc:8", "const:4:8"]]
+ 00b4d4bc ["CALLIND", null, ["register:0:8"]]
- 00b49b80 bytes 00013fd6
+ 00b4d4bc bytes 00013fd6
- 00b49b84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
- 00b49b84 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b49b84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4d4c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ab8:8"]]
+ 00b4d4c0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4d4c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b49b84 bytes 9f2606f9
+ 00b4d4c0 bytes 9f5e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9ac089e31bb3ec25592def108d3b0f1"></a>

### [`00b49b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49b98.md) → [`00b4d4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d4d4.md) _ZN8firebase4util10byte_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b49bd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d514"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49bb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49bac",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49bb4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d518"
      ]
    ],
    [
      "unmatched:00b49bbc",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d4e8",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d4f0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d518"
      ]
    ],
    [
      "00b4d4f8",
      "PARAM",
      [
        "storage",
        "002a6cf6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49b98.md#insn-00b49bb4) · [`00b49bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49b98.md#insn-00b49bd0) · [`00b49bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49b98.md#insn-00b49bd8)
- 新版 [`00b4d50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d4d4.md#insn-00b4d50c)

~~~diff
- 00b49bb4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49bb4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49bb4 bytes 410100b5
- 00b49bd0 ["INT_ADD", "register:40f0:8", ["const:b49bd0:8", "const:4:8"]]
- 00b49bd0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d50c ["INT_ADD", "register:40f0:8", ["const:b4d50c:8", "const:4:8"]]
+ 00b4d50c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49bd0 bytes 9c490494
+ 00b4d50c bytes 95490494
- 00b49bd8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
- 00b49bd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49bd8 bytes 802606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bad10568d8668fa5d7928ccd2ca0b31b"></a>

### [`00b49c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md) → [`00b4d544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d544.md) _ZN8firebase4util10byte_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4d560",
      "incomplete_value": false,
      "site": "00b4d564",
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
      "definition_site": "00b49c24",
      "incomplete_value": false,
      "site": "00b49c28",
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
      "definition_site": "00b4d570",
      "incomplete_value": true,
      "site": "00b4d57c",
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
      "definition_site": "00b49c34",
      "incomplete_value": true,
      "site": "00b49c40",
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
      "00b4d560",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4d570",
      "DATA",
      [
        "storage",
        "01126c58",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d560",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4d570",
      "DATA",
      [
        "storage",
        "01155ac8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c28) · [`00b49c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c20) · [`00b49c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c24)
- 新版 [`00b4d564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d544.md#insn-00b4d564) · [`00b4d55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d544.md#insn-00b4d55c) · [`00b4d560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d544.md#insn-00b4d560)

~~~diff
- 00b49c28 ["INT_ADD", "register:40f0:8", ["const:b49c28:8", "const:4:8"]]
- 00b49c28 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d564 ["INT_ADD", "register:40f0:8", ["const:b4d564:8", "const:4:8"]]
+ 00b4d564 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49c28 bytes c2490494
+ 00b4d564 bytes bb490494
- 00b49c20 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4d55c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b49c20 bytes e0bafff0
+ 00b4d55c bytes e0baff90
- 00b49c24 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b49c24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49c24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49c24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d560 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4d560 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d560 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d560 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49c24 bytes 00600f91
+ 00b4d560 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06b998e7c368cef2301e9b3289d51c55"></a>

### [`00b49c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md) → [`00b4d580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d580.md) _ZN8firebase4util10byte_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b49c84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d5c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49c60"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49c58",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49c60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d5c4"
      ]
    ],
    [
      "unmatched:00b49c68",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d594",
      "READ",
      [
        "storage",
        "01155ab8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d59c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d5c4"
      ]
    ],
    [
      "00b4d5a4",
      "PARAM",
      [
        "storage",
        "002a6cf6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md#insn-00b49c60) · [`00b49c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md#insn-00b49c7c) · [`00b49c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md#insn-00b49c84)
- 新版 [`00b4d5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d580.md#insn-00b4d5b8)

~~~diff
- 00b49c60 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49c60 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b49c60 bytes 410100b5
- 00b49c7c ["INT_ADD", "register:40f0:8", ["const:b49c7c:8", "const:4:8"]]
- 00b49c7c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d5b8 ["INT_ADD", "register:40f0:8", ["const:b4d5b8:8", "const:4:8"]]
+ 00b4d5b8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49c7c bytes 71490494
+ 00b4d5b8 bytes 6a490494
- 00b49c84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
- 00b49c84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49c84 bytes 802606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6273d5e1da9a1a73c0bb46718956ed85"></a>

### [`00b49cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cb4.md) → [`00b4d5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d5f0.md) _ZN8firebase4util10byte_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d60c",
      "incomplete_value": false,
      "site": "00b4d610",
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
      "definition_site": "00b49cd0",
      "incomplete_value": false,
      "site": "00b49cd4",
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
      "definition_site": "00b4d61c",
      "incomplete_value": true,
      "site": "00b4d628",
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
      "definition_site": "00b49ce0",
      "incomplete_value": true,
      "site": "00b49cec",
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
      "00b4d60c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d61c",
      "DATA",
      [
        "storage",
        "01126c68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d60c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4d61c",
      "DATA",
      [
        "storage",
        "01155ad8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cb4.md#insn-00b49cd4) · [`00b49ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cb4.md#insn-00b49ccc) · [`00b49cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cb4.md#insn-00b49cd0)
- 新版 [`00b4d610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d5f0.md#insn-00b4d610) · [`00b4d608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d5f0.md#insn-00b4d608) · [`00b4d60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d5f0.md#insn-00b4d60c)

~~~diff
- 00b49cd4 ["INT_ADD", "register:40f0:8", ["const:b49cd4:8", "const:4:8"]]
- 00b49cd4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d610 ["INT_ADD", "register:40f0:8", ["const:b4d610:8", "const:4:8"]]
+ 00b4d610 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b49cd4 bytes 97490494
+ 00b4d610 bytes 90490494
- 00b49ccc ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4d608 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b49ccc bytes 00bbff90
+ 00b4d608 bytes e0baffb0
- 00b49cd0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b49cd0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49cd0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49cd0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d60c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4d60c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d60c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d60c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49cd0 bytes 003c1691
+ 00b4d60c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00cc3e41b5547449e62d71d248be5bd7"></a>

### [`00b49cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cf0.md) → [`00b4d62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d62c.md) _ZN8firebase4util15character_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00b4d658",
      "incomplete_value": true,
      "site": "00b4d658",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49d1c",
      "incomplete_value": true,
      "site": "00b49d1c",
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
            "const:c70:8"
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
      "definition_site": "00b4d640",
      "incomplete_value": true,
      "site": "00b4d640",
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
      "definition_site": "00b49d04",
      "incomplete_value": true,
      "site": "00b49d04",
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
      "definition_site": "00b4d64c",
      "incomplete_value": false,
      "site": "00b4d650",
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
            "const:af3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49d10",
      "incomplete_value": false,
      "site": "00b49d14",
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
            "const:de0:8"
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
      "00b4d63c",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d64c",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ],
    [
      "00b4d658",
      "WRITE",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d63c",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d64c",
      "PARAM",
      [
        "storage",
        "002bcaf3",
        null,
        "string"
      ]
    ],
    [
      "00b4d658",
      "WRITE",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cf0.md#insn-00b49d14) · [`00b49d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cf0.md#insn-00b49d1c) · [`00b49cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49cf0.md#insn-00b49cfc)
- 新版 [`00b4d650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d62c.md#insn-00b4d650) · [`00b4d658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d62c.md#insn-00b4d658) · [`00b4d638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d62c.md#insn-00b4d638)

~~~diff
- 00b49d14 ["INT_ADD", "register:40f0:8", ["const:b49d14:8", "const:4:8"]]
- 00b49d14 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d650 ["INT_ADD", "register:40f0:8", ["const:b4d650:8", "const:4:8"]]
+ 00b4d650 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49d14 bytes 4b490494
+ 00b4d650 bytes 44490494
- 00b49d1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c70:8"]]
- 00b49d1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d658 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae0:8"]]
+ 00b4d658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49d1c bytes 603a06f9
+ 00b4d658 bytes 607205f9
- 00b49cfc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4d638 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b49cfc bytes f32e00b0
+ 00b4d638 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b31ca4be1db06536b3c6d1a56ed82d41"></a>

### [`00b49d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d30.md) → [`00b4d66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d66c.md) _ZN8firebase4util15character_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00b4d698",
      "incomplete_value": true,
      "site": "00b4d698",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49d5c",
      "incomplete_value": true,
      "site": "00b49d5c",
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
            "const:c70:8"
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
      "definition_site": "00b4d680",
      "incomplete_value": true,
      "site": "00b4d680",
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
      "definition_site": "00b49d44",
      "incomplete_value": true,
      "site": "00b49d44",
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
      "definition_site": "00b4d688",
      "incomplete_value": false,
      "site": "00b4d690",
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
            "const:af3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49d4c",
      "incomplete_value": false,
      "site": "00b49d54",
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
            "const:de0:8"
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
      "00b4d67c",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d688",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ],
    [
      "00b4d698",
      "WRITE",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d67c",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d688",
      "PARAM",
      [
        "storage",
        "002bcaf3",
        null,
        "string"
      ]
    ],
    [
      "00b4d698",
      "WRITE",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d30.md#insn-00b49d54) · [`00b49d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d30.md#insn-00b49d5c) · [`00b49d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d30.md#insn-00b49d3c)
- 新版 [`00b4d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d66c.md#insn-00b4d690) · [`00b4d698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d66c.md#insn-00b4d698) · [`00b4d678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d66c.md#insn-00b4d678)

~~~diff
- 00b49d54 ["INT_ADD", "register:40f0:8", ["const:b49d54:8", "const:4:8"]]
- 00b49d54 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d690 ["INT_ADD", "register:40f0:8", ["const:b4d690:8", "const:4:8"]]
+ 00b4d690 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49d54 bytes 3b490494
+ 00b4d690 bytes 34490494
- 00b49d5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c70:8"]]
- 00b49d5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d698 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae0:8"]]
+ 00b4d698 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49d5c bytes 603a06f9
+ 00b4d698 bytes 607205f9
- 00b49d3c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4d678 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b49d3c bytes f32e00b0
+ 00b4d678 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a57a5d81cad009a5f933bad15e0847f"></a>

### [`00b49db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md) → [`00b4d6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d6f0.md) _ZN8firebase4util15character_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.71% / 新版 64.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49de4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d720"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4d704",
      "incomplete_value": true,
      "site": "00b4d704",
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
      "definition_site": "00b49dc8",
      "incomplete_value": true,
      "site": "00b49dc8",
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
      "00b4d700",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d704",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49de8"
      ]
    ],
    [
      "unmatched:00b49dd0",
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
      "00b4d700",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d704",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d724"
      ]
    ],
    [
      "00b4d70c",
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

- 旧版 [`00b49ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md#insn-00b49ddc) · [`00b49de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md#insn-00b49de4) · [`00b49df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md#insn-00b49df4)
- 新版 [`00b4d718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d6f0.md#insn-00b4d718)

~~~diff
- 00b49ddc ["INT_ADD", "register:40f0:8", ["const:b49ddc:8", "const:4:8"]]
- 00b49ddc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d718 ["INT_ADD", "register:40f0:8", ["const:b4d718:8", "const:4:8"]]
+ 00b4d718 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49ddc bytes 19490494
+ 00b4d718 bytes 12490494
- 00b49de4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c70:8"]]
- 00b49de4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49de4 bytes 603a06f9
- 00b49df4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49df4 ["RETURN", null, ["register:0:8"]]
- 00b49df4 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b96c61837ce1a7e8b4e7736e4ed5845"></a>

### [`00b49e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md) → [`00b4d740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d740.md) _ZN8firebase4util15character_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 79.49% / 新版 79.49%

CFGの説明率　旧版 22.22% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d7c8",
      "incomplete_value": true,
      "site": "00b4d7c8",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e8c",
      "incomplete_value": true,
      "site": "00b49e8c",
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
            "const:c78:8"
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
      "definition_site": "00b4d774",
      "incomplete_value": true,
      "site": "00b4d780",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:ae0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e38",
      "incomplete_value": true,
      "site": "00b49e44",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:c70:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49e58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4d754",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d760",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49e90"
      ]
    ],
    [
      "unmatched:00b49e38",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d754",
      "READ",
      [
        "storage",
        "01155ae8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d760",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d7cc"
      ]
    ],
    [
      "00b4d774",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md#insn-00b49e44) · [`00b49e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md#insn-00b49e58) · [`00b49e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md#insn-00b49e8c)
- 新版 [`00b4d780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d740.md#insn-00b4d780) · [`00b4d7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d740.md#insn-00b4d7c8)

~~~diff
- 00b49e44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49e44 ["INT_ADD", "register:40f0:8", ["const:b49e44:8", "const:4:8"]]
- 00b49e44 ["CALLIND", null, ["register:0:8"]]
+ 00b4d780 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d780 ["INT_ADD", "register:40f0:8", ["const:b4d780:8", "const:4:8"]]
+ 00b4d780 ["CALLIND", null, ["register:0:8"]]
- 00b49e44 bytes 00013fd6
+ 00b4d780 bytes 00013fd6
- 00b49e58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49e58 ["INT_ADD", "register:40f0:8", ["const:b49e58:8", "const:4:8"]]
- 00b49e58 ["CALLIND", null, ["register:0:8"]]
- 00b49e58 bytes 00013fd6
- 00b49e8c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49e8c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c78:8"]]
- 00b49e8c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4d7c8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4d7c8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ae8:8"]]
+ 00b4d7c8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49e8c bytes a0e23139
+ 00b4d7c8 bytes a0a22b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a44dd16e9d203a4e896da49d8135e093"></a>

### [`00b49ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md) → [`00b4d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d7dc.md) _ZN8firebase4util15character_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4d818",
      "incomplete_value": true,
      "site": "00b4d818",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49edc",
      "incomplete_value": true,
      "site": "00b49edc",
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
            "const:c78:8"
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
      "definition_site": "00b4d868",
      "incomplete_value": true,
      "site": "00b4d868",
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
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49f2c",
      "incomplete_value": true,
      "site": "00b49f2c",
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
            "const:c70:8"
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
      "definition_site": "00b4d7f4",
      "incomplete_value": true,
      "site": "00b4d7f4",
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
      "definition_site": "00b49eb8",
      "incomplete_value": true,
      "site": "00b49eb8",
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
      "00b4d7f0",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d7fc",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d818",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d7f0",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d7fc",
      "READ",
      [
        "storage",
        "01155ae8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d818",
      "WRITE",
      [
        "storage",
        "01155ae8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49edc) · [`00b49f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49f28) · [`00b49f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49f2c)
- 新版 [`00b4d818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d7dc.md#insn-00b4d818) · [`00b4d864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d7dc.md#insn-00b4d864) · [`00b4d868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d7dc.md#insn-00b4d868)

~~~diff
- 00b49edc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b49edc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b49edc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c78:8"]]
- 00b49edc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4d818 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4d818 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4d818 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ae8:8"]]
+ 00b4d818 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b49edc bytes bfe23139
+ 00b4d818 bytes bfa22b39
- 00b49f28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49f28 ["INT_ADD", "register:40f0:8", ["const:b49f28:8", "const:4:8"]]
- 00b49f28 ["CALLIND", null, ["register:0:8"]]
+ 00b4d864 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d864 ["INT_ADD", "register:40f0:8", ["const:b4d864:8", "const:4:8"]]
+ 00b4d864 ["CALLIND", null, ["register:0:8"]]
- 00b49f28 bytes 00013fd6
+ 00b4d864 bytes 00013fd6
- 00b49f2c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c70:8"]]
- 00b49f2c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b49f2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4d868 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae0:8"]]
+ 00b4d868 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4d868 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b49f2c bytes 9f3a06f9
+ 00b4d868 bytes 9f7205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-661d85e406a2ffe3c64c769efcf9d7dc"></a>

### [`00b49f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md) → [`00b4d87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d87c.md) _ZN8firebase4util15character_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b49f80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4d8bc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49f5c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49f54",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49f5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d8c0"
      ]
    ],
    [
      "unmatched:00b49f64",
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
      "00b4d890",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d898",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d8c0"
      ]
    ],
    [
      "00b4d8a0",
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

- 旧版 [`00b49f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md#insn-00b49f5c) · [`00b49f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md#insn-00b49f78) · [`00b49f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md#insn-00b49f80)
- 新版 [`00b4d8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d87c.md#insn-00b4d8b4)

~~~diff
- 00b49f5c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49f5c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b49f5c bytes 410100b5
- 00b49f78 ["INT_ADD", "register:40f0:8", ["const:b49f78:8", "const:4:8"]]
- 00b49f78 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4d8b4 ["INT_ADD", "register:40f0:8", ["const:b4d8b4:8", "const:4:8"]]
+ 00b4d8b4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b49f78 bytes b2480494
+ 00b4d8b4 bytes ab480494
- 00b49f80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c70:8"]]
- 00b49f80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49f80 bytes 803a06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ca6fa7de1be615fde0bfb3066792f4b"></a>

### [`00b49fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md) → [`00b4d928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d928.md) _ZN8firebase4util15character_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b49fec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49fec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49ff0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49fec",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b49ff0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4a000",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d928",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4d92c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4d93c",
      "READ",
      [
        "storage",
        "01155ae0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b49fec) · [`00b49ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b49ff0) · [`00b4a008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b4a008)

~~~diff
- 00b49fec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b49fec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b49fec ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b49fec ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b49fec bytes f44fbea9
- 00b49ff0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b49ff0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b49ff0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b49ff0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b49ff0 bytes fd7b01a9
- 00b4a008 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a008 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a008 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc8ff1d83f02b74830410ee35facee9c"></a>

### [`00b4a05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md) → [`00b4d998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d998.md) _ZN8firebase4util15character_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d9b4",
      "incomplete_value": false,
      "site": "00b4d9b8",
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
      "definition_site": "00b4a078",
      "incomplete_value": false,
      "site": "00b4a07c",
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
      "definition_site": "00b4d9c4",
      "incomplete_value": true,
      "site": "00b4d9d0",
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
      "definition_site": "00b4a088",
      "incomplete_value": true,
      "site": "00b4a094",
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
      "00b4d9b4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d9c4",
      "DATA",
      [
        "storage",
        "01126c90",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d9b4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4d9c4",
      "DATA",
      [
        "storage",
        "01155b00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a07c) · [`00b4a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a074) · [`00b4a078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a078)
- 新版 [`00b4d9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d998.md#insn-00b4d9b8) · [`00b4d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d998.md#insn-00b4d9b0) · [`00b4d9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d998.md#insn-00b4d9b4)

~~~diff
- 00b4a07c ["INT_ADD", "register:40f0:8", ["const:b4a07c:8", "const:4:8"]]
- 00b4a07c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4d9b8 ["INT_ADD", "register:40f0:8", ["const:b4d9b8:8", "const:4:8"]]
+ 00b4d9b8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4a07c bytes ad480494
+ 00b4d9b8 bytes a6480494
- 00b4a074 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4d9b0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4a074 bytes e0bafff0
+ 00b4d9b0 bytes e0baffb0
- 00b4a078 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4a078 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a078 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a078 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d9b4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4d9b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d9b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d9b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a078 bytes 003c1691
+ 00b4d9b4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f382f8b409fd829997af69f84cda675d"></a>

### [`00b4a098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md) → [`00b4d9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4d9d4.md) _ZN8firebase4util11class_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a0c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4da00"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4d9e8",
      "incomplete_value": true,
      "site": "00b4d9e8",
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
      "definition_site": "00b4a0ac",
      "incomplete_value": true,
      "site": "00b4a0ac",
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
      "00b4d9e4",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d9e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4a0c8"
      ]
    ],
    [
      "unmatched:00b4a0b8",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d9e4",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d9e8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4da04"
      ]
    ],
    [
      "00b4d9f4",
      "PARAM",
      [
        "storage",
        "002a90de",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md#insn-00b4a0bc) · [`00b4a0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md#insn-00b4a0c4) · [`00b4a0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md#insn-00b4a0d4)

~~~diff
- 00b4a0bc ["INT_ADD", "register:40f0:8", ["const:b4a0bc:8", "const:4:8"]]
- 00b4a0bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a0bc bytes 61480494
- 00b4a0c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
- 00b4a0c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a0c4 bytes 604e06f9
- 00b4a0d4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4a0d4 ["RETURN", null, ["register:0:8"]]
- 00b4a0d4 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64c052e4a6c576204a97fa2901ae24c7"></a>

### [`00b4a0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md) → [`00b4da14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da14.md) _ZN8firebase4util11class_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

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
      "site": "00b4a0d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a0dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a0dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a0d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4a0dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4da24",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4da14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4da18",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4da24",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a0d8) · [`00b4a0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a0dc) · [`00b4a0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a0ec)
- 新版 [`00b4da28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da14.md#insn-00b4da28)

~~~diff
- 00b4a0d8 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4a0d8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4a0d8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4a0d8 bytes f30f1ef8
- 00b4a0dc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4a0dc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4a0dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4a0dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4a0dc bytes fd7b01a9
- 00b4a0ec ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a0ec ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4da28 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4da28 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a0ec bytes e80000b5
+ 00b4da28 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37bc0e74aef75117b29a4eea1d869ecc"></a>

### [`00b4a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md) → [`00b4da54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da54.md) _ZN8firebase4util11class_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4da84",
      "incomplete_value": true,
      "site": "00b4da84",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a148",
      "incomplete_value": true,
      "site": "00b4a148",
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
            "const:c98:8"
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
      "definition_site": "00b4da68",
      "incomplete_value": true,
      "site": "00b4da68",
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
      "definition_site": "00b4a12c",
      "incomplete_value": true,
      "site": "00b4a12c",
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
      "definition_site": "00b4da74",
      "incomplete_value": false,
      "site": "00b4da7c",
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
            "const:de:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a138",
      "incomplete_value": false,
      "site": "00b4a140",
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
            "const:47f:8"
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
      "00b4da64",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4da74",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4da84",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4da64",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4da74",
      "PARAM",
      [
        "storage",
        "002a90de",
        null,
        "string"
      ]
    ],
    [
      "00b4da84",
      "WRITE",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a140) · [`00b4a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a148) · [`00b4a124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a124)
- 新版 [`00b4da7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da54.md#insn-00b4da7c) · [`00b4da84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da54.md#insn-00b4da84) · [`00b4da60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da54.md#insn-00b4da60)

~~~diff
- 00b4a140 ["INT_ADD", "register:40f0:8", ["const:b4a140:8", "const:4:8"]]
- 00b4a140 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4da7c ["INT_ADD", "register:40f0:8", ["const:b4da7c:8", "const:4:8"]]
+ 00b4da7c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a140 bytes 40480494
+ 00b4da7c bytes 39480494
- 00b4a148 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
- 00b4a148 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4da84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b4da84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a148 bytes 604e06f9
+ 00b4da84 bytes 608605f9
- 00b4a124 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4da60 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a124 bytes f32e0090
+ 00b4da60 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-024d95d5f262925b086f052a4086e752"></a>

### [`00b4a15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md) → [`00b4da98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da98.md) _ZN8firebase4util11class_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00b4a18c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4dac8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4daac",
      "incomplete_value": true,
      "site": "00b4daac",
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
      "definition_site": "00b4a170",
      "incomplete_value": true,
      "site": "00b4a170",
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
      "00b4daa8",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a178",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4a18c",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4daa8",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dab4",
      "PARAM",
      [
        "storage",
        "002a90de",
        null,
        "string"
      ]
    ],
    [
      "00b4dac8",
      "WRITE",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md#insn-00b4a170) · [`00b4a184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md#insn-00b4a184) · [`00b4a18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md#insn-00b4a18c)
- 新版 [`00b4daac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da98.md#insn-00b4daac) · [`00b4dac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4da98.md#insn-00b4dac0)

~~~diff
- 00b4a170 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a170 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4daac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4daac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a170 bytes 080100b5
+ 00b4daac bytes 080100b5
- 00b4a184 ["INT_ADD", "register:40f0:8", ["const:b4a184:8", "const:4:8"]]
- 00b4a184 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4dac0 ["INT_ADD", "register:40f0:8", ["const:b4dac0:8", "const:4:8"]]
+ 00b4dac0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a184 bytes 2f480494
+ 00b4dac0 bytes 28480494
- 00b4a18c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
- 00b4a18c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a18c bytes 604e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c12eacc43ad7944b3f148907f44000b9"></a>

### [`00b4a1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md) → [`00b4dae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dae8.md) _ZN8firebase4util11class_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4db70",
      "incomplete_value": true,
      "site": "00b4db70",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a234",
      "incomplete_value": true,
      "site": "00b4a234",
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
            "const:ca0:8"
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
      "definition_site": "00b4db1c",
      "incomplete_value": true,
      "site": "00b4db28",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:b08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a1e0",
      "incomplete_value": true,
      "site": "00b4a1ec",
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
                "const:1126000:8"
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
      "00b4dafc",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4db1c",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4db70",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4dafc",
      "READ",
      [
        "storage",
        "01155b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4db1c",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4db70",
      "WRITE",
      [
        "storage",
        "01155b10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a1ec) · [`00b4a234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a234) · [`00b4a1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a1bc)
- 新版 [`00b4db28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dae8.md#insn-00b4db28) · [`00b4db70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dae8.md#insn-00b4db70) · [`00b4daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dae8.md#insn-00b4daf8)

~~~diff
- 00b4a1ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a1ec ["INT_ADD", "register:40f0:8", ["const:b4a1ec:8", "const:4:8"]]
- 00b4a1ec ["CALLIND", null, ["register:0:8"]]
+ 00b4db28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4db28 ["INT_ADD", "register:40f0:8", ["const:b4db28:8", "const:4:8"]]
+ 00b4db28 ["CALLIND", null, ["register:0:8"]]
- 00b4a1ec bytes 00013fd6
+ 00b4db28 bytes 00013fd6
- 00b4a234 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4a234 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ca0:8"]]
- 00b4a234 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4db70 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4db70 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b10:8"]]
+ 00b4db70 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4a234 bytes a0823239
+ 00b4db70 bytes a0422c39
- 00b4a1bc ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4daf8 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4a1bc bytes f52e0090
+ 00b4daf8 bytes 55300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7be1e900c398c8622f26dd717c7c1019"></a>

### [`00b4a248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md) → [`00b4db84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4db84.md) _ZN8firebase4util11class_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4dbc0",
      "incomplete_value": true,
      "site": "00b4dbc0",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a284",
      "incomplete_value": true,
      "site": "00b4a284",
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
            "const:ca0:8"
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
      "definition_site": "00b4dc10",
      "incomplete_value": true,
      "site": "00b4dc10",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a2d4",
      "incomplete_value": true,
      "site": "00b4a2d4",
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
            "const:c98:8"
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
      "definition_site": "00b4db9c",
      "incomplete_value": true,
      "site": "00b4db9c",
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
      "definition_site": "00b4a260",
      "incomplete_value": true,
      "site": "00b4a260",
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
      "00b4db98",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dba4",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dbc0",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4db98",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dba4",
      "READ",
      [
        "storage",
        "01155b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dbc0",
      "WRITE",
      [
        "storage",
        "01155b10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md#insn-00b4a284) · [`00b4a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md#insn-00b4a2d0) · [`00b4a2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md#insn-00b4a2d4)
- 新版 [`00b4dbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4db84.md#insn-00b4dbc0) · [`00b4dc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4db84.md#insn-00b4dc0c) · [`00b4dc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4db84.md#insn-00b4dc10)

~~~diff
- 00b4a284 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4a284 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4a284 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ca0:8"]]
- 00b4a284 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4dbc0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4dbc0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4dbc0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b10:8"]]
+ 00b4dbc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4a284 bytes bf823239
+ 00b4dbc0 bytes bf422c39
- 00b4a2d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a2d0 ["INT_ADD", "register:40f0:8", ["const:b4a2d0:8", "const:4:8"]]
- 00b4a2d0 ["CALLIND", null, ["register:0:8"]]
+ 00b4dc0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4dc0c ["INT_ADD", "register:40f0:8", ["const:b4dc0c:8", "const:4:8"]]
+ 00b4dc0c ["CALLIND", null, ["register:0:8"]]
- 00b4a2d0 bytes 00013fd6
+ 00b4dc0c bytes 00013fd6
- 00b4a2d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
- 00b4a2d4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4a2d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4dc10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b4dc10 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4dc10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4a2d4 bytes 9f4e06f9
+ 00b4dc10 bytes 9f8605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecf7d82eb49ebc9523ce8ba810660a7f"></a>

### [`00b4a2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md) → [`00b4dc24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc24.md) _ZN8firebase4util11class_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4dc64",
      "incomplete_value": true,
      "site": "00b4dc64",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a328",
      "incomplete_value": true,
      "site": "00b4a328",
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
            "const:c98:8"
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
      "definition_site": "00b4dc40",
      "incomplete_value": true,
      "site": "00b4dc40",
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
      "definition_site": "00b4a304",
      "incomplete_value": true,
      "site": "00b4a304",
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
      "definition_site": "00b4dc48",
      "incomplete_value": false,
      "site": "00b4dc5c",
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
            "const:de:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a30c",
      "incomplete_value": false,
      "site": "00b4a320",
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
            "const:47f:8"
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
      "00b4dc38",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dc48",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4dc64",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4dc38",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dc48",
      "PARAM",
      [
        "storage",
        "002a90de",
        null,
        "string"
      ]
    ],
    [
      "00b4dc64",
      "WRITE",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md#insn-00b4a320) · [`00b4a328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md#insn-00b4a328) · [`00b4a2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md#insn-00b4a2f4)
- 新版 [`00b4dc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc24.md#insn-00b4dc5c) · [`00b4dc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc24.md#insn-00b4dc64) · [`00b4dc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dc24.md#insn-00b4dc30)

~~~diff
- 00b4a320 ["INT_ADD", "register:40f0:8", ["const:b4a320:8", "const:4:8"]]
- 00b4a320 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4dc5c ["INT_ADD", "register:40f0:8", ["const:b4dc5c:8", "const:4:8"]]
+ 00b4dc5c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a320 bytes c8470494
+ 00b4dc5c bytes c1470494
- 00b4a328 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
- 00b4a328 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dc64 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b4dc64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a328 bytes 804e06f9
+ 00b4dc64 bytes 808605f9
- 00b4a2f4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4dc30 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4a2f4 bytes f42e0090
+ 00b4dc30 bytes 54300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f156b9a741f3329a5be28f9edb8d28d3"></a>

### [`00b4a394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md) → [`00b4dcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dcd0.md) _ZN8firebase4util11class_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4a3d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4dd10"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a3b0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a3a8",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a3b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4dd14"
      ]
    ],
    [
      "unmatched:00b4a3b8",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4dce4",
      "READ",
      [
        "storage",
        "01155b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dcec",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4dd14"
      ]
    ],
    [
      "00b4dcf4",
      "PARAM",
      [
        "storage",
        "002a90de",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md#insn-00b4a3b0) · [`00b4a3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md#insn-00b4a3cc) · [`00b4a3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md#insn-00b4a3d4)
- 新版 [`00b4dd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dcd0.md#insn-00b4dd08)

~~~diff
- 00b4a3b0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a3b0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a3b0 bytes 410100b5
- 00b4a3cc ["INT_ADD", "register:40f0:8", ["const:b4a3cc:8", "const:4:8"]]
- 00b4a3cc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4dd08 ["INT_ADD", "register:40f0:8", ["const:b4dd08:8", "const:4:8"]]
+ 00b4dd08 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a3cc bytes 9d470494
+ 00b4dd08 bytes 96470494
- 00b4a3d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
- 00b4a3d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a3d4 bytes 804e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66cde59880ff39e1fb5f252070c55a9f"></a>

### [`00b4a404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md) → [`00b4dd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd40.md) _ZN8firebase4util11class_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4dd5c",
      "incomplete_value": false,
      "site": "00b4dd60",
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
      "definition_site": "00b4a420",
      "incomplete_value": false,
      "site": "00b4a424",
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
      "definition_site": "00b4dd6c",
      "incomplete_value": true,
      "site": "00b4dd78",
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
      "definition_site": "00b4a430",
      "incomplete_value": true,
      "site": "00b4a43c",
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
      "00b4dd5c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4dd6c",
      "DATA",
      [
        "storage",
        "01126cb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4dd5c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4dd6c",
      "DATA",
      [
        "storage",
        "01155b28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a424) · [`00b4a41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a41c) · [`00b4a420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a420)
- 新版 [`00b4dd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd40.md#insn-00b4dd60) · [`00b4dd58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd40.md#insn-00b4dd58) · [`00b4dd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd40.md#insn-00b4dd5c)

~~~diff
- 00b4a424 ["INT_ADD", "register:40f0:8", ["const:b4a424:8", "const:4:8"]]
- 00b4a424 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4dd60 ["INT_ADD", "register:40f0:8", ["const:b4dd60:8", "const:4:8"]]
+ 00b4dd60 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4a424 bytes c3470494
+ 00b4dd60 bytes bc470494
- 00b4a41c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4dd58 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4a41c bytes e0bafff0
+ 00b4dd58 bytes e0baffb0
- 00b4a420 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4a420 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a420 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a420 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4dd5c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4dd5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4dd5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4dd5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a420 bytes 003c1691
+ 00b4dd5c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-061ac22b0d2c34f1fa306a55ed748755"></a>

### [`00b4a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md) → [`00b4dd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd7c.md) _ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4dda8",
      "incomplete_value": true,
      "site": "00b4dda8",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a46c",
      "incomplete_value": true,
      "site": "00b4a46c",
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
            "const:cc0:8"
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
      "definition_site": "00b4dd90",
      "incomplete_value": true,
      "site": "00b4dd90",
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
      "definition_site": "00b4a454",
      "incomplete_value": true,
      "site": "00b4a454",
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
      "definition_site": "00b4dd9c",
      "incomplete_value": false,
      "site": "00b4dda0",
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
            "const:fe6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a460",
      "incomplete_value": false,
      "site": "00b4a464",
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
            "const:32f:8"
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
      "00b4dd8c",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dd9c",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "00b4dda8",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4dd8c",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dd9c",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ],
    [
      "00b4dda8",
      "WRITE",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a464) · [`00b4a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a46c) · [`00b4a44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a44c)
- 新版 [`00b4dda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd7c.md#insn-00b4dda0) · [`00b4dda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd7c.md#insn-00b4dda8) · [`00b4dd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dd7c.md#insn-00b4dd88)

~~~diff
- 00b4a464 ["INT_ADD", "register:40f0:8", ["const:b4a464:8", "const:4:8"]]
- 00b4a464 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4dda0 ["INT_ADD", "register:40f0:8", ["const:b4dda0:8", "const:4:8"]]
+ 00b4dda0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a464 bytes 77470494
+ 00b4dda0 bytes 70470494
- 00b4a46c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00b4a46c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dda8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00b4dda8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a46c bytes 606206f9
+ 00b4dda8 bytes 609a05f9
- 00b4a44c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4dd88 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a44c bytes f32e0090
+ 00b4dd88 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-696330b5a8f6c6e836df7dddad816579"></a>

### [`00b4a480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md) → [`00b4ddbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddbc.md) _ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4dde8",
      "incomplete_value": true,
      "site": "00b4dde8",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a4ac",
      "incomplete_value": true,
      "site": "00b4a4ac",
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
            "const:cc0:8"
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
      "definition_site": "00b4ddd0",
      "incomplete_value": true,
      "site": "00b4ddd0",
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
      "definition_site": "00b4a494",
      "incomplete_value": true,
      "site": "00b4a494",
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
      "definition_site": "00b4ddd8",
      "incomplete_value": false,
      "site": "00b4dde0",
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
            "const:fe6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a49c",
      "incomplete_value": false,
      "site": "00b4a4a4",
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
            "const:32f:8"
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
      "00b4ddcc",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ddd8",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "00b4dde8",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ddcc",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ddd8",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ],
    [
      "00b4dde8",
      "WRITE",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a4a4) · [`00b4a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a4ac) · [`00b4a48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a48c)
- 新版 [`00b4dde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddbc.md#insn-00b4dde0) · [`00b4dde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddbc.md#insn-00b4dde8) · [`00b4ddc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddbc.md#insn-00b4ddc8)

~~~diff
- 00b4a4a4 ["INT_ADD", "register:40f0:8", ["const:b4a4a4:8", "const:4:8"]]
- 00b4a4a4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4dde0 ["INT_ADD", "register:40f0:8", ["const:b4dde0:8", "const:4:8"]]
+ 00b4dde0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a4a4 bytes 67470494
+ 00b4dde0 bytes 60470494
- 00b4a4ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00b4a4ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dde8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00b4dde8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a4ac bytes 606206f9
+ 00b4dde8 bytes 609a05f9
- 00b4a48c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ddc8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a48c bytes f32e0090
+ 00b4ddc8 bytes 53300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e1d0f445735ea4d34e82c8ef32d3711"></a>

### [`00b4a4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md) → [`00b4ddfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddfc.md) _ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00b4a4f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4de2c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4de10",
      "incomplete_value": true,
      "site": "00b4de10",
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
      "definition_site": "00b4a4d4",
      "incomplete_value": true,
      "site": "00b4a4d4",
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
      "00b4de0c",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a4e0",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4a4e8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4de0c",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4de1c",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ],
    [
      "00b4de24",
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

- 旧版 [`00b4a4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4d4) · [`00b4a4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4e8) · [`00b4a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4f0)
- 新版 [`00b4de10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4ddfc.md#insn-00b4de10)

~~~diff
- 00b4a4d4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a4d4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4de10 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4de10 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a4d4 bytes 080100b5
+ 00b4de10 bytes 080100b5
- 00b4a4e8 ["INT_ADD", "register:40f0:8", ["const:b4a4e8:8", "const:4:8"]]
- 00b4a4e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a4e8 bytes 56470494
- 00b4a4f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00b4a4f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a4f0 bytes 606206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d8ec63fb0004edd4251ed0af493381e"></a>

### [`00b4a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md) → [`00b4de40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de40.md) _ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b4a534"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4de70"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4de54",
      "incomplete_value": true,
      "site": "00b4de54",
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
      "definition_site": "00b4a518",
      "incomplete_value": true,
      "site": "00b4a518",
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
      "00b4de50",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a520",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4a534",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4de50",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4de5c",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ],
    [
      "00b4de70",
      "WRITE",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md#insn-00b4a518) · [`00b4a52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md#insn-00b4a52c) · [`00b4a534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md#insn-00b4a534)
- 新版 [`00b4de54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de40.md#insn-00b4de54) · [`00b4de68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de40.md#insn-00b4de68)

~~~diff
- 00b4a518 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a518 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4de54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4de54 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a518 bytes 080100b5
+ 00b4de54 bytes 080100b5
- 00b4a52c ["INT_ADD", "register:40f0:8", ["const:b4a52c:8", "const:4:8"]]
- 00b4a52c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4de68 ["INT_ADD", "register:40f0:8", ["const:b4de68:8", "const:4:8"]]
+ 00b4de68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a52c bytes 45470494
+ 00b4de68 bytes 3e470494
- 00b4a534 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00b4a534 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a534 bytes 606206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9954bba33c20dbab581c787190bd3a22"></a>

### [`00b4a554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md) → [`00b4de90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de90.md) _ZN8firebase4util16content_resolver15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4df18",
      "incomplete_value": true,
      "site": "00b4df18",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a5dc",
      "incomplete_value": true,
      "site": "00b4a5dc",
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
            "const:cc8:8"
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
      "definition_site": "00b4dec4",
      "incomplete_value": true,
      "site": "00b4ded0",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:b30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a588",
      "incomplete_value": true,
      "site": "00b4a594",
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
                "const:1126000:8"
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
      "00b4dea4",
      "READ",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dec4",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df18",
      "WRITE",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4dea4",
      "READ",
      [
        "storage",
        "01155b38",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dec4",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df18",
      "WRITE",
      [
        "storage",
        "01155b38",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a594) · [`00b4a5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a5dc) · [`00b4a564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a564)
- 新版 [`00b4ded0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de90.md#insn-00b4ded0) · [`00b4df18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de90.md#insn-00b4df18) · [`00b4dea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4de90.md#insn-00b4dea0)

~~~diff
- 00b4a594 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a594 ["INT_ADD", "register:40f0:8", ["const:b4a594:8", "const:4:8"]]
- 00b4a594 ["CALLIND", null, ["register:0:8"]]
+ 00b4ded0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ded0 ["INT_ADD", "register:40f0:8", ["const:b4ded0:8", "const:4:8"]]
+ 00b4ded0 ["CALLIND", null, ["register:0:8"]]
- 00b4a594 bytes 00013fd6
+ 00b4ded0 bytes 00013fd6
- 00b4a5dc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4a5dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cc8:8"]]
- 00b4a5dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4df18 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4df18 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b38:8"]]
+ 00b4df18 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4a5dc bytes a0223339
+ 00b4df18 bytes a0e22c39
- 00b4a564 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4dea0 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4a564 bytes f52e0090
+ 00b4dea0 bytes 55300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cee16166286f33b96bfb90e77e23a4d"></a>

### [`00b4a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md) → [`00b4df2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4df2c.md) _ZN8firebase4util16content_resolver12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.50% / 新版 72.50%

CFGの説明率　旧版 18.18% / 新版 20.00%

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
      "site": "00b4a62c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a67c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4df68"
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
      "00b4df40",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df4c",
      "READ",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4df54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4a630"
      ]
    ]
  ],
  "added": [
    [
      "00b4df40",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df4c",
      "READ",
      [
        "storage",
        "01155b38",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4df54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4df6c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md#insn-00b4a608) · [`00b4a628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md#insn-00b4a628) · [`00b4a62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md#insn-00b4a62c)
- 新版 [`00b4df44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4df2c.md#insn-00b4df44)

~~~diff
- 00b4a608 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a608 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
+ 00b4df44 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4df44 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b4a608 bytes c10300b4
+ 00b4df44 bytes c10300b4
- 00b4a628 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a628 ["INT_ADD", "register:40f0:8", ["const:b4a628:8", "const:4:8"]]
- 00b4a628 ["CALLIND", null, ["register:0:8"]]
- 00b4a628 bytes 00013fd6
- 00b4a62c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4a62c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4a62c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cc8:8"]]
- 00b4a62c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4a62c bytes bf223339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ba59272e3a6927d18a7842755043a83"></a>

### [`00b4a690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md) → [`00b4dfcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dfcc.md) _ZN8firebase4util16content_resolver14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b4a6d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e00c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a6ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a6a4",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a6ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e010"
      ]
    ],
    [
      "unmatched:00b4a6b4",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4dfe0",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dfe8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e010"
      ]
    ],
    [
      "00b4dff0",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md#insn-00b4a6ac) · [`00b4a6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md#insn-00b4a6c8) · [`00b4a6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md#insn-00b4a6d0)
- 新版 [`00b4e004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4d/00b4dfcc.md#insn-00b4e004)

~~~diff
- 00b4a6ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a6ac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a6ac bytes 410100b5
- 00b4a6c8 ["INT_ADD", "register:40f0:8", ["const:b4a6c8:8", "const:4:8"]]
- 00b4a6c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e004 ["INT_ADD", "register:40f0:8", ["const:b4e004:8", "const:4:8"]]
+ 00b4e004 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a6c8 bytes de460494
+ 00b4e004 bytes d7460494
- 00b4a6d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00b4a6d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a6d0 bytes 806206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-106a58c639b26fb82d973aaf858a248a"></a>

### [`00b4a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md) → [`00b4e03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e03c.md) _ZN8firebase4util16content_resolver11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4e058",
      "incomplete_value": false,
      "site": "00b4e05c",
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
      "definition_site": "00b4a71c",
      "incomplete_value": false,
      "site": "00b4a720",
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
      "definition_site": "00b4e068",
      "incomplete_value": true,
      "site": "00b4e074",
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
      "definition_site": "00b4a72c",
      "incomplete_value": true,
      "site": "00b4a738",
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
      "00b4e058",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4e068",
      "DATA",
      [
        "storage",
        "01126cd0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e058",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4e068",
      "DATA",
      [
        "storage",
        "01155b40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a720) · [`00b4a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a718) · [`00b4a71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a71c)
- 新版 [`00b4e05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e03c.md#insn-00b4e05c) · [`00b4e054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e03c.md#insn-00b4e054) · [`00b4e058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e03c.md#insn-00b4e058)

~~~diff
- 00b4a720 ["INT_ADD", "register:40f0:8", ["const:b4a720:8", "const:4:8"]]
- 00b4a720 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4e05c ["INT_ADD", "register:40f0:8", ["const:b4e05c:8", "const:4:8"]]
+ 00b4e05c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4a720 bytes 04470494
+ 00b4e05c bytes fd460494
- 00b4a718 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4e054 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4a718 bytes e0baffd0
+ 00b4e054 bytes c0bafff0
- 00b4a71c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4a71c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a71c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a71c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e058 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4e058 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e058 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e058 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a71c bytes 00600f91
+ 00b4e058 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c20b9bf5ea87bc2db09b4a7ce4fa93e"></a>

### [`00b4a73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md) → [`00b4e078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e078.md) _ZN8firebase4util16content_resolver13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4a77c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e0b8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a758"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a750",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a758",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e0bc"
      ]
    ],
    [
      "unmatched:00b4a760",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4e08c",
      "READ",
      [
        "storage",
        "01155b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e094",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e0bc"
      ]
    ],
    [
      "00b4e09c",
      "PARAM",
      [
        "storage",
        "002affe6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md#insn-00b4a758) · [`00b4a774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md#insn-00b4a774) · [`00b4a77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md#insn-00b4a77c)
- 新版 [`00b4e0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e078.md#insn-00b4e0b0)

~~~diff
- 00b4a758 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a758 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a758 bytes 410100b5
- 00b4a774 ["INT_ADD", "register:40f0:8", ["const:b4a774:8", "const:4:8"]]
- 00b4a774 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e0b0 ["INT_ADD", "register:40f0:8", ["const:b4e0b0:8", "const:4:8"]]
+ 00b4e0b0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a774 bytes b3460494
+ 00b4e0b0 bytes ac460494
- 00b4a77c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00b4a77c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a77c bytes 806206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e854730ad1ee89a2e6c60cb63d0a830"></a>

### [`00b4a7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md) → [`00b4e0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e0e8.md) _ZN8firebase4util16content_resolver10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4e104",
      "incomplete_value": false,
      "site": "00b4e108",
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
      "definition_site": "00b4a7c8",
      "incomplete_value": false,
      "site": "00b4a7cc",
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
      "definition_site": "00b4e114",
      "incomplete_value": true,
      "site": "00b4e120",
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
      "definition_site": "00b4a7d8",
      "incomplete_value": true,
      "site": "00b4a7e4",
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
      "00b4e104",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4e114",
      "DATA",
      [
        "storage",
        "01126ce0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e104",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e114",
      "DATA",
      [
        "storage",
        "01155b50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7cc) · [`00b4a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7c4) · [`00b4a7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7c8)
- 新版 [`00b4e108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e0e8.md#insn-00b4e108) · [`00b4e100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e0e8.md#insn-00b4e100) · [`00b4e104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e0e8.md#insn-00b4e104)

~~~diff
- 00b4a7cc ["INT_ADD", "register:40f0:8", ["const:b4a7cc:8", "const:4:8"]]
- 00b4a7cc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4e108 ["INT_ADD", "register:40f0:8", ["const:b4e108:8", "const:4:8"]]
+ 00b4e108 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4a7cc bytes d9460494
+ 00b4e108 bytes d2460494
- 00b4a7c4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4e100 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4a7c4 bytes e0bafff0
+ 00b4e100 bytes e0baff90
- 00b4a7c8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4a7c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a7c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a7c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e104 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4e104 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e104 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e104 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a7c8 bytes 003c1691
+ 00b4e104 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7978fdd2778fb863e67b80dd98c2bd22"></a>

### [`00b4a7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md) → [`00b4e124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e124.md) _ZN8firebase4util7context19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_1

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
      "definition_site": "00b4e150",
      "incomplete_value": true,
      "site": "00b4e150",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a814",
      "incomplete_value": true,
      "site": "00b4a814",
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
            "const:ce8:8"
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
      "definition_site": "00b4e138",
      "incomplete_value": true,
      "site": "00b4e138",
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
      "definition_site": "00b4a7fc",
      "incomplete_value": true,
      "site": "00b4a7fc",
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
      "definition_site": "00b4e144",
      "incomplete_value": false,
      "site": "00b4e148",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a808",
      "incomplete_value": false,
      "site": "00b4a80c",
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
            "const:11f:8"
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
      "00b4e134",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e144",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4e150",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e134",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e144",
      "PARAM",
      [
        "storage",
        "002aedd6",
        null,
        "string"
      ]
    ],
    [
      "00b4e150",
      "WRITE",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a80c) · [`00b4a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a814) · [`00b4a7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a7f4)
- 新版 [`00b4e148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e124.md#insn-00b4e148) · [`00b4e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e124.md#insn-00b4e150) · [`00b4e130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e124.md#insn-00b4e130)

~~~diff
- 00b4a80c ["INT_ADD", "register:40f0:8", ["const:b4a80c:8", "const:4:8"]]
- 00b4a80c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e148 ["INT_ADD", "register:40f0:8", ["const:b4e148:8", "const:4:8"]]
+ 00b4e148 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a80c bytes 8d460494
+ 00b4e148 bytes 86460494
- 00b4a814 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00b4a814 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e150 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00b4e150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a814 bytes 607606f9
+ 00b4e150 bytes 60ae05f9
- 00b4a7f4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e130 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a7f4 bytes f32e0090
+ 00b4e130 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a913b3f81a369cc84069953d014b1d3"></a>

### [`00b4a828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md) → [`00b4e164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e164.md) _ZN8firebase4util7context19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4e190",
      "incomplete_value": true,
      "site": "00b4e190",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a854",
      "incomplete_value": true,
      "site": "00b4a854",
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
            "const:ce8:8"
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
      "definition_site": "00b4e178",
      "incomplete_value": true,
      "site": "00b4e178",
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
      "definition_site": "00b4a83c",
      "incomplete_value": true,
      "site": "00b4a83c",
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
      "definition_site": "00b4e180",
      "incomplete_value": false,
      "site": "00b4e188",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a844",
      "incomplete_value": false,
      "site": "00b4a84c",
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
            "const:11f:8"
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
      "00b4e174",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e180",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4e190",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e174",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e180",
      "PARAM",
      [
        "storage",
        "002aedd6",
        null,
        "string"
      ]
    ],
    [
      "00b4e190",
      "WRITE",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a84c) · [`00b4a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a854) · [`00b4a834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a834)
- 新版 [`00b4e188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e164.md#insn-00b4e188) · [`00b4e190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e164.md#insn-00b4e190) · [`00b4e170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e164.md#insn-00b4e170)

~~~diff
- 00b4a84c ["INT_ADD", "register:40f0:8", ["const:b4a84c:8", "const:4:8"]]
- 00b4a84c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e188 ["INT_ADD", "register:40f0:8", ["const:b4e188:8", "const:4:8"]]
+ 00b4e188 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a84c bytes 7d460494
+ 00b4e188 bytes 76460494
- 00b4a854 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00b4a854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e190 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00b4e190 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a854 bytes 607606f9
+ 00b4e190 bytes 60ae05f9
- 00b4a834 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e170 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a834 bytes f32e0090
+ 00b4e170 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e42213f1856673fd142149cf7889301"></a>

### [`00b4a8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md) → [`00b4e1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e1e8.md) _ZN8firebase4util7context10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e218",
      "incomplete_value": true,
      "site": "00b4e218",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a8dc",
      "incomplete_value": true,
      "site": "00b4a8dc",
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
            "const:ce8:8"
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
      "definition_site": "00b4e1fc",
      "incomplete_value": true,
      "site": "00b4e1fc",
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
      "definition_site": "00b4a8c0",
      "incomplete_value": true,
      "site": "00b4a8c0",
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
      "definition_site": "00b4e204",
      "incomplete_value": false,
      "site": "00b4e210",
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
            "const:dd6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a8c8",
      "incomplete_value": false,
      "site": "00b4a8d4",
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
            "const:11f:8"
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
      "00b4e1f8",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e204",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4e218",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e1f8",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e204",
      "PARAM",
      [
        "storage",
        "002aedd6",
        null,
        "string"
      ]
    ],
    [
      "00b4e218",
      "WRITE",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8d4) · [`00b4a8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8dc) · [`00b4a8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8b8)
- 新版 [`00b4e210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e1e8.md#insn-00b4e210) · [`00b4e218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e1e8.md#insn-00b4e218) · [`00b4e1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e1e8.md#insn-00b4e1f4)

~~~diff
- 00b4a8d4 ["INT_ADD", "register:40f0:8", ["const:b4a8d4:8", "const:4:8"]]
- 00b4a8d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e210 ["INT_ADD", "register:40f0:8", ["const:b4e210:8", "const:4:8"]]
+ 00b4e210 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4a8d4 bytes 5b460494
+ 00b4e210 bytes 54460494
- 00b4a8dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
- 00b4a8dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e218 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00b4e218 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a8dc bytes 607606f9
+ 00b4e218 bytes 60ae05f9
- 00b4a8b8 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e1f4 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4a8b8 bytes f32e0090
+ 00b4e1f4 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7172ae9b9d1efa80e10b51d90d6ca58"></a>

### [`00b4a8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md) → [`00b4e238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e238.md) _ZN8firebase4util7context15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e2c0",
      "incomplete_value": true,
      "site": "00b4e2c0",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a984",
      "incomplete_value": true,
      "site": "00b4a984",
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
            "const:cf0:8"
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
      "definition_site": "00b4e26c",
      "incomplete_value": true,
      "site": "00b4e278",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a930",
      "incomplete_value": true,
      "site": "00b4a93c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ce8:8"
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
      "00b4e24c",
      "READ",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e26c",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e2c0",
      "WRITE",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e24c",
      "READ",
      [
        "storage",
        "01155b60",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e26c",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e2c0",
      "WRITE",
      [
        "storage",
        "01155b60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a93c) · [`00b4a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a984) · [`00b4a90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a90c)
- 新版 [`00b4e278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e238.md#insn-00b4e278) · [`00b4e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e238.md#insn-00b4e2c0) · [`00b4e248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e238.md#insn-00b4e248)

~~~diff
- 00b4a93c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a93c ["INT_ADD", "register:40f0:8", ["const:b4a93c:8", "const:4:8"]]
- 00b4a93c ["CALLIND", null, ["register:0:8"]]
+ 00b4e278 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e278 ["INT_ADD", "register:40f0:8", ["const:b4e278:8", "const:4:8"]]
+ 00b4e278 ["CALLIND", null, ["register:0:8"]]
- 00b4a93c bytes 00013fd6
+ 00b4e278 bytes 00013fd6
- 00b4a984 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4a984 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cf0:8"]]
- 00b4a984 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4e2c0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4e2c0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b60:8"]]
+ 00b4e2c0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4a984 bytes a0c23339
+ 00b4e2c0 bytes a0822d39
- 00b4a90c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4e248 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4a90c bytes f52e0090
+ 00b4e248 bytes 353000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb4dc20c484f955ca789499e23cf6017"></a>

### [`00b4a998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md) → [`00b4e2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e2d4.md) _ZN8firebase4util7context12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 82.50% / 新版 82.50%

CFGの説明率　旧版 77.78% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件, `unresolved_store_alignment` 5件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a998"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a99c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a99c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a998",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4a99c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4a9a0",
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
      "00b4e2d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4e2d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4e2dc",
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

- 旧版 [`00b4a998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4a998) · [`00b4a99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4a99c) · [`00b4a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4a9a0)

~~~diff
- 00b4a998 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b4a998 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4a998 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4a998 bytes f50f1df8
- 00b4a99c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4a99c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4a99c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4a99c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4a99c bytes f44f01a9
- 00b4a9a0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4a9a0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4a9a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4a9a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4a9a0 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45d8e39606e458dcc6affc5d76aaf39c"></a>

### [`00b4aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md) → [`00b4e374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e374.md) _ZN8firebase4util7context14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4aa78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e3b4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aa54"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4aa4c",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4aa54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e3b8"
      ]
    ],
    [
      "unmatched:00b4aa5c",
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
      "00b4e388",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e390",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e3b8"
      ]
    ],
    [
      "00b4e398",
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

- 旧版 [`00b4aa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa54) · [`00b4aa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa70) · [`00b4aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa78)
- 新版 [`00b4e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e374.md#insn-00b4e3ac)

~~~diff
- 00b4aa54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4aa54 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4aa54 bytes 410100b5
- 00b4aa70 ["INT_ADD", "register:40f0:8", ["const:b4aa70:8", "const:4:8"]]
- 00b4aa70 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e3ac ["INT_ADD", "register:40f0:8", ["const:b4e3ac:8", "const:4:8"]]
+ 00b4e3ac ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4aa70 bytes f4450494
+ 00b4e3ac bytes ed450494
- 00b4aa78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
- 00b4aa78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4aa78 bytes 807606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0002378758798c80835085cce2f89145"></a>

### [`00b4aaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md) → [`00b4e3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e3e4.md) _ZN8firebase4util7context11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c870.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60190.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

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
      "definition_site": "00b4e400",
      "incomplete_value": false,
      "site": "00b4e404",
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
      "definition_site": "00b4aac4",
      "incomplete_value": false,
      "site": "00b4aac8",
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
      "definition_site": "00b4e410",
      "incomplete_value": true,
      "site": "00b4e41c",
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
      "definition_site": "00b4aad4",
      "incomplete_value": true,
      "site": "00b4aae0",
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
      "00b4e400",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4e410",
      "DATA",
      [
        "storage",
        "01126cf8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e400",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4e410",
      "DATA",
      [
        "storage",
        "01155b68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4aac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aac8) · [`00b4aac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aac0) · [`00b4aac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aac4)
- 新版 [`00b4e404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e3e4.md#insn-00b4e404) · [`00b4e3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e3e4.md#insn-00b4e3fc) · [`00b4e400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e3e4.md#insn-00b4e400)

~~~diff
- 00b4aac8 ["INT_ADD", "register:40f0:8", ["const:b4aac8:8", "const:4:8"]]
- 00b4aac8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4e404 ["INT_ADD", "register:40f0:8", ["const:b4e404:8", "const:4:8"]]
+ 00b4e404 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4aac8 bytes 1a460494
+ 00b4e404 bytes 13460494
- 00b4aac0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4e3fc ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4aac0 bytes e0baffd0
+ 00b4e3fc bytes c0bafff0
- 00b4aac4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4aac4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4aac4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4aac4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e400 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4e400 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e400 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e400 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4aac4 bytes 00600f91
+ 00b4e400 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94cab95a5323a61a59b3d81d503b9b95"></a>

### [`00b4aae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md) → [`00b4e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e420.md) _ZN8firebase4util7context13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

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
      "site": "00b4ab24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e460"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4aaf8",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4ab00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e464"
      ]
    ],
    [
      "unmatched:00b4ab08",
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
      "00b4e434",
      "READ",
      [
        "storage",
        "01155b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e43c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e464"
      ]
    ],
    [
      "00b4e444",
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

- 旧版 [`00b4ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4ab00) · [`00b4ab1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4ab1c) · [`00b4ab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4ab24)
- 新版 [`00b4e458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e420.md#insn-00b4e458)

~~~diff
- 00b4ab00 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4ab00 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4ab00 bytes 410100b5
- 00b4ab1c ["INT_ADD", "register:40f0:8", ["const:b4ab1c:8", "const:4:8"]]
- 00b4ab1c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e458 ["INT_ADD", "register:40f0:8", ["const:b4e458:8", "const:4:8"]]
+ 00b4e458 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ab1c bytes c9450494
+ 00b4e458 bytes c2450494
- 00b4ab24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
- 00b4ab24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ab24 bytes 807606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c73e23e85c1cc351058f1247578da61"></a>

### [`00b4ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md) → [`00b4e4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e4cc.md) _ZN8firebase4util6cursor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4e4f8",
      "incomplete_value": true,
      "site": "00b4e4f8",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4abbc",
      "incomplete_value": true,
      "site": "00b4abbc",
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
            "const:d18:8"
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
      "definition_site": "00b4e4e0",
      "incomplete_value": true,
      "site": "00b4e4e0",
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
      "definition_site": "00b4aba4",
      "incomplete_value": true,
      "site": "00b4aba4",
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
      "definition_site": "00b4e4ec",
      "incomplete_value": false,
      "site": "00b4e4f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:7d5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4abb0",
      "incomplete_value": false,
      "site": "00b4abb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b0a:8"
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
      "00b4e4dc",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e4ec",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4e4f8",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e4dc",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e4ec",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ],
    [
      "00b4e4f8",
      "WRITE",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4abb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4abb4) · [`00b4abbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4abbc) · [`00b4ab9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4ab9c)
- 新版 [`00b4e4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e4cc.md#insn-00b4e4f0) · [`00b4e4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e4cc.md#insn-00b4e4f8) · [`00b4e4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e4cc.md#insn-00b4e4d8)

~~~diff
- 00b4abb4 ["INT_ADD", "register:40f0:8", ["const:b4abb4:8", "const:4:8"]]
- 00b4abb4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e4f0 ["INT_ADD", "register:40f0:8", ["const:b4e4f0:8", "const:4:8"]]
+ 00b4e4f0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4abb4 bytes a3450494
+ 00b4e4f0 bytes 9c450494
- 00b4abbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
- 00b4abbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e4f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00b4e4f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4abbc bytes 608e06f9
+ 00b4e4f8 bytes 60c605f9
- 00b4ab9c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e4d8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ab9c bytes f32e0090
+ 00b4e4d8 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7a439e3e8af7958c67e77eff6632459"></a>

### [`00b4abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md) → [`00b4e50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e50c.md) _ZN8firebase4util6cursor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4e538",
      "incomplete_value": true,
      "site": "00b4e538",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4abfc",
      "incomplete_value": true,
      "site": "00b4abfc",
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
            "const:d18:8"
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
      "definition_site": "00b4e520",
      "incomplete_value": true,
      "site": "00b4e520",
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
      "definition_site": "00b4abe4",
      "incomplete_value": true,
      "site": "00b4abe4",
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
      "definition_site": "00b4e528",
      "incomplete_value": false,
      "site": "00b4e530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:7d5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4abec",
      "incomplete_value": false,
      "site": "00b4abf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b0a:8"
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
      "00b4e51c",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e528",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4e538",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e51c",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e528",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ],
    [
      "00b4e538",
      "WRITE",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4abf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abf4) · [`00b4abfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abfc) · [`00b4abdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abdc)
- 新版 [`00b4e530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e50c.md#insn-00b4e530) · [`00b4e538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e50c.md#insn-00b4e538) · [`00b4e518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e50c.md#insn-00b4e518)

~~~diff
- 00b4abf4 ["INT_ADD", "register:40f0:8", ["const:b4abf4:8", "const:4:8"]]
- 00b4abf4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e530 ["INT_ADD", "register:40f0:8", ["const:b4e530:8", "const:4:8"]]
+ 00b4e530 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4abf4 bytes 93450494
+ 00b4e530 bytes 8c450494
- 00b4abfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
- 00b4abfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e538 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00b4e538 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4abfc bytes 608e06f9
+ 00b4e538 bytes 60c605f9
- 00b4abdc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e518 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4abdc bytes f32e0090
+ 00b4e518 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-467ae311df08a98a1198b88d1f88a30b"></a>

### [`00b4ac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md) → [`00b4e54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e54c.md) _ZN8firebase4util6cursor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4e57c",
      "incomplete_value": true,
      "site": "00b4e57c",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ac40",
      "incomplete_value": true,
      "site": "00b4ac40",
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
            "const:d18:8"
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
      "definition_site": "00b4e560",
      "incomplete_value": true,
      "site": "00b4e560",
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
      "definition_site": "00b4ac24",
      "incomplete_value": true,
      "site": "00b4ac24",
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
      "definition_site": "00b4e56c",
      "incomplete_value": false,
      "site": "00b4e574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:7d5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ac30",
      "incomplete_value": false,
      "site": "00b4ac38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b0a:8"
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
      "00b4e55c",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e56c",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4e57c",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e55c",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e56c",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ],
    [
      "00b4e57c",
      "WRITE",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ac38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac38) · [`00b4ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac40) · [`00b4ac1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac1c)
- 新版 [`00b4e574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e54c.md#insn-00b4e574) · [`00b4e57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e54c.md#insn-00b4e57c) · [`00b4e558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e54c.md#insn-00b4e558)

~~~diff
- 00b4ac38 ["INT_ADD", "register:40f0:8", ["const:b4ac38:8", "const:4:8"]]
- 00b4ac38 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e574 ["INT_ADD", "register:40f0:8", ["const:b4e574:8", "const:4:8"]]
+ 00b4e574 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ac38 bytes 82450494
+ 00b4e574 bytes 7b450494
- 00b4ac40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
- 00b4ac40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e57c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00b4e57c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ac40 bytes 608e06f9
+ 00b4e57c bytes 60c605f9
- 00b4ac1c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e558 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ac1c bytes f32e0090
+ 00b4e558 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b78640ea3b415d00757859ba3e47ce38"></a>

### [`00b4ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md) → [`00b4e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e590.md) _ZN8firebase4util6cursor10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00b4ac84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e5c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e5a4",
      "incomplete_value": true,
      "site": "00b4e5a4",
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
      "definition_site": "00b4ac68",
      "incomplete_value": true,
      "site": "00b4ac68",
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
      "00b4e5a0",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4ac70",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4ac84",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e5a0",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e5ac",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ],
    [
      "00b4e5c0",
      "WRITE",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md#insn-00b4ac68) · [`00b4ac7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md#insn-00b4ac7c) · [`00b4ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md#insn-00b4ac84)
- 新版 [`00b4e5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e590.md#insn-00b4e5a4) · [`00b4e5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e590.md#insn-00b4e5b8)

~~~diff
- 00b4ac68 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4ac68 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4e5a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4e5a4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4ac68 bytes 080100b5
+ 00b4e5a4 bytes 080100b5
- 00b4ac7c ["INT_ADD", "register:40f0:8", ["const:b4ac7c:8", "const:4:8"]]
- 00b4ac7c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e5b8 ["INT_ADD", "register:40f0:8", ["const:b4e5b8:8", "const:4:8"]]
+ 00b4e5b8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ac7c bytes 71450494
+ 00b4e5b8 bytes 6a450494
- 00b4ac84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
- 00b4ac84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ac84 bytes 608e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65be6616bc6a9c3a0aacf4ffc7231b2c"></a>

### [`00b4aca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md) → [`00b4e5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e5e0.md) _ZN8firebase4util6cursor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e668",
      "incomplete_value": true,
      "site": "00b4e668",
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
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad2c",
      "incomplete_value": true,
      "site": "00b4ad2c",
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
            "const:d20:8"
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
      "definition_site": "00b4e614",
      "incomplete_value": true,
      "site": "00b4e620",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:b88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4acd8",
      "incomplete_value": true,
      "site": "00b4ace4",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:d18:8"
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
      "00b4e5f4",
      "READ",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e614",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e668",
      "WRITE",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e5f4",
      "READ",
      [
        "storage",
        "01155b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e614",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e668",
      "WRITE",
      [
        "storage",
        "01155b90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ace4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md#insn-00b4ace4) · [`00b4ad2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md#insn-00b4ad2c) · [`00b4acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md#insn-00b4acb4)
- 新版 [`00b4e620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e5e0.md#insn-00b4e620) · [`00b4e668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e5e0.md#insn-00b4e668) · [`00b4e5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e5e0.md#insn-00b4e5f0)

~~~diff
- 00b4ace4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ace4 ["INT_ADD", "register:40f0:8", ["const:b4ace4:8", "const:4:8"]]
- 00b4ace4 ["CALLIND", null, ["register:0:8"]]
+ 00b4e620 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e620 ["INT_ADD", "register:40f0:8", ["const:b4e620:8", "const:4:8"]]
+ 00b4e620 ["CALLIND", null, ["register:0:8"]]
- 00b4ace4 bytes 00013fd6
+ 00b4e620 bytes 00013fd6
- 00b4ad2c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ad2c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d20:8"]]
- 00b4ad2c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4e668 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4e668 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b90:8"]]
+ 00b4e668 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ad2c bytes a0823439
+ 00b4e668 bytes a0422e39
- 00b4acb4 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4e5f0 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4acb4 bytes f52e0090
+ 00b4e5f0 bytes 353000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2474eb044bf2e737f8692648e1afeee"></a>

### [`00b4ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ad40.md) → [`00b4e67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e67c.md) _ZN8firebase4util6cursor12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 40.00% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ad7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e708",
      "incomplete_value": true,
      "site": "00b4e708",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4adcc",
      "incomplete_value": true,
      "site": "00b4adcc",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e6b8"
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
      "00b4e690",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e69c",
      "READ",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4ad7c",
      "WRITE",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e690",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e69c",
      "READ",
      [
        "storage",
        "01155b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e6b8",
      "WRITE",
      [
        "storage",
        "01155b90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ad58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ad40.md#insn-00b4ad58) · [`00b4ad7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ad40.md#insn-00b4ad7c) · [`00b4ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ad40.md#insn-00b4ad94)
- 新版 [`00b4e694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e67c.md#insn-00b4e694)

~~~diff
- 00b4ad58 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4ad58 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4e694 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4e694 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b4ad58 bytes c10300b4
+ 00b4e694 bytes c10300b4
- 00b4ad7c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4ad7c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4ad7c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d20:8"]]
- 00b4ad7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4ad7c bytes bf823439
- 00b4ad94 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00b4ad94 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d6f71c19f9fcb7691705cfa59973d0c"></a>

### [`00b4ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ade0.md) → [`00b4e71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e71c.md) _ZN8firebase4util6cursor14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4ae20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e75c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4adfc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4adf4",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4adfc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e760"
      ]
    ],
    [
      "unmatched:00b4ae04",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4e730",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e738",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e760"
      ]
    ],
    [
      "00b4e740",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ade0.md#insn-00b4adfc) · [`00b4ae18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ade0.md#insn-00b4ae18) · [`00b4ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ade0.md#insn-00b4ae20)
- 新版 [`00b4e754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e71c.md#insn-00b4e754)

~~~diff
- 00b4adfc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4adfc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4adfc bytes 410100b5
- 00b4ae18 ["INT_ADD", "register:40f0:8", ["const:b4ae18:8", "const:4:8"]]
- 00b4ae18 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e754 ["INT_ADD", "register:40f0:8", ["const:b4e754:8", "const:4:8"]]
+ 00b4e754 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ae18 bytes 0a450494
+ 00b4e754 bytes 03450494
- 00b4ae20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d18:8"]]
- 00b4ae20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ae20 bytes 808e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d462241b16272fdb78d840c78fe4830a"></a>

### [`00b4ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae8c.md) → [`00b4e7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e7c8.md) _ZN8firebase4util6cursor13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4aecc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e808"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aea8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4aea0",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4aea8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e80c"
      ]
    ],
    [
      "unmatched:00b4aeb0",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4e7dc",
      "READ",
      [
        "storage",
        "01155b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e7e4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4e80c"
      ]
    ],
    [
      "00b4e7ec",
      "PARAM",
      [
        "storage",
        "002a47d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4aea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae8c.md#insn-00b4aea8) · [`00b4aec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae8c.md#insn-00b4aec4) · [`00b4aecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae8c.md#insn-00b4aecc)
- 新版 [`00b4e800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e7c8.md#insn-00b4e800)

~~~diff
- 00b4aea8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4aea8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4aea8 bytes 410100b5
- 00b4aec4 ["INT_ADD", "register:40f0:8", ["const:b4aec4:8", "const:4:8"]]
- 00b4aec4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e800 ["INT_ADD", "register:40f0:8", ["const:b4e800:8", "const:4:8"]]
+ 00b4e800 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4aec4 bytes df440494
+ 00b4e800 bytes d8440494
- 00b4aecc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d18:8"]]
- 00b4aecc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4aecc bytes 808e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc67a777ed25ca9781b1ad005ec5b72a"></a>

### [`00b4aefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aefc.md) → [`00b4e838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e838.md) _ZN8firebase4util6cursor10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4e854",
      "incomplete_value": false,
      "site": "00b4e858",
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
      "definition_site": "00b4af18",
      "incomplete_value": false,
      "site": "00b4af1c",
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
      "definition_site": "00b4e864",
      "incomplete_value": true,
      "site": "00b4e870",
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
      "definition_site": "00b4af28",
      "incomplete_value": true,
      "site": "00b4af34",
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
      "00b4e854",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4e864",
      "DATA",
      [
        "storage",
        "01126d48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e854",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e864",
      "DATA",
      [
        "storage",
        "01155bb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4af1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aefc.md#insn-00b4af1c) · [`00b4af14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aefc.md#insn-00b4af14) · [`00b4af18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aefc.md#insn-00b4af18)
- 新版 [`00b4e858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e838.md#insn-00b4e858) · [`00b4e850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e838.md#insn-00b4e850) · [`00b4e854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e838.md#insn-00b4e854)

~~~diff
- 00b4af1c ["INT_ADD", "register:40f0:8", ["const:b4af1c:8", "const:4:8"]]
- 00b4af1c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4e858 ["INT_ADD", "register:40f0:8", ["const:b4e858:8", "const:4:8"]]
+ 00b4e858 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4af1c bytes 05450494
+ 00b4e858 bytes fe440494
- 00b4af14 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4e850 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4af14 bytes e0bafff0
+ 00b4e850 bytes e0baff90
- 00b4af18 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4af18 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4af18 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4af18 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e854 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4e854 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e854 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e854 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4af18 bytes 003c1691
+ 00b4e854 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a3a07358e2f6869f31f19c1391ec9e9"></a>

### [`00b4af38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md) → [`00b4e874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e874.md) _ZN8firebase4util4date19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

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
      "definition_site": "00b4e8a0",
      "incomplete_value": true,
      "site": "00b4e8a0",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4af64",
      "incomplete_value": true,
      "site": "00b4af64",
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
            "const:d50:8"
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
      "definition_site": "00b4e888",
      "incomplete_value": true,
      "site": "00b4e888",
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
      "definition_site": "00b4af4c",
      "incomplete_value": true,
      "site": "00b4af4c",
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
      "definition_site": "00b4e894",
      "incomplete_value": false,
      "site": "00b4e898",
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
            "const:ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4af58",
      "incomplete_value": false,
      "site": "00b4af5c",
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
            "const:48f:8"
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
      "00b4e884",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e894",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "00b4e8a0",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e884",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e894",
      "PARAM",
      [
        "storage",
        "002a90ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e8a0",
      "WRITE",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af5c) · [`00b4af64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af64) · [`00b4af44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af44)
- 新版 [`00b4e898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e874.md#insn-00b4e898) · [`00b4e8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e874.md#insn-00b4e8a0) · [`00b4e880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e874.md#insn-00b4e880)

~~~diff
- 00b4af5c ["INT_ADD", "register:40f0:8", ["const:b4af5c:8", "const:4:8"]]
- 00b4af5c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e898 ["INT_ADD", "register:40f0:8", ["const:b4e898:8", "const:4:8"]]
+ 00b4e898 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4af5c bytes b9440494
+ 00b4e898 bytes b2440494
- 00b4af64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
- 00b4af64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e8a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b4e8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4af64 bytes 60aa06f9
+ 00b4e8a0 bytes 60e205f9
- 00b4af44 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e880 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4af44 bytes f32e0090
+ 00b4e880 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93de84a4169a5002225f27ba7f75a02d"></a>

### [`00b4af78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md) → [`00b4e8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8b4.md) _ZN8firebase4util4date19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00b4afa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e8e0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e8c8",
      "incomplete_value": true,
      "site": "00b4e8c8",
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
      "definition_site": "00b4af8c",
      "incomplete_value": true,
      "site": "00b4af8c",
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
      "00b4e8c4",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4af94",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4af9c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4e8c4",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e8d0",
      "PARAM",
      [
        "storage",
        "002a90ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e8d8",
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

- 旧版 [`00b4af8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md#insn-00b4af8c) · [`00b4af9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md#insn-00b4af9c) · [`00b4afa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md#insn-00b4afa4)
- 新版 [`00b4e8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8b4.md#insn-00b4e8c8)

~~~diff
- 00b4af8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4af8c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4e8c8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4e8c8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4af8c bytes e80000b5
+ 00b4e8c8 bytes e80000b5
- 00b4af9c ["INT_ADD", "register:40f0:8", ["const:b4af9c:8", "const:4:8"]]
- 00b4af9c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4af9c bytes a9440494
- 00b4afa4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
- 00b4afa4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4afa4 bytes 60aa06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b86ec2a6be087304e6b1c200087735be"></a>

### [`00b4afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md) → [`00b4e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8f4.md) _ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4e924",
      "incomplete_value": true,
      "site": "00b4e924",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4afe8",
      "incomplete_value": true,
      "site": "00b4afe8",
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
            "const:d50:8"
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
      "definition_site": "00b4e908",
      "incomplete_value": true,
      "site": "00b4e908",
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
      "definition_site": "00b4afcc",
      "incomplete_value": true,
      "site": "00b4afcc",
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
      "definition_site": "00b4e914",
      "incomplete_value": false,
      "site": "00b4e91c",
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
            "const:ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4afd8",
      "incomplete_value": false,
      "site": "00b4afe0",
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
            "const:48f:8"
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
      "00b4e904",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e914",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "00b4e924",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e904",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e914",
      "PARAM",
      [
        "storage",
        "002a90ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e924",
      "WRITE",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afe0) · [`00b4afe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afe8) · [`00b4afc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afc4)
- 新版 [`00b4e91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8f4.md#insn-00b4e91c) · [`00b4e924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8f4.md#insn-00b4e924) · [`00b4e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e8f4.md#insn-00b4e900)

~~~diff
- 00b4afe0 ["INT_ADD", "register:40f0:8", ["const:b4afe0:8", "const:4:8"]]
- 00b4afe0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e91c ["INT_ADD", "register:40f0:8", ["const:b4e91c:8", "const:4:8"]]
+ 00b4e91c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4afe0 bytes 98440494
+ 00b4e91c bytes 91440494
- 00b4afe8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
- 00b4afe8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e924 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b4e924 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4afe8 bytes 60aa06f9
+ 00b4e924 bytes 60e205f9
- 00b4afc4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e900 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4afc4 bytes f32e0090
+ 00b4e900 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15e56857d109653e9d8060935cda30fd"></a>

### [`00b4affc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md) → [`00b4e938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e938.md) _ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b4b02c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4e968"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e94c",
      "incomplete_value": true,
      "site": "00b4e94c",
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
      "definition_site": "00b4b010",
      "incomplete_value": true,
      "site": "00b4b010",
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
      "00b4e948",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4b018",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4b02c",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e948",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e954",
      "PARAM",
      [
        "storage",
        "002a90ee",
        null,
        "string"
      ]
    ],
    [
      "00b4e968",
      "WRITE",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md#insn-00b4b010) · [`00b4b024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md#insn-00b4b024) · [`00b4b02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md#insn-00b4b02c)
- 新版 [`00b4e94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e938.md#insn-00b4e94c) · [`00b4e960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e938.md#insn-00b4e960)

~~~diff
- 00b4b010 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4b010 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4e94c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4e94c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4b010 bytes 080100b5
+ 00b4e94c bytes 080100b5
- 00b4b024 ["INT_ADD", "register:40f0:8", ["const:b4b024:8", "const:4:8"]]
- 00b4b024 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4e960 ["INT_ADD", "register:40f0:8", ["const:b4e960:8", "const:4:8"]]
+ 00b4e960 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b024 bytes 87440494
+ 00b4e960 bytes 80440494
- 00b4b02c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
- 00b4b02c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b02c bytes 60aa06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55fa899b83bbc6fee62d16e3fea7256a"></a>

### [`00b4b04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md) → [`00b4e988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e988.md) _ZN8firebase4util4date15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 33.33% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ea10",
      "incomplete_value": true,
      "site": "00b4ea10",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0d4",
      "incomplete_value": true,
      "site": "00b4b0d4",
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
            "const:d58:8"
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
      "definition_site": "00b4e9bc",
      "incomplete_value": true,
      "site": "00b4e9c8",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:bc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b080",
      "incomplete_value": true,
      "site": "00b4b08c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:d50:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b0a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4e99c",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4b080",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea10",
      "WRITE",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e99c",
      "READ",
      [
        "storage",
        "01155bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e9bc",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea10",
      "WRITE",
      [
        "storage",
        "01155bc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md#insn-00b4b08c) · [`00b4b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md#insn-00b4b0a0) · [`00b4b0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md#insn-00b4b0d4)
- 新版 [`00b4e9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e988.md#insn-00b4e9c8) · [`00b4ea10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4e988.md#insn-00b4ea10)

~~~diff
- 00b4b08c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b08c ["INT_ADD", "register:40f0:8", ["const:b4b08c:8", "const:4:8"]]
- 00b4b08c ["CALLIND", null, ["register:0:8"]]
+ 00b4e9c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e9c8 ["INT_ADD", "register:40f0:8", ["const:b4e9c8:8", "const:4:8"]]
+ 00b4e9c8 ["CALLIND", null, ["register:0:8"]]
- 00b4b08c bytes 00013fd6
+ 00b4e9c8 bytes 00013fd6
- 00b4b0a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b0a0 ["INT_ADD", "register:40f0:8", ["const:b4b0a0:8", "const:4:8"]]
- 00b4b0a0 ["CALLIND", null, ["register:0:8"]]
- 00b4b0a0 bytes 00013fd6
- 00b4b0d4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b0d4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d58:8"]]
- 00b4b0d4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ea10 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ea10 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bc8:8"]]
+ 00b4ea10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b0d4 bytes a0623539
+ 00b4ea10 bytes a0222f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5c1269ceb92557f897b302ebcb6ea04"></a>

### [`00b4b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b0e8.md) → [`00b4ea24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ea24.md) _ZN8firebase4util4date12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 70.00% / 新版 77.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ea60",
      "incomplete_value": true,
      "site": "00b4ea60",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b124",
      "incomplete_value": true,
      "site": "00b4b124",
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
            "const:d58:8"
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
      "definition_site": "00b4eab0",
      "incomplete_value": true,
      "site": "00b4eab0",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b174",
      "incomplete_value": true,
      "site": "00b4b174",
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
            "const:d50:8"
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
      "definition_site": "00b4ea3c",
      "incomplete_value": true,
      "site": "00b4ea3c",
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
      "definition_site": "00b4b100",
      "incomplete_value": true,
      "site": "00b4b100",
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
      "00b4ea38",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea44",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ea60",
      "WRITE",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ea38",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea44",
      "READ",
      [
        "storage",
        "01155bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ea60",
      "WRITE",
      [
        "storage",
        "01155bc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b0e8.md#insn-00b4b100) · [`00b4b124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b0e8.md#insn-00b4b124) · [`00b4b14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b0e8.md#insn-00b4b14c)
- 新版 [`00b4ea3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ea24.md#insn-00b4ea3c) · [`00b4ea60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ea24.md#insn-00b4ea60)

~~~diff
- 00b4b100 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4b100 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4ea3c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4ea3c ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b4b100 bytes c10300b4
+ 00b4ea3c bytes c10300b4
- 00b4b124 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b124 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b124 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d58:8"]]
- 00b4b124 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4ea60 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4ea60 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4ea60 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bc8:8"]]
+ 00b4ea60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b124 bytes bf623539
+ 00b4ea60 bytes bf222f39
- 00b4b14c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b14c ["INT_ADD", "register:40f0:8", ["const:b4b14c:8", "const:4:8"]]
- 00b4b14c ["CALLIND", null, ["register:0:8"]]
- 00b4b14c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3cedb7092f86937ba94e451e22e20e0"></a>

### [`00b4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md) → [`00b4eac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eac4.md) _ZN8firebase4util4date14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4eb04",
      "incomplete_value": true,
      "site": "00b4eb04",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b1c8",
      "incomplete_value": true,
      "site": "00b4b1c8",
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
            "const:d50:8"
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
      "definition_site": "00b4eae0",
      "incomplete_value": true,
      "site": "00b4eae0",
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
      "definition_site": "00b4b1a4",
      "incomplete_value": true,
      "site": "00b4b1a4",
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
      "definition_site": "00b4eae8",
      "incomplete_value": false,
      "site": "00b4eafc",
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
            "const:ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b1ac",
      "incomplete_value": false,
      "site": "00b4b1c0",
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
            "const:48f:8"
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
      "00b4ead8",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eae8",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "00b4eb04",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ead8",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eae8",
      "PARAM",
      [
        "storage",
        "002a90ee",
        null,
        "string"
      ]
    ],
    [
      "00b4eb04",
      "WRITE",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md#insn-00b4b1c0) · [`00b4b1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md#insn-00b4b1c8) · [`00b4b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md#insn-00b4b194)
- 新版 [`00b4eafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eac4.md#insn-00b4eafc) · [`00b4eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eac4.md#insn-00b4eb04) · [`00b4ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eac4.md#insn-00b4ead0)

~~~diff
- 00b4b1c0 ["INT_ADD", "register:40f0:8", ["const:b4b1c0:8", "const:4:8"]]
- 00b4b1c0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4eafc ["INT_ADD", "register:40f0:8", ["const:b4eafc:8", "const:4:8"]]
+ 00b4eafc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b1c0 bytes 20440494
+ 00b4eafc bytes 19440494
- 00b4b1c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d50:8"]]
- 00b4b1c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eb04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b4eb04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b1c8 bytes 80aa06f9
+ 00b4eb04 bytes 80e205f9
- 00b4b194 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ead0 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4b194 bytes d42e00f0
+ 00b4ead0 bytes 343000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8e392eb383599b6edc78f9aed242a7e"></a>

### [`00b4b1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md) → [`00b4eb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eb34.md) _ZN8firebase4util4date11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4eb50",
      "incomplete_value": false,
      "site": "00b4eb54",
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
      "definition_site": "00b4b214",
      "incomplete_value": false,
      "site": "00b4b218",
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
      "definition_site": "00b4eb60",
      "incomplete_value": true,
      "site": "00b4eb6c",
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
      "definition_site": "00b4b224",
      "incomplete_value": true,
      "site": "00b4b230",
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
      "00b4eb50",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4eb60",
      "DATA",
      [
        "storage",
        "01126d60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4eb50",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4eb60",
      "DATA",
      [
        "storage",
        "01155bd0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b218) · [`00b4b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b210) · [`00b4b214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b214)
- 新版 [`00b4eb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eb34.md#insn-00b4eb54) · [`00b4eb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eb34.md#insn-00b4eb4c) · [`00b4eb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eb34.md#insn-00b4eb50)

~~~diff
- 00b4b218 ["INT_ADD", "register:40f0:8", ["const:b4b218:8", "const:4:8"]]
- 00b4b218 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4eb54 ["INT_ADD", "register:40f0:8", ["const:b4eb54:8", "const:4:8"]]
+ 00b4eb54 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4b218 bytes 46440494
+ 00b4eb54 bytes 3f440494
- 00b4b210 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4eb4c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4b210 bytes e0baffb0
+ 00b4eb4c bytes c0bafff0
- 00b4b214 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4b214 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b214 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b214 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4eb50 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4eb50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4eb50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4eb50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b214 bytes 00600f91
+ 00b4eb50 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ad4aa1e4dccc4c522831d6bc532c36b"></a>

### [`00b4b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b234.md) → [`00b4eb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eb70.md) _ZN8firebase4util4date13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4b234"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b234"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b238"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4b234",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4b238",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4b248",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4eb70",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4eb74",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4eb84",
      "READ",
      [
        "storage",
        "01155bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b234.md#insn-00b4b234) · [`00b4b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b234.md#insn-00b4b238) · [`00b4b250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b234.md#insn-00b4b250)

~~~diff
- 00b4b234 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4b234 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4b234 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4b234 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4b234 bytes f44fbea9
- 00b4b238 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4b238 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4b238 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4b238 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4b238 bytes fd7b01a9
- 00b4b250 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4b250 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4b250 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91a10cf2bdf347f40695c2a97258bec5"></a>

### [`00b4b2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md) → [`00b4ebe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ebe0.md) _ZN8firebase4util4date10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4ebfc",
      "incomplete_value": false,
      "site": "00b4ec00",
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
      "definition_site": "00b4b2c0",
      "incomplete_value": false,
      "site": "00b4b2c4",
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
      "definition_site": "00b4ec0c",
      "incomplete_value": true,
      "site": "00b4ec18",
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
      "definition_site": "00b4b2d0",
      "incomplete_value": true,
      "site": "00b4b2dc",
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
      "00b4ebfc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4ec0c",
      "DATA",
      [
        "storage",
        "01126d78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4ebfc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4ec0c",
      "DATA",
      [
        "storage",
        "01155be8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2c4) · [`00b4b2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2bc) · [`00b4b2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2c0)
- 新版 [`00b4ec00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ebe0.md#insn-00b4ec00) · [`00b4ebf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ebe0.md#insn-00b4ebf8) · [`00b4ebfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ebe0.md#insn-00b4ebfc)

~~~diff
- 00b4b2c4 ["INT_ADD", "register:40f0:8", ["const:b4b2c4:8", "const:4:8"]]
- 00b4b2c4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4ec00 ["INT_ADD", "register:40f0:8", ["const:b4ec00:8", "const:4:8"]]
+ 00b4ec00 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4b2c4 bytes 1b440494
+ 00b4ec00 bytes 14440494
- 00b4b2bc ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4ebf8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4b2bc bytes e0baffd0
+ 00b4ebf8 bytes e0baff90
- 00b4b2c0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4b2c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b2c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b2c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ebfc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4ebfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ebfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ebfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b2c0 bytes 003c1691
+ 00b4ebfc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82560dae64cbb85a8236737faa626234"></a>

### [`00b4b2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md) → [`00b4ec1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec1c.md) _ZN8firebase4util12double_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 25.00% / 新版 33.33%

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
      "site": "00b4b30c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ec48"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4ec30",
      "incomplete_value": true,
      "site": "00b4ec30",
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
      "definition_site": "00b4b2f4",
      "incomplete_value": true,
      "site": "00b4b2f4",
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
      "00b4ec2c",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4b300",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4b304",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b4ec2c",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ec3c",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4ec40",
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

- 旧版 [`00b4b2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md#insn-00b4b2f4) · [`00b4b304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md#insn-00b4b304) · [`00b4b30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md#insn-00b4b30c)
- 新版 [`00b4ec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec1c.md#insn-00b4ec30)

~~~diff
- 00b4b2f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4b2f4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4ec30 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4ec30 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4b2f4 bytes e80000b5
+ 00b4ec30 bytes e80000b5
- 00b4b304 ["INT_ADD", "register:40f0:8", ["const:b4b304:8", "const:4:8"]]
- 00b4b304 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b304 bytes cf430494
- 00b4b30c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
- 00b4b30c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b30c bytes 60c206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-743cc13543cd4a9f118c9d9bf78deab5"></a>

### [`00b4b320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md) → [`00b4ec5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec5c.md) _ZN8firebase4util12double_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00b4ec88",
      "incomplete_value": true,
      "site": "00b4ec88",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b34c",
      "incomplete_value": true,
      "site": "00b4b34c",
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
            "const:d80:8"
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
      "definition_site": "00b4ec70",
      "incomplete_value": true,
      "site": "00b4ec70",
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
      "definition_site": "00b4b334",
      "incomplete_value": true,
      "site": "00b4b334",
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
      "definition_site": "00b4ec78",
      "incomplete_value": false,
      "site": "00b4ec80",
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
            "const:a44:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b33c",
      "incomplete_value": false,
      "site": "00b4b344",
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
            "const:cef:8"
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
      "00b4ec6c",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ec78",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4ec88",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ec6c",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ec78",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4ec88",
      "WRITE",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b344) · [`00b4b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b34c) · [`00b4b32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b32c)
- 新版 [`00b4ec80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec5c.md#insn-00b4ec80) · [`00b4ec88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec5c.md#insn-00b4ec88) · [`00b4ec68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec5c.md#insn-00b4ec68)

~~~diff
- 00b4b344 ["INT_ADD", "register:40f0:8", ["const:b4b344:8", "const:4:8"]]
- 00b4b344 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ec80 ["INT_ADD", "register:40f0:8", ["const:b4ec80:8", "const:4:8"]]
+ 00b4ec80 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b344 bytes bf430494
+ 00b4ec80 bytes b8430494
- 00b4b34c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
- 00b4b34c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ec88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
+ 00b4ec88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b34c bytes 60c206f9
+ 00b4ec88 bytes 60fa05f9
- 00b4b32c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ec68 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b32c bytes d32e00f0
+ 00b4ec68 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08e3f0c2b256d058c2ea3a1e59561191"></a>

### [`00b4b360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md) → [`00b4ec9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec9c.md) _ZN8firebase4util12double_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4eccc",
      "incomplete_value": true,
      "site": "00b4eccc",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b390",
      "incomplete_value": true,
      "site": "00b4b390",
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
            "const:d80:8"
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
      "definition_site": "00b4ecb0",
      "incomplete_value": true,
      "site": "00b4ecb0",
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
      "definition_site": "00b4b374",
      "incomplete_value": true,
      "site": "00b4b374",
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
      "definition_site": "00b4ecbc",
      "incomplete_value": false,
      "site": "00b4ecc4",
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
            "const:a44:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b380",
      "incomplete_value": false,
      "site": "00b4b388",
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
            "const:cef:8"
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
      "00b4ecac",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecbc",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4eccc",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ecac",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecbc",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4eccc",
      "WRITE",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b388) · [`00b4b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b390) · [`00b4b36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b36c)
- 新版 [`00b4ecc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec9c.md#insn-00b4ecc4) · [`00b4eccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec9c.md#insn-00b4eccc) · [`00b4eca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ec9c.md#insn-00b4eca8)

~~~diff
- 00b4b388 ["INT_ADD", "register:40f0:8", ["const:b4b388:8", "const:4:8"]]
- 00b4b388 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ecc4 ["INT_ADD", "register:40f0:8", ["const:b4ecc4:8", "const:4:8"]]
+ 00b4ecc4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b388 bytes ae430494
+ 00b4ecc4 bytes a7430494
- 00b4b390 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
- 00b4b390 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eccc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
+ 00b4eccc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b390 bytes 60c206f9
+ 00b4eccc bytes 60fa05f9
- 00b4b36c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4eca8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b36c bytes d32e00f0
+ 00b4eca8 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ee76d669c466e8ea22e565af8e62b60"></a>

### [`00b4b3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md) → [`00b4ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ece0.md) _ZN8firebase4util12double_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ed10",
      "incomplete_value": true,
      "site": "00b4ed10",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b3d4",
      "incomplete_value": true,
      "site": "00b4b3d4",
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
            "const:d80:8"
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
      "definition_site": "00b4ecf4",
      "incomplete_value": true,
      "site": "00b4ecf4",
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
      "definition_site": "00b4b3b8",
      "incomplete_value": true,
      "site": "00b4b3b8",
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
      "definition_site": "00b4ecfc",
      "incomplete_value": false,
      "site": "00b4ed08",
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
            "const:a44:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b3c0",
      "incomplete_value": false,
      "site": "00b4b3cc",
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
            "const:cef:8"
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
      "00b4ecf0",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecfc",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4ed10",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ecf0",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecfc",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4ed10",
      "WRITE",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3cc) · [`00b4b3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3d4) · [`00b4b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3b0)
- 新版 [`00b4ed08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ece0.md#insn-00b4ed08) · [`00b4ed10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ece0.md#insn-00b4ed10) · [`00b4ecec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ece0.md#insn-00b4ecec)

~~~diff
- 00b4b3cc ["INT_ADD", "register:40f0:8", ["const:b4b3cc:8", "const:4:8"]]
- 00b4b3cc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ed08 ["INT_ADD", "register:40f0:8", ["const:b4ed08:8", "const:4:8"]]
+ 00b4ed08 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b3cc bytes 9d430494
+ 00b4ed08 bytes 96430494
- 00b4b3d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
- 00b4b3d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ed10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
+ 00b4ed10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b3d4 bytes 60c206f9
+ 00b4ed10 bytes 60fa05f9
- 00b4b3b0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ecec ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b3b0 bytes d32e00f0
+ 00b4ecec bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c8f313be18f499e8a58c22aa08eee48"></a>

### [`00b4b3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md) → [`00b4ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ed30.md) _ZN8firebase4util12double_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4edb8",
      "incomplete_value": true,
      "site": "00b4edb8",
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
            "const:bf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b47c",
      "incomplete_value": true,
      "site": "00b4b47c",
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
            "const:d88:8"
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
      "definition_site": "00b4ed64",
      "incomplete_value": true,
      "site": "00b4ed70",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:bf0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b428",
      "incomplete_value": true,
      "site": "00b4b434",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:d80:8"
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
      "00b4ed44",
      "READ",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ed64",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edb8",
      "WRITE",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ed44",
      "READ",
      [
        "storage",
        "01155bf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ed64",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edb8",
      "WRITE",
      [
        "storage",
        "01155bf8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b434) · [`00b4b47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b47c) · [`00b4b404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b404)
- 新版 [`00b4ed70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ed30.md#insn-00b4ed70) · [`00b4edb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ed30.md#insn-00b4edb8) · [`00b4ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ed30.md#insn-00b4ed40)

~~~diff
- 00b4b434 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b434 ["INT_ADD", "register:40f0:8", ["const:b4b434:8", "const:4:8"]]
- 00b4b434 ["CALLIND", null, ["register:0:8"]]
+ 00b4ed70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ed70 ["INT_ADD", "register:40f0:8", ["const:b4ed70:8", "const:4:8"]]
+ 00b4ed70 ["CALLIND", null, ["register:0:8"]]
- 00b4b434 bytes 00013fd6
+ 00b4ed70 bytes 00013fd6
- 00b4b47c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b47c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d88:8"]]
- 00b4b47c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4edb8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4edb8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bf8:8"]]
+ 00b4edb8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b47c bytes a0223639
+ 00b4edb8 bytes a0e22f39
- 00b4b404 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4ed40 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4b404 bytes d52e00f0
+ 00b4ed40 bytes 353000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c066d14a83bb6ba05a3d88c4eed2dbdd"></a>

### [`00b4b490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md) → [`00b4edcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4edcc.md) _ZN8firebase4util12double_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4ee08",
      "incomplete_value": true,
      "site": "00b4ee08",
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
            "const:bf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b4cc",
      "incomplete_value": true,
      "site": "00b4b4cc",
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
            "const:d88:8"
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
      "definition_site": "00b4ee58",
      "incomplete_value": true,
      "site": "00b4ee58",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b51c",
      "incomplete_value": true,
      "site": "00b4b51c",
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
            "const:d80:8"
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
      "definition_site": "00b4ede4",
      "incomplete_value": true,
      "site": "00b4ede4",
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
      "definition_site": "00b4b4a8",
      "incomplete_value": true,
      "site": "00b4b4a8",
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
      "00b4ede0",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edec",
      "READ",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ee08",
      "WRITE",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ede0",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edec",
      "READ",
      [
        "storage",
        "01155bf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ee08",
      "WRITE",
      [
        "storage",
        "01155bf8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b4cc) · [`00b4b518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b518) · [`00b4b51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b51c)
- 新版 [`00b4ee08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4edcc.md#insn-00b4ee08) · [`00b4ee54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4edcc.md#insn-00b4ee54) · [`00b4ee58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4edcc.md#insn-00b4ee58)

~~~diff
- 00b4b4cc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b4cc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b4cc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d88:8"]]
- 00b4b4cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4ee08 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4ee08 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4ee08 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bf8:8"]]
+ 00b4ee08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b4cc bytes bf223639
+ 00b4ee08 bytes bfe22f39
- 00b4b518 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b518 ["INT_ADD", "register:40f0:8", ["const:b4b518:8", "const:4:8"]]
- 00b4b518 ["CALLIND", null, ["register:0:8"]]
+ 00b4ee54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ee54 ["INT_ADD", "register:40f0:8", ["const:b4ee54:8", "const:4:8"]]
+ 00b4ee54 ["CALLIND", null, ["register:0:8"]]
- 00b4b518 bytes 00013fd6
+ 00b4ee54 bytes 00013fd6
- 00b4b51c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
- 00b4b51c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4b51c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4ee58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
+ 00b4ee58 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4ee58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4b51c bytes 9fc206f9
+ 00b4ee58 bytes 9ffa05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c163944dd15b6e8383a67222905b4d9"></a>

### [`00b4b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md) → [`00b4ee6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ee6c.md) _ZN8firebase4util12double_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4eeac",
      "incomplete_value": true,
      "site": "00b4eeac",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b570",
      "incomplete_value": true,
      "site": "00b4b570",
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
            "const:d80:8"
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
      "definition_site": "00b4ee88",
      "incomplete_value": true,
      "site": "00b4ee88",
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
      "definition_site": "00b4b54c",
      "incomplete_value": true,
      "site": "00b4b54c",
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
      "definition_site": "00b4ee90",
      "incomplete_value": false,
      "site": "00b4eea4",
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
            "const:a44:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b554",
      "incomplete_value": false,
      "site": "00b4b568",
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
            "const:cef:8"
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
      "00b4ee80",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee90",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4eeac",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ee80",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee90",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4eeac",
      "WRITE",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b568) · [`00b4b570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b570) · [`00b4b53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b53c)
- 新版 [`00b4eea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ee6c.md#insn-00b4eea4) · [`00b4eeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ee6c.md#insn-00b4eeac) · [`00b4ee78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ee6c.md#insn-00b4ee78)

~~~diff
- 00b4b568 ["INT_ADD", "register:40f0:8", ["const:b4b568:8", "const:4:8"]]
- 00b4b568 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4eea4 ["INT_ADD", "register:40f0:8", ["const:b4eea4:8", "const:4:8"]]
+ 00b4eea4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b568 bytes 36430494
+ 00b4eea4 bytes 2f430494
- 00b4b570 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
- 00b4b570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eeac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
+ 00b4eeac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b570 bytes 80c206f9
+ 00b4eeac bytes 80fa05f9
- 00b4b53c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ee78 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4b53c bytes d42e00f0
+ 00b4ee78 bytes 343000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6887e32e331c76930af819eb2ddda4d6"></a>

### [`00b4b5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md) → [`00b4eedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eedc.md) _ZN8firebase4util12double_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5c0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fee0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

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
      "definition_site": "00b4eef8",
      "incomplete_value": false,
      "site": "00b4eefc",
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
      "definition_site": "00b4b5bc",
      "incomplete_value": false,
      "site": "00b4b5c0",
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
      "definition_site": "00b4ef08",
      "incomplete_value": true,
      "site": "00b4ef14",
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
      "definition_site": "00b4b5cc",
      "incomplete_value": true,
      "site": "00b4b5d8",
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
      "00b4eef8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4ef08",
      "DATA",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4eef8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4ef08",
      "DATA",
      [
        "storage",
        "01155c00",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5c0) · [`00b4b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5b8) · [`00b4b5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5bc)
- 新版 [`00b4eefc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eedc.md#insn-00b4eefc) · [`00b4eef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eedc.md#insn-00b4eef4) · [`00b4eef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4eedc.md#insn-00b4eef8)

~~~diff
- 00b4b5c0 ["INT_ADD", "register:40f0:8", ["const:b4b5c0:8", "const:4:8"]]
- 00b4b5c0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4eefc ["INT_ADD", "register:40f0:8", ["const:b4eefc:8", "const:4:8"]]
+ 00b4eefc ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4b5c0 bytes 5c430494
+ 00b4eefc bytes 55430494
- 00b4b5b8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4eef4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4b5b8 bytes e0baffb0
+ 00b4eef4 bytes c0bafff0
- 00b4b5bc ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4b5bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b5bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b5bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4eef8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4eef8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4eef8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4eef8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b5bc bytes 00600f91
+ 00b4eef8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aed90ec72039c5fce37f9ac70348cde5"></a>

### [`00b4b5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md) → [`00b4ef18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef18.md) _ZN8firebase4util12double_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ef58",
      "incomplete_value": true,
      "site": "00b4ef58",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b61c",
      "incomplete_value": true,
      "site": "00b4b61c",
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
            "const:d80:8"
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
      "definition_site": "00b4ef34",
      "incomplete_value": true,
      "site": "00b4ef34",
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
      "definition_site": "00b4b5f8",
      "incomplete_value": true,
      "site": "00b4b5f8",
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
      "definition_site": "00b4ef3c",
      "incomplete_value": false,
      "site": "00b4ef50",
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
            "const:a44:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b600",
      "incomplete_value": false,
      "site": "00b4b614",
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
            "const:cef:8"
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
      "00b4ef2c",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ef3c",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4ef58",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ef2c",
      "READ",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ef3c",
      "PARAM",
      [
        "storage",
        "002b8a44",
        null,
        "string"
      ]
    ],
    [
      "00b4ef58",
      "WRITE",
      [
        "storage",
        "01155bf0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b614) · [`00b4b61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b61c) · [`00b4b5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b5e8)
- 新版 [`00b4ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef18.md#insn-00b4ef50) · [`00b4ef58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef18.md#insn-00b4ef58) · [`00b4ef24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef18.md#insn-00b4ef24)

~~~diff
- 00b4b614 ["INT_ADD", "register:40f0:8", ["const:b4b614:8", "const:4:8"]]
- 00b4b614 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ef50 ["INT_ADD", "register:40f0:8", ["const:b4ef50:8", "const:4:8"]]
+ 00b4ef50 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b614 bytes 0b430494
+ 00b4ef50 bytes 04430494
- 00b4b61c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
- 00b4b61c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ef58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
+ 00b4ef58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b61c bytes 80c206f9
+ 00b4ef58 bytes 80fa05f9
- 00b4b5e8 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ef24 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4b5e8 bytes d42e00f0
+ 00b4ef24 bytes 343000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-923336db926ec217743dde606cf92221"></a>

### [`00b4b64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md) → [`00b4ef88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef88.md) _ZN8firebase4util12double_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4efa4",
      "incomplete_value": false,
      "site": "00b4efa8",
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
      "definition_site": "00b4b668",
      "incomplete_value": false,
      "site": "00b4b66c",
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
      "definition_site": "00b4efb4",
      "incomplete_value": true,
      "site": "00b4efc0",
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
      "definition_site": "00b4b678",
      "incomplete_value": true,
      "site": "00b4b684",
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
      "00b4efa4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4efb4",
      "DATA",
      [
        "storage",
        "01126da0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4efa4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4efb4",
      "DATA",
      [
        "storage",
        "01155c10",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b66c) · [`00b4b664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b664) · [`00b4b668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b668)
- 新版 [`00b4efa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef88.md#insn-00b4efa8) · [`00b4efa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef88.md#insn-00b4efa0) · [`00b4efa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4ef88.md#insn-00b4efa4)

~~~diff
- 00b4b66c ["INT_ADD", "register:40f0:8", ["const:b4b66c:8", "const:4:8"]]
- 00b4b66c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4efa8 ["INT_ADD", "register:40f0:8", ["const:b4efa8:8", "const:4:8"]]
+ 00b4efa8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4b66c bytes 31430494
+ 00b4efa8 bytes 2a430494
- 00b4b664 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4efa0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4b664 bytes e0baffd0
+ 00b4efa0 bytes e0baff90
- 00b4b668 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4b668 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b668 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b668 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4efa4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4efa4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4efa4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4efa4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b668 bytes 003c1691
+ 00b4efa4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-632020e2163889aa836c291bddfaa39c"></a>

### [`00b4b688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md) → [`00b4efc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4efc4.md) _ZN8firebase4util10enum_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00b4eff0",
      "incomplete_value": true,
      "site": "00b4eff0",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b6b4",
      "incomplete_value": true,
      "site": "00b4b6b4",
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
            "const:da8:8"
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
      "definition_site": "00b4efd8",
      "incomplete_value": true,
      "site": "00b4efd8",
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
      "definition_site": "00b4b69c",
      "incomplete_value": true,
      "site": "00b4b69c",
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
      "definition_site": "00b4efe4",
      "incomplete_value": false,
      "site": "00b4efe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:846:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b6a8",
      "incomplete_value": false,
      "site": "00b4b6ac",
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
            "const:b9b:8"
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
      "00b4efd4",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4efe4",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ],
    [
      "00b4eff0",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4efd4",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4efe4",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ],
    [
      "00b4eff0",
      "WRITE",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b6ac) · [`00b4b6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b6b4) · [`00b4b694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b694)
- 新版 [`00b4efe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4efc4.md#insn-00b4efe8) · [`00b4eff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4efc4.md#insn-00b4eff0) · [`00b4efd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4e/00b4efc4.md#insn-00b4efd0)

~~~diff
- 00b4b6ac ["INT_ADD", "register:40f0:8", ["const:b4b6ac:8", "const:4:8"]]
- 00b4b6ac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4efe8 ["INT_ADD", "register:40f0:8", ["const:b4efe8:8", "const:4:8"]]
+ 00b4efe8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b6ac bytes e5420494
+ 00b4efe8 bytes de420494
- 00b4b6b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00b4b6b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
+ 00b4eff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b6b4 bytes 60d606f9
+ 00b4eff0 bytes 600e06f9
- 00b4b694 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4efd0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b694 bytes d32e00f0
+ 00b4efd0 bytes 333000f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20791f8338b192ec1f2baef5b40d8e68"></a>

### [`00b4b6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md) → [`00b4f004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f004.md) _ZN8firebase4util10enum_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4f030",
      "incomplete_value": true,
      "site": "00b4f030",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b6f4",
      "incomplete_value": true,
      "site": "00b4b6f4",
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
            "const:da8:8"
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
      "definition_site": "00b4f018",
      "incomplete_value": true,
      "site": "00b4f018",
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
      "definition_site": "00b4b6dc",
      "incomplete_value": true,
      "site": "00b4b6dc",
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
      "definition_site": "00b4f020",
      "incomplete_value": false,
      "site": "00b4f028",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:846:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b6e4",
      "incomplete_value": false,
      "site": "00b4b6ec",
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
            "const:b9b:8"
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
      "00b4f014",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f020",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ],
    [
      "00b4f030",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f014",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f020",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ],
    [
      "00b4f030",
      "WRITE",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6ec) · [`00b4b6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6f4) · [`00b4b6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6d4)
- 新版 [`00b4f028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f004.md#insn-00b4f028) · [`00b4f030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f004.md#insn-00b4f030) · [`00b4f010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f004.md#insn-00b4f010)

~~~diff
- 00b4b6ec ["INT_ADD", "register:40f0:8", ["const:b4b6ec:8", "const:4:8"]]
- 00b4b6ec ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f028 ["INT_ADD", "register:40f0:8", ["const:b4f028:8", "const:4:8"]]
+ 00b4f028 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b6ec bytes d5420494
+ 00b4f028 bytes ce420494
- 00b4b6f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00b4b6f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f030 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
+ 00b4f030 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b6f4 bytes 60d606f9
+ 00b4f030 bytes 600e06f9
- 00b4b6d4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f010 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b6d4 bytes d32e00f0
+ 00b4f010 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de2ae8d57764b81b1043689e639eb41d"></a>

### [`00b4b708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md) → [`00b4f044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f044.md) _ZN8firebase4util10enum_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4f074",
      "incomplete_value": true,
      "site": "00b4f074",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b738",
      "incomplete_value": true,
      "site": "00b4b738",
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
            "const:da8:8"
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
      "definition_site": "00b4f058",
      "incomplete_value": true,
      "site": "00b4f058",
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
      "definition_site": "00b4b71c",
      "incomplete_value": true,
      "site": "00b4b71c",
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
      "definition_site": "00b4f064",
      "incomplete_value": false,
      "site": "00b4f06c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:846:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b728",
      "incomplete_value": false,
      "site": "00b4b730",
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
            "const:b9b:8"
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
      "00b4f054",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f064",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ],
    [
      "00b4f074",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f054",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f064",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ],
    [
      "00b4f074",
      "WRITE",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b730) · [`00b4b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b738) · [`00b4b714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b714)
- 新版 [`00b4f06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f044.md#insn-00b4f06c) · [`00b4f074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f044.md#insn-00b4f074) · [`00b4f050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f044.md#insn-00b4f050)

~~~diff
- 00b4b730 ["INT_ADD", "register:40f0:8", ["const:b4b730:8", "const:4:8"]]
- 00b4b730 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f06c ["INT_ADD", "register:40f0:8", ["const:b4f06c:8", "const:4:8"]]
+ 00b4f06c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b730 bytes c4420494
+ 00b4f06c bytes bd420494
- 00b4b738 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00b4b738 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f074 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
+ 00b4f074 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b738 bytes 60d606f9
+ 00b4f074 bytes 600e06f9
- 00b4b714 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f050 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b714 bytes d32e00f0
+ 00b4f050 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3720f1321e44e39807a1fd0222ebfb66"></a>

### [`00b4b74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md) → [`00b4f088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f088.md) _ZN8firebase4util10enum_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f0b8",
      "incomplete_value": true,
      "site": "00b4f0b8",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b77c",
      "incomplete_value": true,
      "site": "00b4b77c",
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
            "const:da8:8"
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
      "definition_site": "00b4f09c",
      "incomplete_value": true,
      "site": "00b4f09c",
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
      "definition_site": "00b4b760",
      "incomplete_value": true,
      "site": "00b4b760",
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
      "definition_site": "00b4f0a4",
      "incomplete_value": false,
      "site": "00b4f0b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:846:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b768",
      "incomplete_value": false,
      "site": "00b4b774",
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
            "const:b9b:8"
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
      "00b4f098",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f0a4",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ],
    [
      "00b4f0b8",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f098",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f0a4",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ],
    [
      "00b4f0b8",
      "WRITE",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b774) · [`00b4b77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b77c) · [`00b4b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b758)
- 新版 [`00b4f0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f088.md#insn-00b4f0b0) · [`00b4f0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f088.md#insn-00b4f0b8) · [`00b4f094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f088.md#insn-00b4f094)

~~~diff
- 00b4b774 ["INT_ADD", "register:40f0:8", ["const:b4b774:8", "const:4:8"]]
- 00b4b774 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f0b0 ["INT_ADD", "register:40f0:8", ["const:b4f0b0:8", "const:4:8"]]
+ 00b4f0b0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b774 bytes b3420494
+ 00b4f0b0 bytes ac420494
- 00b4b77c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
- 00b4b77c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f0b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
+ 00b4f0b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b77c bytes 60d606f9
+ 00b4f0b8 bytes 600e06f9
- 00b4b758 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f094 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4b758 bytes d32e00f0
+ 00b4f094 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8eaed4a1b3193e0fb910c4506535182"></a>

### [`00b4b79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md) → [`00b4f0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f0d8.md) _ZN8firebase4util10enum_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f160",
      "incomplete_value": true,
      "site": "00b4f160",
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
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b824",
      "incomplete_value": true,
      "site": "00b4b824",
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
            "const:db0:8"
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
      "definition_site": "00b4f10c",
      "incomplete_value": true,
      "site": "00b4f118",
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
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b7d0",
      "incomplete_value": true,
      "site": "00b4b7dc",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:da8:8"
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
      "00b4f0ec",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f10c",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f160",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f0ec",
      "READ",
      [
        "storage",
        "01155c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f10c",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f160",
      "WRITE",
      [
        "storage",
        "01155c20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b7dc) · [`00b4b824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b824) · [`00b4b7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b7ac)
- 新版 [`00b4f118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f0d8.md#insn-00b4f118) · [`00b4f160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f0d8.md#insn-00b4f160) · [`00b4f0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f0d8.md#insn-00b4f0e8)

~~~diff
- 00b4b7dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b7dc ["INT_ADD", "register:40f0:8", ["const:b4b7dc:8", "const:4:8"]]
- 00b4b7dc ["CALLIND", null, ["register:0:8"]]
+ 00b4f118 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f118 ["INT_ADD", "register:40f0:8", ["const:b4f118:8", "const:4:8"]]
+ 00b4f118 ["CALLIND", null, ["register:0:8"]]
- 00b4b7dc bytes 00013fd6
+ 00b4f118 bytes 00013fd6
- 00b4b824 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b824 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:db0:8"]]
- 00b4b824 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4f160 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4f160 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c20:8"]]
+ 00b4f160 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b824 bytes a0c23639
+ 00b4f160 bytes a0823039
- 00b4b7ac ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4f0e8 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4b7ac bytes d52e00f0
+ 00b4f0e8 bytes 353000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24931234ca2df780e4fe87f2c0cf8ca0"></a>

### [`00b4b838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md) → [`00b4f174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f174.md) _ZN8firebase4util10enum_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4f1b0",
      "incomplete_value": true,
      "site": "00b4f1b0",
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
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b874",
      "incomplete_value": true,
      "site": "00b4b874",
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
            "const:db0:8"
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
      "definition_site": "00b4f200",
      "incomplete_value": true,
      "site": "00b4f200",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b8c4",
      "incomplete_value": true,
      "site": "00b4b8c4",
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
            "const:da8:8"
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
      "definition_site": "00b4f18c",
      "incomplete_value": true,
      "site": "00b4f18c",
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
      "definition_site": "00b4b850",
      "incomplete_value": true,
      "site": "00b4b850",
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
      "00b4f188",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f194",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f1b0",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f188",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f194",
      "READ",
      [
        "storage",
        "01155c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f1b0",
      "WRITE",
      [
        "storage",
        "01155c20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b874) · [`00b4b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b8c0) · [`00b4b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b8c4)
- 新版 [`00b4f1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f174.md#insn-00b4f1b0) · [`00b4f1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f174.md#insn-00b4f1fc) · [`00b4f200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f174.md#insn-00b4f200)

~~~diff
- 00b4b874 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b874 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b874 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db0:8"]]
- 00b4b874 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4f1b0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4f1b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4f1b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c20:8"]]
+ 00b4f1b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b874 bytes bfc23639
+ 00b4f1b0 bytes bf823039
- 00b4b8c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b8c0 ["INT_ADD", "register:40f0:8", ["const:b4b8c0:8", "const:4:8"]]
- 00b4b8c0 ["CALLIND", null, ["register:0:8"]]
+ 00b4f1fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f1fc ["INT_ADD", "register:40f0:8", ["const:b4f1fc:8", "const:4:8"]]
+ 00b4f1fc ["CALLIND", null, ["register:0:8"]]
- 00b4b8c0 bytes 00013fd6
+ 00b4f1fc bytes 00013fd6
- 00b4b8c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
- 00b4b8c4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4b8c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4f200 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
+ 00b4f200 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4f200 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4b8c4 bytes 9fd606f9
+ 00b4f200 bytes 9f0e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e07e8d975084e580d9fa99bf082bde7f"></a>

### [`00b4b8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md) → [`00b4f214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f214.md) _ZN8firebase4util10enum_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f254",
      "incomplete_value": true,
      "site": "00b4f254",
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
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b918",
      "incomplete_value": true,
      "site": "00b4b918",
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
            "const:da8:8"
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
      "definition_site": "00b4f230",
      "incomplete_value": true,
      "site": "00b4f230",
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
      "definition_site": "00b4b8f4",
      "incomplete_value": true,
      "site": "00b4b8f4",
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
      "definition_site": "00b4f238",
      "incomplete_value": false,
      "site": "00b4f24c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:846:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b8fc",
      "incomplete_value": false,
      "site": "00b4b910",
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
            "const:b9b:8"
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
      "00b4f228",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f238",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ],
    [
      "00b4f254",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f228",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f238",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ],
    [
      "00b4f254",
      "WRITE",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b910) · [`00b4b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b918) · [`00b4b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b8e4)
- 新版 [`00b4f24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f214.md#insn-00b4f24c) · [`00b4f254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f214.md#insn-00b4f254) · [`00b4f220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f214.md#insn-00b4f220)

~~~diff
- 00b4b910 ["INT_ADD", "register:40f0:8", ["const:b4b910:8", "const:4:8"]]
- 00b4b910 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f24c ["INT_ADD", "register:40f0:8", ["const:b4f24c:8", "const:4:8"]]
+ 00b4f24c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b910 bytes 4c420494
+ 00b4f24c bytes 45420494
- 00b4b918 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
- 00b4b918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f254 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
+ 00b4f254 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b918 bytes 80d606f9
+ 00b4f254 bytes 800e06f9
- 00b4b8e4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f220 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4b8e4 bytes d42e00f0
+ 00b4f220 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c431f79b5e0a4f30196af82596ca9d1e"></a>

### [`00b4b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md) → [`00b4f284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f284.md) _ZN8firebase4util10enum_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4f2a0",
      "incomplete_value": false,
      "site": "00b4f2a4",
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
      "definition_site": "00b4b964",
      "incomplete_value": false,
      "site": "00b4b968",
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
      "definition_site": "00b4f2b0",
      "incomplete_value": true,
      "site": "00b4f2bc",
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
      "definition_site": "00b4b974",
      "incomplete_value": true,
      "site": "00b4b980",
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
      "00b4f2a0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4f2b0",
      "DATA",
      [
        "storage",
        "01126db8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f2a0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4f2b0",
      "DATA",
      [
        "storage",
        "01155c28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b968) · [`00b4b960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b960) · [`00b4b964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b964)
- 新版 [`00b4f2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f284.md#insn-00b4f2a4) · [`00b4f29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f284.md#insn-00b4f29c) · [`00b4f2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f284.md#insn-00b4f2a0)

~~~diff
- 00b4b968 ["INT_ADD", "register:40f0:8", ["const:b4b968:8", "const:4:8"]]
- 00b4b968 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4f2a4 ["INT_ADD", "register:40f0:8", ["const:b4f2a4:8", "const:4:8"]]
+ 00b4f2a4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4b968 bytes 72420494
+ 00b4f2a4 bytes 6b420494
- 00b4b960 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4f29c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4b960 bytes e0baffb0
+ 00b4f29c bytes c0baffd0
- 00b4b964 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4b964 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b964 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b964 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f2a0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4f2a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f2a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f2a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b964 bytes 00600f91
+ 00b4f2a0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1d00a88822d11132d5b1668e7e54ae7"></a>

### [`00b4b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md) → [`00b4f2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f2c0.md) _ZN8firebase4util10enum_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b9c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4f300"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b9a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4b998",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4b9a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f304"
      ]
    ],
    [
      "unmatched:00b4b9a8",
      "PARAM",
      [
        "storage",
        "002c1b9b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4f2d4",
      "READ",
      [
        "storage",
        "01155c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f2dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f304"
      ]
    ],
    [
      "00b4f2e4",
      "PARAM",
      [
        "storage",
        "002c2846",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b9a0) · [`00b4b9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b9bc) · [`00b4b9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b9c4)
- 新版 [`00b4f2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f2c0.md#insn-00b4f2f8)

~~~diff
- 00b4b9a0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4b9a0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4b9a0 bytes 410100b5
- 00b4b9bc ["INT_ADD", "register:40f0:8", ["const:b4b9bc:8", "const:4:8"]]
- 00b4b9bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f2f8 ["INT_ADD", "register:40f0:8", ["const:b4f2f8:8", "const:4:8"]]
+ 00b4f2f8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4b9bc bytes 21420494
+ 00b4f2f8 bytes 1a420494
- 00b4b9c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
- 00b4b9c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b9c4 bytes 80d606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d4a7c94c9157dc88aafd214968e10be"></a>

### [`00b4b9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md) → [`00b4f330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f330.md) _ZN8firebase4util10enum_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4f34c",
      "incomplete_value": false,
      "site": "00b4f350",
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
      "definition_site": "00b4ba10",
      "incomplete_value": false,
      "site": "00b4ba14",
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
      "definition_site": "00b4f35c",
      "incomplete_value": true,
      "site": "00b4f368",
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
      "definition_site": "00b4ba20",
      "incomplete_value": true,
      "site": "00b4ba2c",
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
      "00b4f34c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4f35c",
      "DATA",
      [
        "storage",
        "01126dc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f34c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4f35c",
      "DATA",
      [
        "storage",
        "01155c38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba14) · [`00b4ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba0c) · [`00b4ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba10)
- 新版 [`00b4f350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f330.md#insn-00b4f350) · [`00b4f348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f330.md#insn-00b4f348) · [`00b4f34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f330.md#insn-00b4f34c)

~~~diff
- 00b4ba14 ["INT_ADD", "register:40f0:8", ["const:b4ba14:8", "const:4:8"]]
- 00b4ba14 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4f350 ["INT_ADD", "register:40f0:8", ["const:b4f350:8", "const:4:8"]]
+ 00b4f350 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ba14 bytes 47420494
+ 00b4f350 bytes 40420494
- 00b4ba0c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4f348 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4ba0c bytes e0baffd0
+ 00b4f348 bytes c0bafff0
- 00b4ba10 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4ba10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ba10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ba10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f34c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4f34c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f34c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f34c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ba10 bytes 003c1691
+ 00b4f34c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fa0cb5afb5796894b424423c35ad325"></a>

### [`00b4ba30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md) → [`00b4f36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f36c.md) _ZN8firebase4util4file19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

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
      "definition_site": "00b4f398",
      "incomplete_value": true,
      "site": "00b4f398",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba5c",
      "incomplete_value": true,
      "site": "00b4ba5c",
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
            "const:dd0:8"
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
      "definition_site": "00b4f380",
      "incomplete_value": true,
      "site": "00b4f380",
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
      "definition_site": "00b4ba44",
      "incomplete_value": true,
      "site": "00b4ba44",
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
      "definition_site": "00b4f38c",
      "incomplete_value": false,
      "site": "00b4f390",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba50",
      "incomplete_value": false,
      "site": "00b4ba54",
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
            "const:c66:8"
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
      "00b4f37c",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f38c",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f398",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f37c",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f38c",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f398",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ba54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba54) · [`00b4ba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba5c) · [`00b4ba3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba3c)
- 新版 [`00b4f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f36c.md#insn-00b4f390) · [`00b4f398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f36c.md#insn-00b4f398) · [`00b4f378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f36c.md#insn-00b4f378)

~~~diff
- 00b4ba54 ["INT_ADD", "register:40f0:8", ["const:b4ba54:8", "const:4:8"]]
- 00b4ba54 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f390 ["INT_ADD", "register:40f0:8", ["const:b4f390:8", "const:4:8"]]
+ 00b4f390 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ba54 bytes fb410494
+ 00b4f390 bytes f4410494
- 00b4ba5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
- 00b4ba5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f398 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c40:8"]]
+ 00b4f398 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ba5c bytes 60ea06f9
+ 00b4f398 bytes 602206f9
- 00b4ba3c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f378 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ba3c bytes d32e00f0
+ 00b4f378 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d06b3220b54c2caeb6d71f9696a4485"></a>

### [`00b4ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md) → [`00b4f3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ac.md) _ZN8firebase4util4file19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4f3d8",
      "incomplete_value": true,
      "site": "00b4f3d8",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba9c",
      "incomplete_value": true,
      "site": "00b4ba9c",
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
            "const:dd0:8"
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
      "definition_site": "00b4f3c0",
      "incomplete_value": true,
      "site": "00b4f3c0",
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
      "definition_site": "00b4ba84",
      "incomplete_value": true,
      "site": "00b4ba84",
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
      "definition_site": "00b4f3c8",
      "incomplete_value": false,
      "site": "00b4f3d0",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba8c",
      "incomplete_value": false,
      "site": "00b4ba94",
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
            "const:c66:8"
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
      "00b4f3bc",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f3c8",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f3d8",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f3bc",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f3c8",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f3d8",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ba94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba94) · [`00b4ba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba9c) · [`00b4ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba7c)
- 新版 [`00b4f3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ac.md#insn-00b4f3d0) · [`00b4f3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ac.md#insn-00b4f3d8) · [`00b4f3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ac.md#insn-00b4f3b8)

~~~diff
- 00b4ba94 ["INT_ADD", "register:40f0:8", ["const:b4ba94:8", "const:4:8"]]
- 00b4ba94 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f3d0 ["INT_ADD", "register:40f0:8", ["const:b4f3d0:8", "const:4:8"]]
+ 00b4f3d0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ba94 bytes eb410494
+ 00b4f3d0 bytes e4410494
- 00b4ba9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
- 00b4ba9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f3d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c40:8"]]
+ 00b4f3d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ba9c bytes 60ea06f9
+ 00b4f3d8 bytes 602206f9
- 00b4ba7c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f3b8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ba7c bytes d32e00f0
+ 00b4f3b8 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

